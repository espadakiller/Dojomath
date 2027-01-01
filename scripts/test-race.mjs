import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
function load(name) {
  if (name === "server-only") return {};
  const text = readFileSync(`lib/race/${name.replace("./", "")}.ts`, "utf8");
  const exports = {};
  const { outputText } = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  new Function("exports", "require", outputText)(exports, load);
  return exports;
}
const { bank, LENGTH, startRace, submit, restoreRace, result, probability, review } = load("engine");
const { teacherReport } = load("report");
const quotas = { N: 5, G: 4, A: 3, M: 3, D: 3, P: 2 };
assert.equal(bank.length, 640);
assert.equal(new Set(bank.map(q => q.id)).size, 640);
const seen = new Set();
for (const q of bank) {
  assert.ok(!seen.has(q.prompt), q.prompt);
  seen.add(q.prompt);
  assert.equal(new Set(q.options).size, 3);
  assert.ok(q.options.includes(q.answer) && q.skill && q.explanation);
  assert.ok(q.prompt.length <= 110 && q.options.every(o => o.length <= 16), q.id + " " + q.prompt + " " + q.options);
}
const extras = { N: 3, A: 2, G: 2, M: 2, D: 1, P: 2 };
for (const grade of [6, 5, 4, 3]) for (let d = 1; d <= 5; d++) {
  const rows = bank.filter(q => q.grade === grade && q.difficulty === d);
  for (const [domain, n] of Object.entries(quotas)) {
    assert.equal(rows.filter(q => q.domain === domain).length, n + extras[domain]);
  }
  for (const format of ["Automatisme", "Calcul flash", "Défi logique"]) {
    assert.equal(rows.filter(q => q.format === format).length, 4);
  }
}
let seed = 9753;
const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
function run(policy) {
  let race = startRace(random);
  const remaining = { ...quotas };
  for (let i = 0; i < LENGTH; i++) {
    const q = race.current, outcome = policy(q, i), index = q.options.indexOf(q.answer);
    const step = submit(race, outcome === null ? null : outcome ? index : (index + 1) % 3, random);
    const delta = step.attempts.at(-1).theta - (race.attempts.at(-1)?.theta ?? 0);
    assert.ok(outcome ? delta > 0 : delta < 0);
    if (i < LENGTH - 1) assert.ok(outcome ? step.current.b >= q.b : step.current.b <= q.b);
    remaining[q.domain]--;
    race = step;
  }
  assert.ok(Object.values(remaining).every(n => !n));
  assert.equal(new Set(race.attempts.map(a => a.item.id)).size, LENGTH);
  const { topics, successes, skipped } = review(race.attempts);
  assert.deepEqual(topics.flat().map(a => a.number).sort((a,b) => a-b),
    race.attempts.flatMap((a,i) => !a.correct && a.response !== null ? [i+1] : []));
  assert.equal(topics.flat().length + successes.length + skipped.length, LENGTH);
  for (const group of topics) {
    assert.ok(group.every(a => a.item.grade === group[0].item.grade && a.item.domain === group[0].item.domain));
  }
  assert.ok(successes.every(a => a.correct) && skipped.every(a => a.response === null));
  assert.equal(submit(race, 0, random), race);
  const score = result(race);
  assert.ok([6, 5, 4, 3].includes(score.grade));
  return score;
}
assert.equal(run(() => true).grade, 3);
const wrong = run(() => false);
assert.equal(wrong.grade, 6);
assert.equal(wrong.reason, "chance");
const blank = run(() => null);
assert.equal(blank.grade, 6);
assert.equal(blank.reason, "incomplete");
assert.equal(run((q, i) => i < 14 ? true : null).reason, "incomplete");

let demo = startRace(random);
for (let i = 0; i < LENGTH; i++) {
  const { options, answer } = demo.current;
  const lane = options.indexOf(answer);
  demo = submit(demo, i % 4 === 0 ? null : i % 4 === 1 ? (lane + 1) % 3 : lane, random);
}
const answers = demo.attempts.map(({ item, response }) => ({ id: item.id, response }));
const restored = restoreRace(answers.map(entry => ({ ...entry, correct: true, theta: 4 })));
assert.deepEqual(result(restored), result(demo));
assert.deepEqual(restored.weights, demo.weights);
assert.equal(result(restored).hits, 10);
assert.equal(result(restored).count, 15);
assert.equal(result(restored).reason, "chance");
for (const invalid of [null, [], answers.slice(1), [...answers, answers[0]], [answers[1], ...answers.slice(1)],
  bank.filter(q => q.domain === "N").slice(0, LENGTH).map(q => ({ id: q.id, response: q.answer })),
  ...[undefined, null, {}, { id: "fake", response: null }, { id: answers[0].id, response: "fake" },
    { id: answers[0].id }, { id: answers[0].id, response: 1 }].map(entry => [entry, ...answers.slice(1)])]) {
  assert.equal(restoreRace(invalid), null);
}
const allBlank = restoreRace(answers.map(({ id }) => ({ id, response: null })));
const allWrong = restoreRace(demo.attempts.map(({ item }) => ({
  id: item.id, response: item.options.find(value => value !== item.answer),
})));
assert.deepEqual(allBlank.weights, allWrong.weights);
assert.deepEqual(allBlank.attempts.map(a => a.theta), allWrong.attempts.map(a => a.theta));
assert.equal(result(allBlank).grade, 6);
const student = { firstName: "<script>", lastName: "A & B" };
const report = race => teacherReport(race, student, "2027-01-10T12:00:00Z");
assert.throws(() => report(startRace(random)), /incomplète/);
const html = report(restored);
assert.ok(html.includes("&lt;script&gt; A &amp; B"));
assert.ok(!html.includes("<script"));
assert.equal((html.match(/class="entry"/g) ?? []).length, LENGTH);
assert.equal((html.match(/>Sans réponse</g) ?? []).length, 5);
assert.equal((html.match(/>Erreur</g) ?? []).length, 5);
for (const { id } of answers) assert.ok(html.includes(id));
assert.match(html, /Prochaine séance/);
assert.match(report(allBlank), /Aucune réponse enregistrée/);
assert.match(report(allBlank), /plancher du test/);
const perfect = restoreRace(demo.attempts.map(({ item }) => ({ id: item.id, response: item.answer })));
assert.match(report(perfect), /Les vingt réponses sont justes/);
console.log("640 items, reports, replay, coverage, transitions, omissions and boundaries OK");
for (const level of [-1.5, -.5, .5, 1.5]) {
  const tally = {};
  let avg = 0;
  const n = Number(process.argv[2] || 50);
  for (let i = 0; i < n; i++) {
    const r = run(q => random() < probability(level, q.b));
    tally[r.grade] = (tally[r.grade] || 0) + 1;
    avg += r.theta / n;
  }
  console.log(level, avg.toFixed(2), tally);
}
