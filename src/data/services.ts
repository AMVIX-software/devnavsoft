import type { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "web-application-development",
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Development",
    iconName: "globe",
    summary:
      "Fast, maintainable web applications, enterprise dashboards, customer portals, and business websites engineered for clarity and reliability.",
    heroHeadline: "Web applications engineered for clarity, speed, and longevity.",
    heroDescription:
      "From modern business websites and e-commerce platforms to real-time dashboards and internal portals, we build web software with clean architecture and responsive interfaces.",
    overview:
      "Your web presence and web-based tools are often the primary interface between your organization and the people who rely on it. We design and engineer full-stack web applications using modern TypeScript, React, and Next.js architectures that prioritize maintainability, search visibility, accessibility, and dependable day-to-day performance.",
    problemsAddressed: [
      "Slow, fragile legacy websites that are difficult to update or extend.",
      "Fragmented spreadsheets and manual workflows that need a unified web portal.",
      "Poor mobile usability and inconsistent cross-browser behavior.",
      "Web applications lacking clear structure, type safety, or technical SEO foundations.",
    ],
    capabilities: [
      "Business websites with clean editorial presentation",
      "Custom full-stack web applications",
      "Enterprise and operational dashboards",
      "E-commerce platforms and storefront integrations",
      "Progressive web applications (PWAs)",
      "Customer and partner portals",
      "Real-time collaborative or live-status applications",
      "Internal business and workflow tools",
    ],
    deliverables: [
      "Responsive, accessible frontend interface (WCAG 2.2 AA oriented)",
      "Modular component architecture and design tokens",
      "Validated API routes or server actions with typed schemas",
      "Technical SEO metadata, semantic structure, and sitemap setup",
      "Automated test suite and deployment-ready codebase",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
    ],
    approachHighlights: [
      {
        stage: "Architecture First",
        detail:
          "We define data flows, rendering strategies, and component boundaries before writing interface code.",
      },
      {
        stage: "Server-First Performance",
        detail:
          "We minimize client-side JavaScript by leveraging server rendering and static generation where appropriate.",
      },
      {
        stage: "Clean Handover",
        detail:
          "Every project includes clear repository structure, environment documentation, and maintainable TypeScript types.",
      },
    ],
    useCases: [
      "Companies launching a credible digital presence or product portal",
      "Operations teams replacing manual spreadsheets with browser-based tools",
      "Startups building an initial web platform for early customers",
      "Organizations requiring real-time reporting and role-based dashboards",
    ],
    relatedSlugs: [
      "ui-ux-design",
      "saas-product-development",
      "api-and-system-integration",
    ],
    faqs: [
      {
        question: "Do you build both marketing websites and complex web applications?",
        answer:
          "Yes. We build everything from high-clarity company websites to authenticated portals, operational dashboards, and multi-step workflow applications.",
      },
      {
        question: "How do you ensure the codebase stays maintainable after launch?",
        answer:
          "We use strict TypeScript, clear folder organization, reusable UI primitives, centralized configuration, and clean documentation so future engineers can extend the system safely.",
      },
      {
        question: "Are accessibility and SEO included by default?",
        answer:
          "Yes. Semantic HTML, keyboard navigation, colour contrast, structured metadata, and clean URL hierarchies are built into our standard engineering workflow.",
      },
    ],
    seo: {
      title: "Web Application Development",
      description:
        "Custom web application development, business websites, enterprise dashboards, customer portals, and progressive web apps built with modern engineering practices.",
      keywords: [
        "web application development",
        "custom web apps",
        "Next.js development",
        "enterprise dashboards",
        "customer portals",
      ],
    },
  },
  {
    id: "mobile-application-development",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile App Development",
    iconName: "smartphone",
    summary:
      "Intuitive Android, iOS, and cross-platform mobile applications designed for everyday usability and dependable backend connectivity.",
    heroHeadline: "Mobile experiences built for everyday reliability.",
    heroDescription:
      "We develop Android, iOS, and cross-platform mobile applications with thoughtful mobile UX, clean API synchronization, and resilient performance.",
    overview:
      "Mobile software succeeds when it feels natural in the user's hand and remains dependable under real-world network conditions. We design and engineer mobile applications for businesses and emerging products, focusing on intuitive navigation, clean state management, and reliable integration with backend services.",
    problemsAddressed: [
      "Web-only workflows that slow down field teams or mobile-first customers.",
      "High maintenance overhead from maintaining disconnected codebases without a shared strategy.",
      "Cluttered mobile interfaces with poor touch ergonomics and confusing navigation.",
      "Unreliable synchronization between mobile clients and backend APIs.",
    ],
    capabilities: [
      "Android application development",
      "iOS application development",
      "Cross-platform mobile engineering",
      "Business and field-operations mobile tools",
      "Secure REST and real-time API integration",
      "Mobile-specific UI/UX design and prototyping",
    ],
    deliverables: [
      "Cross-platform or platform-targeted mobile application source code",
      "Mobile interface components adapted for small and tablet screens",
      "Typed API integration layer and offline-conscious error handling",
      "Release build configuration and testing documentation",
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "REST APIs", "PostgreSQL"],
    approachHighlights: [
      {
        stage: "Ergonomic Flows",
        detail:
          "We design around thumb reach, clear feedback states, and concise task flows rather than shrinking desktop screens.",
      },
      {
        stage: "Resilient Networking",
        detail:
          "API requests handle loading, retry, timeout, and empty states gracefully.",
      },
      {
        stage: "Unified Architecture",
        detail:
          "Where appropriate, cross-platform tooling reduces duplication while preserving native responsiveness.",
      },
    ],
    useCases: [
      "Customer-facing companion apps for services and connected hardware",
      "Internal field reporting, inspection, or inventory apps",
      "Early-stage mobile products validating core workflows",
    ],
    relatedSlugs: [
      "ui-ux-design",
      "api-and-system-integration",
      "iot-and-embedded-systems",
    ],
    faqs: [
      {
        question: "Should we choose cross-platform or native mobile development?",
        answer:
          "For most business applications and emerging products, cross-platform frameworks like React Native or Flutter offer strong performance with faster iteration across Android and iOS. We evaluate native needs on a case-by-case basis.",
      },
      {
        question: "Can you connect a mobile app to our existing backend?",
        answer:
          "Yes. We design clean integration layers around existing REST APIs or build new backend endpoints where required.",
      },
    ],
    seo: {
      title: "Mobile Application Development",
      description:
        "Android, iOS, and cross-platform mobile application development with mobile-first UI/UX and reliable API integration.",
      keywords: [
        "mobile app development",
        "Android applications",
        "iOS applications",
        "cross-platform mobile apps",
      ],
    },
  },
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    iconName: "layers",
    summary:
      "Purpose-built business management systems, workflow automation, reporting tools, and internal software shaped around how your team actually works.",
    heroHeadline: "Software shaped around your real operational workflows.",
    heroDescription:
      "When off-the-shelf tools force awkward workarounds, we engineer tailored internal platforms, CRM/ERP modules, and automation systems.",
    overview:
      "Growing organizations frequently outgrow rigid packaged software or brittle spreadsheet chains. We collaborate closely with your team to understand operational bottlenecks and build focused custom software—from internal management systems and reporting platforms to industry-specific tools—that fits your exact processes.",
    problemsAddressed: [
      "Manual data re-entry across disconnected tools and spreadsheets.",
      "Rigid off-the-shelf SaaS products that charge for unused complexity while missing key workflows.",
      "Lack of visibility into operational metrics and approval states.",
      "Security and auditability gaps in ad-hoc internal processes.",
    ],
    capabilities: [
      "Business management systems",
      "Tailored CRM and ERP modules",
      "End-to-end workflow automation",
      "Operational reporting and analytics platforms",
      "Internal operations and administration software",
      "Domain- and industry-specific software applications",
    ],
    deliverables: [
      "Requirements and domain data model specification",
      "Role-aware web or desktop-ready application",
      "Automated validation, audit trails, and structured reporting",
      "Deployment setup and team onboarding documentation",
    ],
    technologies: ["TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "Docker"],
    approachHighlights: [
      {
        stage: "Process Mapping",
        detail:
          "We interview stakeholders and map real edge cases before designing screens or database schemas.",
      },
      {
        stage: "Incremental Delivery",
        detail:
          "Core workflows ship in usable milestones so your team can validate real behavior early.",
      },
      {
        stage: "Long-Term Ownership",
        detail:
          "Clean schemas and modular code ensure your internal platform can evolve as operations grow.",
      },
    ],
    useCases: [
      "Custom order, inventory, or service-dispatch tracking",
      "Internal approval workflows and consolidated executive reporting",
      "Specialized domain tools where standard software falls short",
    ],
    relatedSlugs: [
      "web-application-development",
      "api-and-system-integration",
      "cloud-deployment-and-maintenance",
    ],
    faqs: [
      {
        question: "How do we scope a custom software project without overbuilding?",
        answer:
          "We start with a discovery phase to separate essential day-one workflows from future enhancements, building a solid foundation first.",
      },
      {
        question: "Can custom software integrate with tools we already use?",
        answer:
          "Yes. We design around existing accounting, communication, or storage systems through documented APIs and webhooks.",
      },
    ],
    seo: {
      title: "Custom Software Development",
      description:
        "Custom software solutions including business management systems, workflow automation, reporting platforms, and tailored internal operations tools.",
      keywords: [
        "custom software solutions",
        "business management systems",
        "workflow automation",
        "internal operations software",
      ],
    },
  },
  {
    id: "ai-and-machine-learning",
    slug: "ai-and-machine-learning",
    title: "AI and Machine Learning",
    shortTitle: "AI and Machine Learning",
    iconName: "brain",
    summary:
      "Practical AI-powered features, computer vision, recommendation engines, NLP workflows, and machine learning prototypes grounded in measurable utility.",
    heroHeadline: "Applied AI engineered for practical utility, not hype.",
    heroDescription:
      "We help organizations evaluate, prototype, and integrate AI and machine learning capabilities—from API-driven intelligence to computer vision and data analysis.",
    overview:
      "Artificial intelligence delivers real value when applied to well-defined problems with clear evaluation criteria. Rather than adding AI as a superficial label, we help teams identify where machine learning, computer vision, natural language processing, or structured AI APIs genuinely improve speed, accuracy, or user experience.",
    problemsAddressed: [
      "Uncertainty around whether a business problem needs custom ML or a well-structured AI API.",
      "Unstructured text, document, or image data that slows down manual review.",
      "Prototype models that lack reliable integration into production web or mobile apps.",
      "Recommendation or classification tasks handled inconsistently by static rules.",
    ],
    capabilities: [
      "AI-powered application features and copilots",
      "Intelligent document and workflow automation",
      "Computer vision pipelines and visual inspection prototypes",
      "Recommendation and ranking systems",
      "Exploratory data analysis and predictive modeling",
      "Natural language processing and semantic search",
      "Structured AI API integration with guardrails",
      "Machine learning proof-of-concept prototypes",
    ],
    deliverables: [
      "Problem feasibility assessment and baseline evaluation",
      "Reproducible Python or TypeScript inference pipeline",
      "Validated API wrapper with input/output schema enforcement",
      "Integration into your web, mobile, or internal product",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "MediaPipe",
    ],
    approachHighlights: [
      {
        stage: "Feasibility & Baselines",
        detail:
          "We test simple baselines early so complexity is only added when data and accuracy justify it.",
      },
      {
        stage: "Structured Outputs & Guardrails",
        detail:
          "AI integrations use strict schema validation, fallback paths, and transparent user states.",
      },
      {
        stage: "Responsible Engineering",
        detail:
          "We prioritize data privacy, clear limitations, and human-in-the-loop review where decisions matter.",
      },
    ],
    useCases: [
      "Automated categorization, summarization, and semantic search over internal knowledge",
      "Computer vision prototypes for measurement, inspection, or visual recognition",
      "Personalized product or content recommendations",
      "Data-driven forecasting and anomaly detection prototypes",
    ],
    relatedSlugs: [
      "iot-and-embedded-systems",
      "custom-software-development",
      "saas-product-development",
    ],
    faqs: [
      {
        question: "Do we need a massive dataset before exploring AI?",
        answer:
          "Not always. Many practical workflows start effectively with pre-trained foundation models, structured prompting, or focused transfer learning, followed by iterative evaluation.",
      },
      {
        question: "How do you validate that an AI prototype actually works?",
        answer:
          "We define clear evaluation metrics and test datasets upfront so model behavior is measured objectively before product integration.",
      },
    ],
    seo: {
      title: "AI and Machine Learning Services",
      description:
        "AI development services and machine learning solutions: intelligent automation, computer vision, recommendation systems, NLP, and ML prototypes.",
      keywords: [
        "AI development services",
        "machine learning solutions",
        "computer vision",
        "AI API integration",
        "NLP workflows",
      ],
    },
  },
  {
    id: "iot-and-embedded-systems",
    slug: "iot-and-embedded-systems",
    title: "IoT and Embedded Systems",
    shortTitle: "IoT and Embedded Systems",
    iconName: "cpu",
    summary:
      "End-to-end connected device prototypes, sensor integration, device-to-cloud telemetry, embedded firmware, and real-time monitoring dashboards.",
    heroHeadline: "Connecting physical hardware with intelligent cloud software.",
    heroDescription:
      "We bridge embedded hardware and modern web interfaces—building sensor integrations, MQTT pipelines, monitoring dashboards, and hardware-software proofs of concept.",
    overview:
      "Building connected products requires fluency across both physical hardware constraints and cloud software architecture. We design and prototype IoT and embedded systems that reliably capture sensor data, communicate over standard protocols like MQTT or HTTP, and surface actionable state in clean web or mobile dashboards.",
    problemsAddressed: [
      "Hardware prototypes that lack a reliable cloud backend or user-friendly dashboard.",
      "Unstable device-to-cloud communication or poor handling of intermittent connectivity.",
      "Disconnected firmware and application teams slowing down proof-of-concept validation.",
      "Manual equipment checks that could be monitored continuously via telemetry.",
    ],
    capabilities: [
      "Sensor interfacing and data acquisition",
      "Smart device prototyping and proof-of-concept builds",
      "Real-time IoT monitoring dashboards",
      "Embedded software development",
      "Device-to-cloud communication architecture",
      "Alerting and telemetry visualization",
      "Hardware and software co-design integration",
    ],
    deliverables: [
      "Modular embedded firmware for supported microcontrollers/SBCs",
      "Device-to-cloud messaging specification and ingestion service",
      "Web-based telemetry dashboard with live status and history",
      "Wiring, setup, and hardware-software validation documentation",
    ],
    technologies: [
      "ESP32",
      "Arduino",
      "Raspberry Pi",
      "MQTT",
      "Embedded C",
      "Python",
      "TypeScript",
    ],
    approachHighlights: [
      {
        stage: "Hardware-Software Co-Design",
        detail:
          "Sensor sampling, payload formats, and dashboard views are designed together as one system.",
      },
      {
        stage: "Practical Prototyping",
        detail:
          "We validate real-world signal quality and power/network behavior early with working bench prototypes.",
      },
      {
        stage: "Clean Telemetry Pipelines",
        detail:
          "Structured message schemas make it straightforward to add analytics or alerts later.",
      },
    ],
    useCases: [
      "Environmental, asset, or equipment telemetry monitoring",
      "Interactive smart-device proofs of concept",
      "Academic, R&D, or startup hardware-software prototypes",
    ],
    relatedSlugs: [
      "ai-and-machine-learning",
      "web-application-development",
      "mobile-application-development",
    ],
    faqs: [
      {
        question: "Do you handle both the embedded firmware and the web dashboard?",
        answer:
          "Yes. Our focus is bridging the gap between microcontroller/SBC firmware, cloud messaging, and the user-facing dashboard or mobile interface.",
      },
      {
        question: "Can you help build a proof of concept before full manufacturing?",
        answer:
          "Yes. We build functional hardware-software proofs of concept using platforms such as ESP32, Arduino, and Raspberry Pi to validate feasibility early.",
      },
    ],
    seo: {
      title: "IoT and Embedded Systems Development",
      description:
        "IoT development services and embedded systems engineering: sensor integration, ESP32/Raspberry Pi prototyping, MQTT telemetry, and IoT dashboards.",
      keywords: [
        "IoT development services",
        "embedded systems development",
        "sensor integration",
        "IoT dashboards",
        "device-to-cloud",
      ],
    },
  },
  {
    id: "saas-product-development",
    slug: "saas-product-development",
    title: "SaaS Product Development",
    shortTitle: "SaaS Development",
    iconName: "blocks",
    summary:
      "Multi-tenant SaaS architectures, focused MVPs, subscription workflows, role-based access control, and scalable product dashboards.",
    heroHeadline: "From focused MVP to resilient multi-tenant SaaS.",
    heroDescription:
      "We help founders and product teams architect and build subscription software with clean tenant isolation, role-based permissions, and thoughtful product UX.",
    overview:
      "Launching a SaaS product demands balancing speed to validation with sound architectural decisions. Cutting corners on data isolation, billing state, or access control creates painful rewrites later. We build clean, focused SaaS foundations that let you launch quickly while keeping the architecture ready for growth.",
    problemsAddressed: [
      "Over-engineered MVP scopes that delay getting real software into users' hands.",
      "Fragile multi-tenant data models or ad-hoc permission checks.",
      "Inconsistent product UI across onboarding, billing, and core workspace views.",
      "Difficulty evolving early prototypes into maintainable commercial products.",
    ],
    capabilities: [
      "Focused SaaS MVP engineering",
      "Subscription and billing workflow integration",
      "Multi-tenant data architecture",
      "Role-based access control (RBAC)",
      "Product analytics and admin dashboards",
      "Third-party backend and webhook integrations",
      "Ongoing product iteration and maintenance",
    ],
    deliverables: [
      "Scoped MVP architecture and domain data model",
      "Authenticated multi-tenant web application",
      "Role-aware workspace and administration interfaces",
      "Automated validation tests and deployment configuration",
    ],
    technologies: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Docker"],
    approachHighlights: [
      {
        stage: "Disciplined MVP Scoping",
        detail:
          "We focus engineering effort on the core value proposition so you can learn from real users sooner.",
      },
      {
        stage: "Clean Multi-Tenancy",
        detail:
          "Tenant boundaries and role checks are enforced consistently at the server layer.",
      },
      {
        stage: "Product-Minded Iteration",
        detail:
          "Modular UI and typed APIs allow rapid feature refinement as feedback arrives.",
      },
    ],
    useCases: [
      "Founders turning a domain insight into a commercial web software product",
      "Service businesses packaging internal tooling into a client-facing platform",
      "Teams rebuilding an early prototype on a cleaner production foundation",
    ],
    relatedSlugs: [
      "web-application-development",
      "ui-ux-design",
      "cloud-deployment-and-maintenance",
    ],
    faqs: [
      {
        question: "How do you decide what belongs in a SaaS MVP?",
        answer:
          "We map the primary user journey end-to-end and prioritize the smallest coherent workflow that solves the user's core problem reliably.",
      },
      {
        question: "Can you continue supporting the product after the initial release?",
        answer:
          "Yes. We support ongoing feature iterations, performance tuning, and maintenance as your product evolves.",
      },
    ],
    seo: {
      title: "SaaS Product Development",
      description:
        "SaaS product development: focused MVP engineering, multi-tenant applications, subscription platforms, role-based access control, and product dashboards.",
      keywords: [
        "SaaS product development",
        "SaaS MVP development",
        "multi-tenant applications",
        "subscription platforms",
      ],
    },
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    iconName: "pen-tool",
    summary:
      "Research-informed wireframing, interactive prototyping, accessible design systems, and crisp responsive interfaces that elevate usability.",
    heroHeadline: "Calm, purposeful interfaces built around real user tasks.",
    heroDescription:
      "We design cohesive digital experiences—combining user research, information architecture, accessible design systems, and responsive UI craft.",
    overview:
      "Good interface design is clarity made visible. We strip away unnecessary visual noise to highlight the decisions, content, and actions that matter most to users. Every design system we create is built to translate seamlessly into clean, accessible frontend code.",
    problemsAddressed: [
      "Confusing navigation and cluttered screens that increase user drop-off or support requests.",
      "Inconsistent typography, spacing, and components across different product pages.",
      "Poor contrast, missing keyboard states, and inaccessible form patterns.",
      "Designs that look polished in static mockups but break across real viewport sizes.",
    ],
    capabilities: [
      "User workflow research and task mapping",
      "Low- and high-fidelity wireframing",
      "Interactive clickable prototypes",
      "Responsive web and mobile UI design",
      "Tokenized design systems and component libraries",
      "WCAG-aligned accessibility audits and remediation",
      "Usability reviews and interface refinement",
    ],
    deliverables: [
      "Information architecture and user flow diagrams",
      "Centralized design tokens (colour, typography, spacing, radius)",
      "Responsive screen specifications across mobile, tablet, and desktop",
      "Accessible interactive component states (hover, focus, error, empty)",
    ],
    technologies: ["TypeScript", "Tailwind CSS", "React", "Next.js"],
    approachHighlights: [
      {
        stage: "Content & Task Hierarchy",
        detail:
          "We structure typography and spacing so users grasp the primary action within seconds.",
      },
      {
        stage: "Code-Ready Systems",
        detail: "Design tokens map directly to CSS variables and reusable UI components.",
      },
      {
        stage: "Inclusive by Default",
        detail:
          "Contrast ratios, focus indicators, and reduced-motion preferences are designed in from the start.",
      },
    ],
    useCases: [
      "New digital products establishing a coherent visual identity and UI system",
      "Existing web or mobile apps undergoing a usability and visual refresh",
      "Technical teams needing structured component specs before engineering",
    ],
    relatedSlugs: [
      "web-application-development",
      "mobile-application-development",
      "saas-product-development",
    ],
    faqs: [
      {
        question: "Do you only deliver design mockups, or can you implement them too?",
        answer:
          "We do both. Because our designers and frontend engineers work closely together, designs translate cleanly into production React and Tailwind CSS code.",
      },
      {
        question: "Can you review and improve an existing product's UX?",
        answer:
          "Yes. We perform structured usability and accessibility reviews to identify friction points and prioritize practical improvements.",
      },
    ],
    seo: {
      title: "UI/UX Design Services",
      description:
        "UI/UX design services: user research, wireframing, prototyping, responsive interface design, accessible design systems, and usability improvements.",
      keywords: [
        "UI/UX design",
        "design systems",
        "wireframing and prototyping",
        "accessible web design",
      ],
    },
  },
  {
    id: "api-and-system-integration",
    slug: "api-and-system-integration",
    title: "API and System Integration",
    shortTitle: "API Integration",
    iconName: "git-merge",
    summary:
      "Clean REST API design, third-party service integrations, payment gateways, authentication flows, webhooks, and connected business workflows.",
    heroHeadline: "Connecting disparate software into one reliable workflow.",
    heroDescription:
      "We design and integrate REST APIs, webhooks, payment gateways, authentication providers, and third-party platforms with strict validation and error handling.",
    overview:
      "Modern software rarely operates in isolation. Whether you need to expose clean APIs for your own web and mobile apps or connect payment gateways, messaging providers, and internal databases, reliable integration engineering prevents data drift, silent failures, and brittle glue code.",
    problemsAddressed: [
      "Disconnected software systems requiring manual CSV exports and re-uploads.",
      "Undocumented or fragile webhook handlers that silently drop critical events.",
      "Security gaps in API authentication, payload validation, or rate limiting.",
      "Slow or error-prone payment and third-party service integrations.",
    ],
    capabilities: [
      "RESTful API architecture and schema design",
      "Third-party SaaS and platform integrations",
      "Authentication and authorization integration",
      "Payment gateway and checkout integration",
      "Idempotent webhook processing",
      "Real-time event and notification channels",
      "Automated cross-system workflow synchronization",
    ],
    deliverables: [
      "Typed API contracts and schema validation (Zod / OpenAPI-ready)",
      "Resilient integration services with retry and error logging",
      "Webhook signature verification and replay protection",
      "Integration test coverage and endpoint documentation",
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
    ],
    approachHighlights: [
      {
        stage: "Contract-First Design",
        detail:
          "Every endpoint and webhook payload has explicit request/response validation and clear error codes.",
      },
      {
        stage: "Defensive Reliability",
        detail:
          "Timeouts, idempotency keys, and rate limits protect downstream services and user data.",
      },
      {
        stage: "Security Hygiene",
        detail:
          "Secrets stay strictly server-side, payloads are sanitized, and external calls are verified.",
      },
    ],
    useCases: [
      "Connecting e-commerce storefronts with payment, inventory, and notification services",
      "Building unified backend APIs shared by web and mobile applications",
      "Automating data sync between internal databases and external business tools",
    ],
    relatedSlugs: [
      "custom-software-development",
      "web-application-development",
      "cloud-deployment-and-maintenance",
    ],
    faqs: [
      {
        question:
          "How do you prevent duplicate processing on webhooks or payment callbacks?",
        answer:
          "We verify cryptographic signatures on incoming requests and design handlers to be idempotent so repeated deliveries do not cause duplicate side effects.",
      },
      {
        question: "Can you build a unified API for both our web app and mobile app?",
        answer:
          "Yes. We design clean, versioned REST APIs with strict TypeScript or Python schemas that serve multiple client platforms consistently.",
      },
    ],
    seo: {
      title: "API and System Integration",
      description:
        "API and system integration services: REST APIs, third-party integrations, authentication, payment gateways, webhooks, and real-time communication.",
      keywords: [
        "API integration",
        "REST API development",
        "payment gateway integration",
        "webhook architecture",
      ],
    },
  },
  {
    id: "cloud-deployment-and-maintenance",
    slug: "cloud-deployment-and-maintenance",
    title: "Cloud Deployment and Maintenance",
    shortTitle: "Cloud and Maintenance",
    iconName: "cloud",
    summary:
      "Dependable cloud deployments, CI/CD automation, performance tuning, security headers, monitoring, and structured post-launch maintenance.",
    heroHeadline: "Predictable deployments and dependable ongoing care.",
    heroDescription:
      "We configure hosting, CI/CD pipelines, performance optimization, monitoring, and ongoing maintenance so your software stays fast, secure, and current.",
    overview:
      "Shipping the first version is only the beginning of software ownership. Applications need repeatable deployment pipelines, sensible caching, security headers, dependency updates, and responsive troubleshooting. We set up clean cloud hosting and provide structured ongoing maintenance to keep systems healthy.",
    problemsAddressed: [
      "Error-prone manual deployments without automated checks.",
      "Unmonitored runtime errors, slow page loads, or unoptimized assets.",
      "Aging dependencies and neglected security configuration.",
      "Lack of reliable engineering support after an initial build concludes.",
    ],
    capabilities: [
      "Production application deployment and domain configuration",
      "Hosting setup on Vercel, Cloudflare, or containerized environments",
      "Automated CI/CD build, lint, typecheck, and test pipelines",
      "Core Web Vitals and runtime performance optimization",
      "Structured bug diagnosis and resolution",
      "Health checks, uptime awareness, and error monitoring setup",
      "Ongoing dependency updates and application maintenance",
    ],
    deliverables: [
      "Automated CI/CD workflow configuration",
      "Environment variable and security header hardening",
      "Performance audit and asset optimization",
      "Deployment runbook and maintenance checklist",
    ],
    technologies: ["Docker", "Vercel", "Cloudflare", "GitHub", "CI/CD", "Next.js"],
    approachHighlights: [
      {
        stage: "Repeatable Releases",
        detail:
          "Every change passes linting, type checks, and automated tests before reaching production.",
      },
      {
        stage: "Lean Infrastructure",
        detail:
          "We match hosting choices to actual traffic and operational needs rather than over-complicating infrastructure.",
      },
      {
        stage: "Proactive Hygiene",
        detail:
          "Regular dependency reviews and clean error diagnostics keep technical debt low.",
      },
    ],
    useCases: [
      "Moving an application from local development to a secure production domain",
      "Setting up automated GitHub CI/CD checks for an engineering team",
      "Ongoing maintenance and performance optimization for existing web apps",
    ],
    relatedSlugs: [
      "web-application-development",
      "saas-product-development",
      "api-and-system-integration",
    ],
    faqs: [
      {
        question: "What hosting platforms do you work with?",
        answer:
          "We deploy Next.js and Node/Python workloads across modern platforms including Vercel, Cloudflare-compatible environments, and Docker-based cloud servers depending on commercial and technical requirements.",
      },
      {
        question: "Can you maintain an application that was originally built elsewhere?",
        answer:
          "Yes, following a short codebase health review to understand dependencies, build configuration, and immediate priorities.",
      },
    ],
    seo: {
      title: "Cloud Deployment and Maintenance",
      description:
        "Cloud deployment, hosting configuration, CI/CD pipelines, performance optimization, monitoring, and ongoing software maintenance.",
      keywords: [
        "cloud deployment",
        "CI/CD automation",
        "application maintenance",
        "performance optimization",
      ],
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
