export const subjects = {
  N: "Nombres et calculs",
  A: "Algèbre et algorithmes",
  G: "Géométrie et espace",
  M: "Grandeurs et mesures",
  D: "Données et probabilités",
  P: "Proportionnalité et fonctions",
} as const;

export type Subject = keyof typeof subjects;
export type Grade = 6 | 5 | 4 | 3;
export type Row = [
  domain: Subject, difficulty: 1 | 2 | 3 | 4 | 5, skill: string,
  prompt: string, answer: string, distractorA: string, distractorB: string, explanation: string,
];

export type Bonus = [...Row, format: "Automatisme" | "Calcul flash" | "Défi logique"];
