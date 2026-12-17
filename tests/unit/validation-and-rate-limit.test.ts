import { beforeEach, describe, expect, it } from "vitest";
import { contactEnquirySchema } from "@/lib/validation";
import {
  checkRateLimit,
  createSubmissionFingerprint,
  isDuplicateSubmission,
  resetRateLimiterForTests,
} from "@/lib/server/rate-limit";

describe("Contact form Zod validation", () => {
  const validPayload = {
    fullName: "Jordan Patel",
    email: "jordan@example.com",
    phone: "+1 555 010 2030",
    company: "Northstar Labs",
    enquiryType: "web-development" as const,
    interestedService: "Web Application Development",
    estimatedBudget: "$5,000 – $15,000",
    expectedTimeline: "1 – 3 months",
    projectDescription:
      "We need a custom internal operations portal with role-based workflows.",
    privacyConsent: true,
    website: "",
  };

  it("accepts a complete, valid enquiry payload", () => {
    const result = contactEnquirySchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects invalid emails, short descriptions, missing consent, and honeypot fills", () => {
    const invalidEmail = contactEnquirySchema.safeParse({
      ...validPayload,
      email: "invalid-email",
    });
    expect(invalidEmail.success).toBe(false);

    const shortDesc = contactEnquirySchema.safeParse({
      ...validPayload,
      projectDescription: "Too short",
    });
    expect(shortDesc.success).toBe(false);

    const noConsent = contactEnquirySchema.safeParse({
      ...validPayload,
      privacyConsent: false,
    });
    expect(noConsent.success).toBe(false);

    const botHoneypot = contactEnquirySchema.safeParse({
      ...validPayload,
      website: "https://spam.example.com",
    });
    expect(botHoneypot.success).toBe(false);
  });
});

describe("Rate limiting and duplicate submission protection", () => {
  beforeEach(() => {
    resetRateLimiterForTests();
  });

  it("limits repeated requests from the same client within the window", () => {
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit("192.0.2.1", 1000).allowed).toBe(true);
    }

    const sixth = checkRateLimit("192.0.2.1", 2000);
    expect(sixth.allowed).toBe(false);
    expect(sixth.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("detects identical duplicate submissions within TTL", () => {
    const fp = createSubmissionFingerprint(
      "user@example.com",
      "web-development",
      "Build a clean customer dashboard for order tracking."
    );

    expect(isDuplicateSubmission(fp, 1000)).toBe(false);
    expect(isDuplicateSubmission(fp, 2000)).toBe(true);
  });
});
