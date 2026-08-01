export type Project = {
  title: string;
  description: string;
  highlights: string[];
  stack: { label: string }[];
  ctaLabel: string;
  href: string;
};

export const projects: Project[] = [
  {
    title: "CoffeeTable.VC",
    description:
      "AI-powered investment research platform that turns company data and documents into decision-ready investment memos.",
    highlights: [
      "Pitch deck ingestion and asynchronous memo generation",
      "Collaborative Slate editor workflow for live memo editing",
      "Backend orchestration, access control, and editor sync",
    ],
    stack: [
      { label: "TypeScript" },
      { label: "React" },
      { label: "Express.js" },
      { label: "PostgreSQL" },
      { label: "AWS" },
      { label: "AI Workflows" },
    ],
    ctaLabel: "View Live",
    href: "https://www.coffeetable.vc/",
  },
  {
    title: "Makura World",
    description:
      "Full-stack creator marketplace connecting independent creators with buyers through a unified commerce platform.",
    highlights: [
      "Authentication and role-based access control",
      "Payments and creator/admin management systems",
      "End-to-end marketplace architecture on GCP",
    ],
    stack: [
      { label: "TypeScript" },
      { label: "Next.js" },
      { label: "Node.js" },
      { label: "Express.js" },
      { label: "MongoDB" },
      { label: "GCP" },
    ],
    ctaLabel: "View Live",
    href: "https://www.makura.world/",
  },
];
