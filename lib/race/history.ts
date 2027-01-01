import type { Grade } from "./types";

export type RaceSummary = {
  runId: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  grade: Grade;
  hits: number;
  omitted: number;
  fragile: boolean;
};
