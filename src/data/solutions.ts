import type { SolutionItem } from "@/types";

export const solutions: SolutionItem[] = [
  {
    id: "business-operations",
    title: "Business Operations",
    sector: "Operations",
    summary:
      "Replace fragmented spreadsheets and manual status tracking with unified internal dashboards, approval flows, and structured reporting.",
    potentialCapabilities: [
      "Centralized operational dashboards",
      "Role-based team permissions",
      "Automated status notifications",
    ],
    relatedServiceSlug: "custom-software-development",
  },
  {
    id: "retail-and-ecommerce",
    title: "Retail and E-Commerce",
    sector: "Commerce",
    summary:
      "Design modern digital storefronts, inventory sync workflows, and intelligent product discovery experiences tailored to customer journeys.",
    potentialCapabilities: [
      "Fast, SEO-ready storefronts",
      "Payment and webhook integrations",
      "Personalized discovery prototypes",
    ],
    relatedServiceSlug: "web-application-development",
  },
  {
    id: "education",
    title: "Education and Learning",
    sector: "Education",
    summary:
      "Build interactive learning portals, project tracking tools, and structured curriculum platforms that support practical skill development.",
    potentialCapabilities: [
      "Student and mentor portals",
      "Progress and submission tracking",
      "Accessible content interfaces",
    ],
    relatedServiceSlug: "web-application-development",
  },
  {
    id: "healthcare-administration",
    title: "Healthcare Administration",
    sector: "Healthcare Ops",
    summary:
      "Streamline appointment scheduling, intake coordination, and administrative portals with privacy-conscious engineering practices.",
    potentialCapabilities: [
      "Clean scheduling and intake workflows",
      "Role-scoped staff portals",
      "Reliable API audit trails",
    ],
    relatedServiceSlug: "custom-software-development",
  },
  {
    id: "startups",
    title: "Emerging Startups",
    sector: "Ventures",
    summary:
      "Turn early product concepts into focused MVPs with maintainable architecture so founders can validate ideas with real users.",
    potentialCapabilities: [
      "Focused MVP scoping and delivery",
      "Multi-tenant SaaS foundations",
      "Iterative release pipelines",
    ],
    relatedServiceSlug: "saas-product-development",
  },
  {
    id: "smart-devices",
    title: "Smart Devices and Telemetry",
    sector: "Connected Hardware",
    summary:
      "Bridge embedded sensors and microcontrollers with cloud ingestion pipelines and clear real-time monitoring interfaces.",
    potentialCapabilities: [
      "Sensor-to-cloud MQTT pipelines",
      "Live device telemetry dashboards",
      "Hardware-software proof of concepts",
    ],
    relatedServiceSlug: "iot-and-embedded-systems",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    sector: "Automation",
    summary:
      "Connect disparate SaaS tools, automate repetitive data handoffs, and apply targeted AI assistance where manual review slows teams down.",
    potentialCapabilities: [
      "Cross-platform API orchestration",
      "Structured AI classification and extraction",
      "Reliable webhook event pipelines",
    ],
    relatedServiceSlug: "api-and-system-integration",
  },
];
