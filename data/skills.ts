export type SkillCard = {
  title: string;
  description: string;
  iconKeys: string[];
  tools: string[];
};

export const skillCards: SkillCard[] = [
  {
    title: "Programming Languages",
    description:
      "Core languages used across full stack systems, data tooling, and interface engineering.",
    iconKeys: ["TypeScript", "Python", "Java", "SQL", "JavaScript"],
    tools: ["TypeScript", "Python", "Java", "SQL", "JavaScript"],
  },
  {
    title: "Frontend",
    description:
      "Modern React stacks for responsive product interfaces, design systems, and app architecture.",
    iconKeys: ["React", "Next.js", "Zustand", "Tailwind CSS", "Shadcn/UI"],
    tools: ["React", "Next.js", "Zustand", "Tailwind CSS", "Shadcn/UI"],
  },
  {
    title: "Backend",
    description:
      "API and service layers for scalable backends, realtime channels, and integration-heavy systems.",
    iconKeys: ["FastAPI", "Node.js", "Express.js", "REST API", "WebSockets"],
    tools: ["FastAPI", "Node.js", "Express.js", "REST API", "WebSockets"],
  },
  {
    title: "Databases",
    description:
      "Relational and document stores with SQL-first modeling and performance-minded data access.",
    iconKeys: ["PostgreSQL", "MongoDB", "MySQL", "SQL"],
    tools: ["PostgreSQL", "MongoDB", "MySQL", "SQL"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure, containers, and delivery pipelines that keep systems reliable at scale.",
    iconKeys: ["AWS", "GCP", "Docker", "CI/CD", "Git"],
    tools: ["AWS", "GCP", "Docker", "CI/CD", "Git"],
  },
  {
    title: "Systems & Concepts",
    description:
      "Domain concepts spanning realtime pipelines, telemetry platforms, and dense data visualization.",
    iconKeys: ["Real-Time Systems", "Telemetry", "Data Visualization", "uPlot"],
    tools: ["Real-Time Systems", "Telemetry", "Data Visualization", "uPlot"],
  },
  {
    title: "Desktop",
    description:
      "Cross-platform desktop application tooling for native-feeling engineering software.",
    iconKeys: ["Tauri", "PyQt5"],
    tools: ["Tauri", "PyQt5"],
  },
];
