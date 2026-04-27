"use client";

import { cn } from "@/lib/utils";
import {
  Activity,
  Braces,
  BarChart3,
  Binary,
  Bot,
  BrainCircuit,
  Boxes,
  Cloud,
  CodeXml,
  Cpu,
  CreditCard,
  Database,
  Layers3,
  LineChart,
  MonitorCog,
  Orbit,
  Rocket,
  ServerCog,
  Webhook,
  Workflow,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFramer,
  SiGreensock,
  SiCss,
  SiHtml5,
  
  SiJavascript,
  SiGooglecloud,
  SiGit,
  SiMysql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

type IconComponent = IconType | ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
  "AI Workflows": Bot,
  "AI Integrations": BrainCircuit,
  AWS: Cloud,
  "Backend Systems": ServerCog,
  "CI/CD": Workflow,
  "Cloud + DevOps": Cloud,
  Cloud,
  Components: Boxes,
  CSS: SiCss,
  Design: SiFigma,
  Docker: SiDocker,
  "Express.js": SiExpress,
  FastAPI: SiFastapi,
  Figma: SiFigma,
  "Framer Motion": SiFramer,
  "Frontend Engineering": CodeXml,
  GSAP: SiGreensock,
  GCP: SiGooglecloud,
  Git: SiGit,
  HTML: SiHtml5,
  // Java: SiJava,
  JavaScript: SiJavascript,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  Payments: CreditCard,
  Performance: Activity,
  "Performance Optimization": Activity,
  PostgreSQL: SiPostgresql,
  "Prompt Engineering": BrainCircuit,
  Python: SiPython,
  React: SiReact,
  "React Three Fiber": Orbit,
  "REST API": Webhook,
  Shipping: Rocket,
  SQL: Database,
  Systems: Cpu,
  Tailwind: SiTailwindcss,
  "Tailwind CSS": SiTailwindcss,
  "Three.js": SiThreedotjs,
  Tooling: Wrench,
  TypeScript: SiTypescript,
  "UI / UX Systems": Layers3,
  uPlot: BarChart3,
  // "Visual Studio": SiVisualstudiocode,
  Workflows: Workflow,
  Architecture: Binary,
  "Data Visualization": LineChart,
  "Programming Languages": Braces,
  "Libraries & Frameworks": Layers3,
  "Databases & Querying": Database,
  "Cloud & DevOps": Cloud,
  "Product Engineering": Cpu,
  "Tooling & Practices": Wrench,
};

export function TechIcon({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const Icon = iconMap[label] ?? MonitorCog;
  return <Icon aria-hidden className={cn("h-4 w-4 shrink-0", className)} />;
}
