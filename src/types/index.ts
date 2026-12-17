export type ProductStatus = "concept" | "research" | "development" | "beta" | "available";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProductStatus;
  features: string[];
  targetAudience: string[];
  technologies: string[];
  image?: string;
  websiteUrl?: string;
  published: boolean;
  featured: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  iconName:
    | "globe"
    | "smartphone"
    | "layers"
    | "brain"
    | "cpu"
    | "blocks"
    | "pen-tool"
    | "git-merge"
    | "cloud";
  summary: string;
  heroHeadline: string;
  heroDescription: string;
  overview: string;
  problemsAddressed: string[];
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
  approachHighlights: {
    stage: string;
    detail: string;
  }[];
  useCases: string[];
  relatedSlugs: string[];
  faqs: FAQItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export type TechnologyCategory =
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Database"
  | "AI and ML"
  | "IoT"
  | "Cloud and DevOps";

export interface TechnologyItem {
  id: string;
  name: string;
  category: TechnologyCategory;
  role: string;
  approved: boolean;
}

export interface SolutionItem {
  id: string;
  title: string;
  sector: string;
  summary: string;
  potentialCapabilities: string[];
  relatedServiceSlug: string;
}

export type ArticleCategory =
  | "Web Development"
  | "Mobile Development"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "IoT"
  | "Software Engineering"
  | "Product Development"
  | "Technical Tutorials";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    code: string;
  };
}

export interface InsightArticle {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  category: ArticleCategory;
  tags: string[];
  coverImage?: string;
  readingTime: string;
  published: boolean;
  sections: ArticleSection[];
}

export interface CareerOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  experience: string;
  employmentType: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  location: string;
  description: string;
  requirements: string[];
  applicationInstructions: string;
  active: boolean;
}
