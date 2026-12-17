import { z } from "zod";

export const ENQUIRY_TYPE_OPTIONS = [
  { value: "web-development", label: "Web Development" },
  { value: "mobile-app-development", label: "Mobile App Development" },
  { value: "custom-software", label: "Custom Software" },
  { value: "ai-and-ml", label: "AI and ML" },
  { value: "iot", label: "IoT & Embedded Systems" },
  { value: "saas-development", label: "SaaS Development" },
  { value: "product-enquiry", label: "Product Enquiry" },
  { value: "training-and-mentorship", label: "Training and Mentorship" },
  { value: "business-partnership", label: "Business Partnership" },
  { value: "general-enquiry", label: "General Enquiry" },
] as const;

export type EnquiryTypeValue = (typeof ENQUIRY_TYPE_OPTIONS)[number]["value"];

const enquiryTypeValues = ENQUIRY_TYPE_OPTIONS.map((item) => item.value) as [
  EnquiryTypeValue,
  ...EnquiryTypeValue[],
];

export const ESTIMATED_BUDGET_OPTIONS = [
  "Not yet defined",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $35,000",
  "$35,000+",
] as const;

export const EXPECTED_TIMELINE_OPTIONS = [
  "Flexible",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
] as const;

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  enquiryType: z.enum(enquiryTypeValues, {
    message: "Please select an enquiry type.",
  }),
  interestedService: z
    .string()
    .trim()
    .max(120, "Selected service must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  estimatedBudget: z
    .string()
    .trim()
    .max(60, "Estimated budget must be 60 characters or fewer.")
    .optional()
    .or(z.literal("")),
  expectedTimeline: z
    .string()
    .trim()
    .max(60, "Expected timeline must be 60 characters or fewer.")
    .optional()
    .or(z.literal("")),
  projectDescription: z
    .string()
    .trim()
    .min(
      20,
      "Please share a few details about your project or enquiry (at least 20 characters)."
    )
    .max(3000, "Project description must be 3,000 characters or fewer."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please acknowledge the privacy notice before submitting.",
  }),
  // Honeypot anti-spam field — should always remain empty for human visitors.
  website: z.string().max(0, "Spam check failed.").optional().or(z.literal("")),
  // Client timestamp check for automated instant submissions.
  formLoadedAt: z.number().optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
