export type ChapterId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "metrics"
  | "resume"
  | "contact";

export type ChapterMeta = {
  id: ChapterId;
  label: string;
  shortLabel: string;
  index: number;
};

export const chapters: ChapterMeta[] = [
  { id: "hero", label: "Intro", shortLabel: "01", index: 0 },
  { id: "about", label: "About", shortLabel: "02", index: 1 },
  { id: "skills", label: "Skills", shortLabel: "03", index: 2 },
  { id: "projects", label: "Projects", shortLabel: "04", index: 3 },
  { id: "experience", label: "Experience", shortLabel: "05", index: 4 },
  { id: "metrics", label: "Metrics", shortLabel: "06", index: 5 },
  { id: "resume", label: "Resume", shortLabel: "07", index: 6 },
  { id: "contact", label: "Contact", shortLabel: "08", index: 7 },
];

export const chapterById = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter]),
) as Record<ChapterId, ChapterMeta>;
