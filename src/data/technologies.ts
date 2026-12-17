import type { TechnologyCategory, TechnologyItem } from "@/types";

export const technologyCategories: TechnologyCategory[] = [
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "AI and ML",
  "IoT",
  "Cloud and DevOps",
];

/**
 * Candidate technology stack with explicit `approved` flags.
 * Only approved technologies appear in public pages and homepage sections.
 */
export const technologies: TechnologyItem[] = [
  // Frontend
  {
    id: "html-css-js",
    name: "HTML, CSS & JavaScript",
    category: "Frontend",
    role: "Semantic web standards, responsive layout foundations, and browser runtime",
    approved: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    role: "Strict static typing for maintainable full-stack applications",
    approved: true,
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    role: "Component-driven user interfaces and interactive application state",
    approved: true,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    role: "Server-first rendering, App Router architecture, and technical SEO",
    approved: true,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    role: "Tokenized utility styling for consistent design systems",
    approved: true,
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    role: "Server-side JavaScript runtime for APIs and real-time services",
    approved: true,
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "Backend",
    role: "Structured TypeScript backend architecture for scalable services",
    approved: true,
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "Backend",
    role: "Lightweight HTTP routing and REST middleware",
    approved: true,
  },
  {
    id: "python",
    name: "Python",
    category: "Backend",
    role: "Backend services, automation scripting, and data/ML workflows",
    approved: true,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    role: "High-throughput typed Python APIs for services and ML inference",
    approved: true,
  },

  // Mobile
  {
    id: "react-native",
    name: "React Native",
    category: "Mobile",
    role: "Cross-platform Android and iOS mobile application development",
    approved: true,
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Mobile",
    role: "Compiled multi-platform mobile interfaces from a unified codebase",
    approved: true,
  },

  // Database
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    role: "Relational data integrity, structured queries, and transactional reliability",
    approved: true,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    role: "Flexible document storage for evolving application schemas",
    approved: true,
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Database",
    role: "Proven relational storage for web and business applications",
    approved: true,
  },
  {
    id: "redis",
    name: "Redis",
    category: "Database",
    role: "Low-latency caching, session state, and rate-limiting primitives",
    approved: true,
  },

  // AI and ML
  {
    id: "opencv",
    name: "OpenCV",
    category: "AI and ML",
    role: "Computer vision processing, image analysis, and visual pipelines",
    approved: true,
  },
  {
    id: "mediapipe",
    name: "MediaPipe",
    category: "AI and ML",
    role: "Real-time landmark tracking and lightweight perception pipelines",
    approved: true,
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    category: "AI and ML",
    role: "Model training, evaluation, and deployment workflows",
    approved: true,
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "AI and ML",
    role: "Deep learning research, prototyping, and custom model development",
    approved: true,
  },
  {
    id: "scikit-learn",
    name: "Scikit-learn",
    category: "AI and ML",
    role: "Classical machine learning, classification, and baseline modeling",
    approved: true,
  },

  // IoT
  {
    id: "arduino",
    name: "Arduino",
    category: "IoT",
    role: "Rapid microcontroller prototyping and sensor interfacing",
    approved: true,
  },
  {
    id: "esp32",
    name: "ESP32",
    category: "IoT",
    role: "Wi-Fi and BLE-enabled embedded nodes for connected hardware",
    approved: true,
  },
  {
    id: "raspberry-pi",
    name: "Raspberry Pi",
    category: "IoT",
    role: "Edge computing, local gateways, and embedded Linux prototypes",
    approved: true,
  },
  {
    id: "mqtt",
    name: "MQTT",
    category: "IoT",
    role: "Lightweight publish-subscribe telemetry messaging for IoT devices",
    approved: true,
  },
  {
    id: "embedded-c",
    name: "Embedded C",
    category: "IoT",
    role: "Deterministic low-level firmware for resource-constrained hardware",
    approved: true,
  },

  // Cloud and DevOps
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "Cloud and DevOps",
    role: "Version control, code review workflows, and repository collaboration",
    approved: true,
  },
  {
    id: "docker",
    name: "Docker",
    category: "Cloud and DevOps",
    role: "Reproducible containers for consistent local and cloud environments",
    approved: true,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Cloud and DevOps",
    role: "Edge-ready Next.js hosting and preview deployment workflows",
    approved: true,
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    category: "Cloud and DevOps",
    role: "DNS, edge caching, security layers, and serverless edge hosting",
    approved: true,
  },
  {
    id: "cicd",
    name: "CI/CD Pipelines",
    category: "Cloud and DevOps",
    role: "Automated linting, type verification, testing, and release checks",
    approved: true,
  },
];

export function getApprovedTechnologies(): TechnologyItem[] {
  return technologies.filter((tech) => tech.approved);
}

export function getApprovedTechnologiesByCategory(): Record<
  TechnologyCategory,
  TechnologyItem[]
> {
  const approved = getApprovedTechnologies();
  return technologyCategories.reduce(
    (acc, category) => {
      acc[category] = approved.filter((item) => item.category === category);
      return acc;
    },
    {} as Record<TechnologyCategory, TechnologyItem[]>
  );
}
