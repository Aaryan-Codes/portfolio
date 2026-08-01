export type Metric = {
  value: number;
  suffix: string;
  label: string;
};

export const metrics: Metric[] = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "DSA Problems Solved" },
  { value: 4, suffix: "+", label: "Production Systems Built" },
  { value: 10, suffix: "M+", label: "Data Points Processed" },
];
