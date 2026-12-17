import { NextRequest, NextResponse } from "next/server";
import { getServerEmailConfig, parseBooleanEnv } from "@/config/env.config";
import { contactEnquirySchema } from "@/lib/validation";
import { sendEnquiryNotification } from "@/lib/server/email";
import {
  checkRateLimit,
  createSubmissionFingerprint,
  isDuplicateSubmission,
} from "@/lib/server/rate-limit";

function getClientIdentifier(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown-client";
}

export async function POST(request: NextRequest) {
  const formEnabled = parseBooleanEnv(
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED,
    false
  );
  const emailConfig = getServerEmailConfig();

  if (!formEnabled || !emailConfig.configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "FORM_DISABLED",
        message:
          "Enquiry submissions are currently paused because no email delivery provider is configured.",
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIdentifier(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many enquiries sent recently. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: rateCheck.retryAfterSeconds
          ? { "Retry-After": String(rateCheck.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted form fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject suspected automated instant submissions (< 1.2s) when timestamp is supplied
  if (typeof data.formLoadedAt === "number" && Date.now() - data.formLoadedAt < 1200) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_REJECTED",
        message: "Submission rejected by automated spam protection. Please try again.",
      },
      { status: 400 }
    );
  }

  const fingerprint = createSubmissionFingerprint(
    data.email,
    data.enquiryType,
    data.projectDescription
  );

  if (isDuplicateSubmission(fingerprint)) {
    return NextResponse.json(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        message:
          "A matching enquiry was already received recently. Please avoid duplicate submissions.",
      },
      { status: 409 }
    );
  }

  const deliveryResult = await sendEnquiryNotification(data);

  if (!deliveryResult.ok) {
    const status = deliveryResult.reason === "not_configured" ? 503 : 502;
    return NextResponse.json(
      {
        ok: false,
        code:
          deliveryResult.reason === "not_configured"
            ? "FORM_DISABLED"
            : "DELIVERY_FAILED",
        message: deliveryResult.message,
      },
      { status }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thank you. Your enquiry has been sent successfully.",
    },
    { status: 200 }
  );
}
