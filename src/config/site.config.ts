import { envConfig } from "./env.config";

export const siteConfig = {
  name: envConfig.companyName,
  shortName: envConfig.companyShortName,
  tagline: envConfig.companyTagline,
  description:
    "An emerging software engineering and technology company building custom web and mobile applications, intelligent AI/ML systems, connected IoT solutions, SaaS products, and practical technical education.",
  url: envConfig.siteUrl,
  contact: {
    email: envConfig.companyEmail,
    phone: envConfig.companyPhone,
    whatsapp: envConfig.companyWhatsapp,
    location: envConfig.companyLocation,
    address: envConfig.companyAddress,
  },
  social: {
    linkedin: envConfig.linkedinUrl,
    github: envConfig.githubUrl,
    instagram: envConfig.instagramUrl,
    facebook: envConfig.facebookUrl,
    x: envConfig.xUrl,
  },
  features: {
    indexable: envConfig.siteIndexable && Boolean(envConfig.siteUrl),
    contactFormEnabled: envConfig.contactFormEnabled,
    analyticsEnabled: envConfig.analyticsEnabled,
  },
} as const;

export interface SocialLinkItem {
  key: keyof typeof siteConfig.social;
  label: string;
  href: string;
}

export function getActiveSocialLinks(): SocialLinkItem[] {
  const entries: { key: keyof typeof siteConfig.social; label: string }[] = [
    { key: "linkedin", label: "LinkedIn" },
    { key: "github", label: "GitHub" },
    { key: "x", label: "X" },
    { key: "instagram", label: "Instagram" },
    { key: "facebook", label: "Facebook" },
  ];

  return entries
    .map((entry) => ({
      key: entry.key,
      label: entry.label,
      href: siteConfig.social[entry.key],
    }))
    .filter((entry) => Boolean(entry.href));
}

export function hasConfiguredContactDetails(): boolean {
  const { email, phone, whatsapp, location, address } = siteConfig.contact;
  return Boolean(email || phone || whatsapp || location || address);
}
