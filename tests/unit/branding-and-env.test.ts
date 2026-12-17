import { afterEach, describe, expect, it, vi } from "vitest";

const ORIGINAL_ENV = { ...process.env };

describe("Dynamic branding and environment validation", () => {
  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    vi.resetModules();
  });

  it("uses devnavSoft as the default temporary brand name", async () => {
    delete process.env.NEXT_PUBLIC_COMPANY_NAME;
    delete process.env.NEXT_PUBLIC_COMPANY_SHORT_NAME;
    delete process.env.NEXT_PUBLIC_COMPANY_TAGLINE;

    const { siteConfig } = await import("@/config/site.config");
    expect(siteConfig.name).toBe("devnavSoft");
    expect(siteConfig.shortName).toBe("devnavSoft");
    expect(siteConfig.tagline).toBe("Engineering Ideas into Reality");
  });

  it("updates entire siteConfig dynamically from environment variables", async () => {
    process.env.NEXT_PUBLIC_COMPANY_NAME = "Helios Systems";
    process.env.NEXT_PUBLIC_COMPANY_SHORT_NAME = "HELIOS";
    process.env.NEXT_PUBLIC_COMPANY_TAGLINE = "Precision Software";
    process.env.NEXT_PUBLIC_SITE_URL = "https://heliossystems.example.com/";
    process.env.NEXT_PUBLIC_COMPANY_EMAIL = "hello@heliossystems.example.com";
    process.env.NEXT_PUBLIC_GITHUB_URL = "https://github.com/helios-example";
    process.env.NEXT_PUBLIC_SITE_INDEXABLE = "true";

    const { siteConfig, getActiveSocialLinks } = await import("@/config/site.config");
    const { getSiteUrl, isSiteIndexable } = await import("@/config/env.config");

    expect(siteConfig.name).toBe("Helios Systems");
    expect(siteConfig.shortName).toBe("HELIOS");
    expect(siteConfig.tagline).toBe("Precision Software");
    expect(getSiteUrl()).toBe("https://heliossystems.example.com");
    expect(isSiteIndexable()).toBe(true);
    expect(siteConfig.contact.email).toBe("hello@heliossystems.example.com");
    expect(getActiveSocialLinks()).toEqual([
      {
        key: "github",
        label: "GitHub",
        href: "https://github.com/helios-example",
      },
    ]);
  });

  it("prevents indexing when site URL is missing or invalid", async () => {
    process.env.NEXT_PUBLIC_SITE_INDEXABLE = "true";
    process.env.NEXT_PUBLIC_SITE_URL = "not-a-valid-url";

    const { getSiteUrl, isSiteIndexable } = await import("@/config/env.config");
    expect(getSiteUrl()).toBeUndefined();
    expect(isSiteIndexable()).toBe(false);
  });

  it("reports email provider unconfigured when server secrets are absent", async () => {
    delete process.env.EMAIL_PROVIDER;
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_WEBHOOK_URL;

    const { getServerEmailConfig } = await import("@/config/env.config");
    expect(getServerEmailConfig()).toEqual({
      configured: false,
      provider: null,
    });
  });
});
