import { six } from "./six";
import { cinq } from "./cinq";
import { quatre } from "./quatre";
import { trois } from "./trois";
import { sixPlus } from "./six-plus";
import { cinqPlus } from "./cinq-plus";
import { quatrePlus } from "./quatre-plus";
import { troisPlus } from "./trois-plus";
import type { Bonus, Grade, Row, Subject } from "./types";

export const LENGTH = 20;
const quotas: Record<Subject, number> = { N: 5, G: 4, A: 3, M: 3, D: 3, P: 2 };
const grades = [6, 5, 4, 3] as const;
const levels = [-1.5, -0.5, 0.5, 1.5];
const scale = Array.from({ length: 161 }, (_, i) => (i - 80) / 20);
const initial = scale.map(t => Math.exp(-0.5 * (t / 1.65) ** 2));
const prior = normalize(initial);

function normalize(values: number[]) {
  const sum = values.reduce((x, y) => x + y, 0);
  return values.map(value => value / sum);
}

function mean(weights: number[]) {
  return weights.reduce((sum, w, i) => sum + w * scale[i], 0);
}

// A 3-parameter logistic curve with shared slope and 1-in-3 guessing floor.
// The difficulty scale is an editorial hypothesis, not a standardized score.
export function probability(theta: number, b: number) {
  return 1 / 3 + (2 / 3) / (1 + Math.exp(-1.65 * (theta - b)));
}

function entropy(p: number) {
  return -p * Math.log(p) - (1 - p) * Math.log(1 - p);
}

function items(grade: Grade, rows: (Row | Bonus)[]) {
  return rows.map(([domain, difficulty, skill, prompt, answer, wrong1, wrong2, explanation, format = "Programme"], i) => {
    const b = levels[grades.indexOf(grade)] + (difficulty - 3) * .25;
    return {
      id: `${grade}e-${String(i + 1).padStart(3, "0")}`, grade, domain, difficulty, b,
      skill, prompt, answer, options: [answer, wrong1, wrong2], explanation, format,
    };
  });
}
export const bank = [
  ...items(6, [...six, ...sixPlus]), ...items(5, [...cinq, ...cinqPlus]),
  ...items(4, [...quatre, ...quatrePlus]), ...items(3, [...trois, ...troisPlus]),
];
export type Question = typeof bank[number];
export type Attempt = { item: Question; response: string | null; correct: boolean; theta: number };
export type Race = { current: Question; attempts: Attempt[]; weights: number[] };

function shuffled<T>(list: T[], random: () => number) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Mutual information between the latent level and the possible next response.
// Cache once per difficulty within a turn.
function information(weights: number[], b: number) {
  let predicted = 0, conditional = 0;
  for (let i = 0; i < weights.length; i++) {
    const p = probability(scale[i], b);
    predicted += weights[i] * p;
    conditional += weights[i] * entropy(p);
  }
  return entropy(predicted) - conditional;
}

function next(weights: number[], attempts: Attempt[], random: () => number) {
  const last = attempts.at(-1);
  const remaining = { ...quotas };
  for (const { item } of attempts) remaining[item.domain]--;
  const domains = (Object.keys(remaining) as Subject[]).filter(key => remaining[key] > 0);
  const used = new Set(attempts.map(a => a.item.id));
  const eligible = bank.filter(q => !used.has(q.id) && domains.includes(q.domain));
  const varied = eligible.filter(q => q.domain !== last?.item.domain);
  const pool = varied.length ? varied : eligible;
  // Step up or down, respecting the limits of the domain and avoiding repeats.
  const directed = last ? pool.filter(q => last.correct ? q.b > last.item.b : q.b < last.item.b) : pool;
  const edge = last ? pool.filter(q => q.b === last.item.b) : [];
  const candidates = directed.length ? directed : edge.length ? edge : pool;
  const scores = new Map<number, number>();
  for (const { b } of candidates) if (!scores.has(b)) scores.set(b, information(weights, b));
  const best = Math.max(...scores.values());
  const close = candidates.filter(q => scores.get(q.b)! >= best * .965);
  // Randomize among informative items. Prefer topics that are furthest behind their quota.
  const priority = (q: Question) => remaining[q.domain] / quotas[q.domain];
  // Introduce each format once, only among candidates of suitable difficulty.
  const seenFormats = new Set(attempts.map(a => a.item.format));
  const fresh = close.filter(q => !seenFormats.has(q.format));
  const options = shuffled(fresh.length ? fresh : close, random).sort((a, b) => priority(b) - priority(a));
  const chosen = options[0];
  return { ...chosen, options: shuffled(chosen.options, random) };
}

export function startRace(random = Math.random): Race {
  return { current: next(prior, [], random), attempts: [], weights: prior };
}

function score(previous: number[], item: Question, response: string | null) {
  // An omission has the same scoring weight as an error. Keep it identifiable in feedback.
  const correct = response === item.answer;
  const weights = normalize(previous.map((w, i) => {
    const p = probability(scale[i], item.b);
    return w * (correct ? p : 1 - p);
  }));
  return { weights, attempt: { item, response, correct, theta: mean(weights) } };
}

export function submit(race: Race, lane: number | null, random = Math.random): Race {
  if (race.attempts.length >= LENGTH) return race;
  const item = race.current;
  const response = lane === null ? null : item.options[lane] ?? null;
  const { weights, attempt } = score(race.weights, item, response);
  const attempts = [...race.attempts, attempt];
  return { weights, attempts, current: attempts.length === LENGTH ? item : next(weights, attempts, random) };
}

// Never trust a submitted score, question text, student level or correctness flag.
// The stored answers survive a change of lane order or of the selection algorithm.
const byId = new Map(bank.map(q => [q.id, q]));

export function restoreRace(answers: unknown): Race | null {
  if (!Array.isArray(answers) || answers.length !== LENGTH) return null;
  const remaining = { ...quotas };
  const used = new Set<string>();
  const attempts: Attempt[] = [];
  let weights = prior;
  for (const entry of answers) {
    if (!entry || typeof entry !== "object" || typeof entry.id !== "string") return null;
    const item = byId.get(entry.id);
    if (!item || used.has(item.id) || remaining[item.domain] <= 0) return null;
    const response: unknown = entry.response;
    if (response !== null && (typeof response !== "string" || !item.options.includes(response))) return null;
    used.add(item.id);
    remaining[item.domain]--;
    const step = score(weights, item, response);
    weights = step.weights;
    attempts.push(step.attempt);
  }
  if (Object.values(remaining).some(n => n !== 0)) return null;
  return { current: attempts[LENGTH - 1].item, attempts, weights };
}

function quantile(weights: number[], fraction: number) {
  let cumulative = 0;
  const i = weights.findIndex(w => (cumulative += w) >= fraction);
  return i === -1 ? scale.at(-1)! : scale[i];
}

// Exact chance of at least k hits with n random choices out of three.
function randomTail(n: number, k: number) {
  let term = (2 / 3) ** n, tail = 0;
  for (let i = 0; i <= n; i++) {
    if (i >= k) tail += term;
    term *= (n - i) / (2 * (i + 1));
  }
  return tail;
}

export function result({ attempts, weights }: Race) {
  const count = attempts.filter(a => a.response !== null).length;
  const hits = attempts.filter(a => a.correct).length;
  const theta = mean(weights);
  const gradeAt = (t: number) => grades[t < -1 ? 0 : t < 0 ? 1 : t < 1 ? 2 : 3];
  const low = gradeAt(quantile(weights, .1)), high = gradeAt(quantile(weights, .9));
  const reason = count < 15 ? "incomplete" : randomTail(attempts.length, hits) > .05 ? "chance" : null;
  return { grade: gradeAt(theta), reason, count, hits, theta, low, high };
}

export function review(attempts: Attempt[]) {
  const numbered = attempts.map((attempt, i) => ({ ...attempt, number: i + 1 }));
  const mistakes = numbered.filter(a => a.response !== null && !a.correct);
  const groups = new Map<string, typeof mistakes>();
  for (const attempt of mistakes) {
    const key = `${attempt.item.grade}-${attempt.item.domain}`;
    const group = groups.get(key) ?? [];
    group.push(attempt);
    groups.set(key, group);
  }
  // Repeated difficulties first, then earlier prerequisites within a tie.
  const topics = [...groups.values()].sort((a, b) =>
    b.length - a.length || b[0].item.grade - a[0].item.grade || a[0].item.b - b[0].item.b
  );
  return {
    topics,
    skipped: numbered.filter(a => a.response === null),
    successes: numbered.filter(a => a.correct),
  };
}
