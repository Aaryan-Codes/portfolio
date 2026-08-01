export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Sarla Aviation",
    role: "Software Development Engineer",
    period: "Jul 2025 – Present",
    location: "Bengaluru, India",
    summary:
      "Architecting a telemetry analytics platform for high-volume aerospace time-series ingestion, processing, and visualization.",
    highlights: [
      "Built with Next.js, FastAPI, MongoDB, and Docker for scalable telemetry workflows",
      "Designed Grafana-like configurable dashboards with React-Grid-Layout",
      "Optimized large-scale visualization with uPlot and progressive aggregation",
      "Delivered real-time monitoring and control for hardware test benches",
    ],
  },
  {
    company: "Okulo Aerospace",
    role: "SDE-1",
    period: "Sep 2024 – May 2025",
    location: "Bengaluru, India",
    summary:
      "Shipped production-grade aerospace applications with Next.js, TypeScript, FastAPI, and Python.",
    highlights: [
      "Implemented scalable state and routing with Zustand and the Next.js App Router",
      "Integrated AI-powered capabilities into core product workflows",
      "Established frontend testing practices with Jest and React Testing Library",
    ],
  },
  {
    company: "Discover Digital",
    role: "Full Stack Developer (Freelance)",
    period: "Apr 2023 – May 2024",
    location: "Remote",
    summary:
      "Led end-to-end development of multiple web products, including a CRM platform and job marketplace.",
    highlights: [
      "Designed reusable React components and MVC-based Node.js architectures",
      "Improved performance through SSR optimizations and codebase refactoring",
      "Delivered scalable frontend and backend solutions across client projects",
    ],
  },
];
