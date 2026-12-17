export function isValidHttpUrl(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function normalizeUrl(value: string | undefined): string {
  if (!isValidHttpUrl(value)) return "";
  return (value as string).trim().replace(/\/+$/, "");
}

export function parseBooleanEnv(value: string | undefined, fallback = false): boolean {
  if (value === undefined) return fallback;
  return value.trim().toLowerCase() === "true";
}

export const envConfig = {
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME?.trim() || "devnavSoft",
  companyShortName:
    process.env.NEXT_PUBLIC_COMPANY_SHORT_NAME?.trim() ||
    process.env.NEXT_PUBLIC_COMPANY_NAME?.trim() ||
    "devnavSoft",
  companyTagline:
    process.env.NEXT_PUBLIC_COMPANY_TAGLINE?.trim() || "Engineering Ideas into Reality",
  siteUrl: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
  companyEmail: process.env.NEXT_PUBLIC_COMPANY_EMAIL?.trim() || "",
  companyPhone: process.env.NEXT_PUBLIC_COMPANY_PHONE?.trim() || "",
  companyWhatsapp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP?.trim() || "",
  companyLocation: process.env.NEXT_PUBLIC_COMPANY_LOCATION?.trim() || "",
  companyAddress: process.env.NEXT_PUBLIC_COMPANY_ADDRESS?.trim() || "",
  linkedinUrl: normalizeUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  githubUrl: normalizeUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  instagramUrl: normalizeUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  facebookUrl: normalizeUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  xUrl: normalizeUrl(process.env.NEXT_PUBLIC_X_URL),
  siteIndexable: parseBooleanEnv(process.env.NEXT_PUBLIC_SITE_INDEXABLE, false),
  contactFormEnabled: parseBooleanEnv(
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED,
    false
  ),
  analyticsEnabled: parseBooleanEnv(process.env.NEXT_PUBLIC_ANALYTICS_ENABLED, false),
} as const;

export function getSiteUrl(): string | undefined {
  return envConfig.siteUrl || undefined;
}

export function isSiteIndexable(): boolean {
  return envConfig.siteIndexable && Boolean(envConfig.siteUrl);
}

export interface ServerEmailConfig {
  configured: boolean;
  provider: "resend" | "webhook" | null;
  resendApiKey?: string;
  fromEmail?: string;
  toEmail?: string;
  webhookUrl?: string;
}

export function getServerEmailConfig(): ServerEmailConfig {
  if (typeof window !== "undefined") {
    throw new Error("getServerEmailConfig() must only be called on the server.");
  }

  const rawProvider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const webhookUrl = normalizeUrl(process.env.CONTACT_WEBHOOK_URL);

  if (rawProvider === "resend" && resendApiKey && fromEmail && toEmail) {
    return {
      configured: true,
      provider: "resend",
      resendApiKey,
      fromEmail,
      toEmail,
    };
  }

  if (rawProvider === "webhook" && webhookUrl) {
    return {
      configured: true,
      provider: "webhook",
      webhookUrl,
    };
  }

  return {
    configured: false,
    provider: null,
  };
}
