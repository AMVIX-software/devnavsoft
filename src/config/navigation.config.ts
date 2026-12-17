export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  items?: NavDropdownItem[];
}

export const serviceDropdownItems: NavDropdownItem[] = [
  {
    label: "Web Development",
    href: "/services/web-application-development",
    description: "Custom web apps, dashboards, portals, and modern business websites.",
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-application-development",
    description:
      "Android, iOS, and cross-platform mobile experiences built for reliability.",
  },
  {
    label: "Custom Software",
    href: "/services/custom-software-development",
    description: "Tailored internal tools, workflow systems, and operational platforms.",
  },
  {
    label: "AI and Machine Learning",
    href: "/services/ai-and-machine-learning",
    description: "Applied AI integrations, computer vision, and intelligent automation.",
  },
  {
    label: "IoT and Embedded Systems",
    href: "/services/iot-and-embedded-systems",
    description: "Sensor hardware integration, telemetry pipelines, and smart devices.",
  },
  {
    label: "SaaS Development",
    href: "/services/saas-product-development",
    description: "Multi-tenant product architecture, MVPs, and subscription platforms.",
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    description:
      "Research-driven interfaces, design systems, and accessible experiences.",
  },
  {
    label: "API Integration",
    href: "/services/api-and-system-integration",
    description: "REST APIs, payment gateways, webhooks, and connected systems.",
  },
  {
    label: "Cloud and Maintenance",
    href: "/services/cloud-deployment-and-maintenance",
    description: "Deployments, CI/CD pipelines, monitoring, and ongoing support.",
  },
];

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    hasDropdown: true,
    items: serviceDropdownItems,
  },
  { label: "Products", href: "/products" },
  { label: "Academy", href: "/academy" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = {
  label: "Let's Talk",
  href: "/contact",
} as const;

export const footerNavigation = {
  services: [
    {
      label: "Web Application Development",
      href: "/services/web-application-development",
    },
    {
      label: "Mobile Application Development",
      href: "/services/mobile-application-development",
    },
    {
      label: "Custom Software Development",
      href: "/services/custom-software-development",
    },
    { label: "AI & Machine Learning", href: "/services/ai-and-machine-learning" },
    { label: "IoT & Embedded Systems", href: "/services/iot-and-embedded-systems" },
    { label: "SaaS Product Development", href: "/services/saas-product-development" },
    { label: "All Services", href: "/services" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Technologies", href: "/technologies" },
    { label: "Products", href: "/products" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  academy: [
    { label: "Academy Overview", href: "/academy" },
    { label: "Practical Workshops", href: "/academy#workshops" },
    { label: "Project Mentorship", href: "/academy#mentorship" },
    { label: "Training Enquiry", href: "/contact?type=training-and-mentorship" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} as const;
