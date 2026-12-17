import { getServerEmailConfig } from "@/config/env.config";
import { siteConfig } from "@/config/site.config";
import type { ContactEnquiryInput } from "@/lib/validation";

export type EmailSendResult =
  | { ok: true; provider: "resend" | "webhook" }
  | { ok: false; reason: "not_configured" | "provider_error"; message: string };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildEnquiryEmailContent(payload: ContactEnquiryInput): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[${siteConfig.shortName}] New ${payload.enquiryType} enquiry from ${payload.fullName}`;

  const lines = [
    `Brand: ${siteConfig.name}`,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.company ? `Company: ${payload.company}` : null,
    `Enquiry Type: ${payload.enquiryType}`,
    payload.interestedService ? `Interested Service: ${payload.interestedService}` : null,
    payload.estimatedBudget ? `Estimated Budget: ${payload.estimatedBudget}` : null,
    payload.expectedTimeline ? `Expected Timeline: ${payload.expectedTimeline}` : null,
    "",
    "Project Description:",
    payload.projectDescription,
  ].filter((line): line is string => line !== null);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1f1e1c; line-height: 1.6; max-width: 640px;">
      <p style="font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #76736d; margin-bottom: 16px;">
        ${escapeHtml(siteConfig.name)} — Project Enquiry
      </p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 6px 0; color: #76736d; width: 160px;">Full Name</td><td style="padding: 6px 0;"><strong>${escapeHtml(payload.fullName)}</strong></td></tr>
        <tr><td style="padding: 6px 0; color: #76736d;">Email</td><td style="padding: 6px 0;">${escapeHtml(payload.email)}</td></tr>
        ${payload.phone ? `<tr><td style="padding: 6px 0; color: #76736d;">Phone</td><td style="padding: 6px 0;">${escapeHtml(payload.phone)}</td></tr>` : ""}
        ${payload.company ? `<tr><td style="padding: 6px 0; color: #76736d;">Company</td><td style="padding: 6px 0;">${escapeHtml(payload.company)}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; color: #76736d;">Enquiry Type</td><td style="padding: 6px 0;">${escapeHtml(payload.enquiryType)}</td></tr>
        ${payload.interestedService ? `<tr><td style="padding: 6px 0; color: #76736d;">Service</td><td style="padding: 6px 0;">${escapeHtml(payload.interestedService)}</td></tr>` : ""}
        ${payload.estimatedBudget ? `<tr><td style="padding: 6px 0; color: #76736d;">Budget</td><td style="padding: 6px 0;">${escapeHtml(payload.estimatedBudget)}</td></tr>` : ""}
        ${payload.expectedTimeline ? `<tr><td style="padding: 6px 0; color: #76736d;">Timeline</td><td style="padding: 6px 0;">${escapeHtml(payload.expectedTimeline)}</td></tr>` : ""}
      </table>
      <div style="padding: 16px; background: #f3f2ef; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(payload.projectDescription)}</div>
    </div>
  `.trim();

  return {
    subject,
    text: lines.join("\n"),
    html,
  };
}

export async function sendEnquiryNotification(
  payload: ContactEnquiryInput
): Promise<EmailSendResult> {
  const config = getServerEmailConfig();

  if (!config.configured || !config.provider) {
    return {
      ok: false,
      reason: "not_configured",
      message:
        "Enquiry delivery is not yet configured. Please configure an approved email provider before enabling submissions.",
    };
  }

  const emailContent = buildEnquiryEmailContent(payload);

  if (
    config.provider === "resend" &&
    config.resendApiKey &&
    config.fromEmail &&
    config.toEmail
  ) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: config.fromEmail,
          to: [config.toEmail],
          reply_to: payload.email,
          subject: emailContent.subject,
          text: emailContent.text,
          html: emailContent.html,
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          reason: "provider_error",
          message: "Unable to deliver enquiry right now. Please try again later.",
        };
      }

      return { ok: true, provider: "resend" };
    } catch {
      return {
        ok: false,
        reason: "provider_error",
        message: "Unable to reach the email delivery service.",
      };
    }
  }

  if (config.provider === "webhook" && config.webhookUrl) {
    try {
      const response = await fetch(config.webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          brand: siteConfig.name,
          subject: emailContent.subject,
          enquiry: {
            fullName: payload.fullName,
            email: payload.email,
            phone: payload.phone || undefined,
            company: payload.company || undefined,
            enquiryType: payload.enquiryType,
            interestedService: payload.interestedService || undefined,
            estimatedBudget: payload.estimatedBudget || undefined,
            expectedTimeline: payload.expectedTimeline || undefined,
            projectDescription: payload.projectDescription,
          },
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          reason: "provider_error",
          message: "Unable to deliver enquiry right now. Please try again later.",
        };
      }

      return { ok: true, provider: "webhook" };
    } catch {
      return {
        ok: false,
        reason: "provider_error",
        message: "Unable to reach the enquiry delivery endpoint.",
      };
    }
  }

  return {
    ok: false,
    reason: "not_configured",
    message: "Email delivery provider configuration is incomplete.",
  };
}
