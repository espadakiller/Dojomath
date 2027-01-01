import catalog from "./chapters.json";

export type LessonFile = {
  kind: "Cours" | "Fiche" | "Activité" | "Exercices" | "Corrigé" | "Quiz";
  title: string;
  href: string;
  pages: number;
};

export type LessonNote = {
  method: string;
  lesson: string;
  diagram?: "segment" | "fractions" | "paralleles" | "triangle" | "translation";
  formula: string;
  example: string;
  caution: string;
};

export type Chapter = {
  number: number;
  title: string;
  note?: LessonNote;
  reading?: string;
  documents: LessonFile[];
};

export const chapters = catalog as Partial<Record<string, Chapter[]>>;
