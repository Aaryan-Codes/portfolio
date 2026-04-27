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
      "Production-ready languages used across full stack systems, data tooling, and interface engineering.",
    iconKeys: ["Java", "TypeScript", "Python", "JavaScript", "HTML", "CSS"],
    tools: ["Java", "TypeScript", "Python", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Libraries & Frameworks",
    description:
      "Modern front-end and backend frameworks for scalable product delivery and service architecture.",
    iconKeys: ["React", "Next.js", "FastAPI", "Express.js", "Node.js"],
    tools: ["React", "Next.js", "FastAPI", "Express.js", "Node.js"],
  },
  {
    title: "Databases & Querying",
    description:
      "Relational and document data stores with SQL-first workflows and performance-first modeling.",
    iconKeys: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
    tools: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure, deployments, and automation practices that keep systems reliable at scale.",
    iconKeys: ["AWS", "GCP", "Docker", "CI/CD", "Git"],
    tools: ["AWS", "GCP", "Docker", "CI/CD", "Git"],
  },
  {
    title: "Product Engineering",
    description:
      "API delivery, system integration, and performance-minded frontend development.",
    iconKeys: ["REST API", "Performance", "Architecture", "Systems"],
    tools: ["REST API", "Performance", "Architecture", "Systems"],
  },
  {
    title: "Tooling & Practices",
    description:
      "Daily developer workflow tooling and AI-assisted practices for faster iteration.",
    iconKeys: ["Visual Studio", "Prompt Engineering"],
    tools: ["Visual Studio", "Prompt Engineering"],
  },
];
