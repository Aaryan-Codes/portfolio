export type AboutFocus = {
  id: string;
  label: string;
  title: string;
  body: string;
  tags?: string[];
};

export const aboutStory = {
  paragraphs: [
    "I build systems that have to stay calm under pressure — telemetry platforms, realtime controls, and product surfaces where speed and clarity both matter.",
    "That work has taken me through Sarla Aviation, Okulo Aerospace, and Discover Digital: aerospace dashboards, AI-assisted workflows, and production web apps that ship past the demo.",
  ],
  closer: "I care about the craft between the stack and the screen — interfaces that feel inevitable, systems that hold up.",
} as const;

export const aboutFocuses: AboutFocus[] = [
  {
    id: "aerospace",
    label: "Aerospace telemetry",
    title: "High-volume time-series, made readable",
    body: "At Sarla Aviation I architect telemetry analytics for aerospace data — ingestion, processing, and Grafana-like dashboards that stay usable when the volume climbs.",
    tags: ["Next.js", "FastAPI", "MongoDB", "Docker"],
  },
  {
    id: "realtime",
    label: "Realtime systems",
    title: "Monitoring that has to be right now",
    body: "Realtime monitoring and control for hardware test benches — progressive aggregation, live visualization, and interfaces operators can trust under load.",
    tags: ["uPlot", "React", "Time-series"],
  },
  {
    id: "ai",
    label: "AI workflows",
    title: "AI folded into the product, not bolted on",
    body: "From Okulo’s aerospace apps to CoffeeTable.VC’s research memos — AI-assisted workflows that sit inside real product surfaces, not side demos.",
    tags: ["TypeScript", "React", "AI Workflows"],
  },
  {
    id: "fullstack",
    label: "Full-stack craft",
    title: "End-to-end when it counts",
    body: "TypeScript and Python across Next.js, FastAPI, PostgreSQL, MongoDB, AWS, GCP, and desktop tooling with Tauri and PyQt5 — whatever the product needs to ship clean.",
    tags: ["TypeScript", "Python", "Next.js", "FastAPI", "AWS", "GCP"],
  },
];
