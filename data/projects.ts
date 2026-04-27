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
    title: "Sarla Aviation",
    description:
      "Telemetry analysis platform with Grafana-like dashboards for high-volume aerospace time-series workflows.",
    highlights: [
      "Millions of data points processed",
      "M4 progressive rendering",
      "Real-time and historical exploration",
    ],
    stack: [
      { label: "Next.js" },
      { label: "FastAPI" },
      { label: "MongoDB" },
      { label: "Docker" },
      { label: "uPlot" },
    ],
    ctaLabel: "View Case Study",
    href: "#",
  },
  {
    title: "CoffeeTable.VC",
    description:
      "AI-first investment research platform where pitch decks become editable investment memos in a guided workflow.",
    highlights: [
      "Pitch deck ingestion pipeline",
      "AI memo generation",
      "Collaborative live editing",
    ],
    stack: [
      { label: "Next.js" },
      { label: "TypeScript" },
      { label: "AI Workflows" },
      { label: "PostgreSQL" },
    ],
    ctaLabel: "View Case Study",
    href: "#",
  },
  {
    title: "Makura World",
    description:
      "Creator-commerce marketplace connecting independent creators with buyers through discovery and conversion focused UX.",
    highlights: [
      "Marketplace architecture",
      "Search and discovery flows",
      "End-to-end transaction journey",
    ],
    stack: [
      { label: "Next.js" },
      { label: "Node.js" },
      { label: "Payments" },
      { label: "Cloud" },
    ],
    ctaLabel: "View Case Study",
    href: "#",
  },
];
