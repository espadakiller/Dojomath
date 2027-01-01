import "server-only";

import { LENGTH, result, type Attempt, type Question, type Race } from "./engine";
import { subjects, type Subject } from "./types";

type Observed = Attempt & { number: number };
const domains = Object.keys(subjects) as Subject[];

const escape = (value: string) => value
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const grade = (year: number) => `${year}<sup>e</sup>`;
const successCount = (rows: Attempt[]) => rows.filter(a => a.correct).length;
const omittedCount = (rows: Attempt[]) => rows.filter(a => a.response === null).length;
const reference = (row: Observed) => `Q${row.number}`;

// Teaching prompts, never a diagnosis inferred from the distractor alone.
const general: Record<Subject, string> = {
  N: "Faire estimer l’ordre de grandeur, décomposer le calcul et vérifier le résultat par une opération inverse.",
  A: "Faire décrire les étapes à voix haute. Essayer une valeur simple, puis vérifier la règle avec une autre valeur.",
  G: "Faire tracer et coder la figure. Demander quelles données autorisent la propriété utilisée.",
  M: "Faire nommer la grandeur recherchée, choisir une unité commune et contrôler l’ordre de grandeur.",
  D: "Faire organiser les données en tableau. Demander ce que représentent le total et chacun des effectifs.",
  P: "Faire associer les deux grandeurs, identifier la quantité de référence et vérifier le raisonnement sur un exemple simple.",
};

function activity(item: Question) {
  const word = item.skill.toLocaleLowerCase("fr");
  if (item.domain === "D") {
    if (/probab|hasard|tirage|év[èé]nement|issues|expérience|favorables|chance|certitude/.test(word))
      return "Faire lister les issues ou construire un arbre. Souligner les cas favorables et vérifier si les issues ont toutes la même probabilité.";
    if (/médiane|moyenne|étendue|valeur extrême/.test(word))
      return "Faire trier la série et préciser l’indicateur demandé. Modifier une valeur extrême et demander quel indicateur change.";
    if (/secteur|diagramme/.test(word))
      return "Faire associer le disque entier au total des effectifs, à 100 % et à 360°. Retrouver la part d’un secteur par proportionnalité.";
    return general.D;
  }
  if (item.domain === "M") {
    if (/vitesse|débit|volumique|km\/h/.test(word))
      return "Faire nommer les deux grandeurs en jeu et écrire le rapport qui les relie. Convertir les unités séparément, puis vérifier leur cohérence.";
    if (/heure|horaire|durée|minute/.test(word))
      return "Faire placer les instants sur une ligne du temps et décomposer la durée en étapes. Reprendre le passage de 60 minutes à une heure.";
    if (/agrandissement|réduction|rapport|échelle/.test(word))
      return "Faire doubler les dimensions d’un cube et comparer longueurs, aires et volumes. Retrouver l’exposant du coefficient pour la grandeur cherchée.";
    if (/conversion|convertir|changer d’unité/.test(word))
      return "Faire écrire les unités de départ et d’arrivée. Justifier le facteur de conversion sur un exemple où la mesure vaut 1.";
    if (/aire|volume|périmètre|superficie|contour/.test(word))
      return "Faire distinguer le contour, la surface et l’espace occupé. Choisir la formule et justifier l’unité du résultat.";
    return general.M;
  }
  if (item.domain === "G") {
    if (/pythagore|hypoténuse/.test(word))
      return "Faire identifier le plus grand côté. Préciser si l’on connaît déjà l’angle droit ou si l’on cherche à le prouver.";
    if (/thalès|semblable|homothétie|similitude/.test(word))
      return "Colorier de la même couleur les côtés correspondants. Faire prévoir si l’on agrandit ou réduit avant d’écrire le rapport.";
    if (/sinus|tangente|trigonométrie/.test(word))
      return "Faire repérer l’angle étudié et nommer les côtés du triangle rectangle. Choisir le rapport qui utilise les deux longueurs concernées.";
    if (/cube|patron|prisme|pavé|solide|cône/.test(word))
      return "Faire manipuler une maquette du solide. Faire distinguer faces, sommets et arêtes, y compris les éléments cachés.";
    if (/symétri|rotation|translation|demi-tour/.test(word))
      return "Faire déplacer un point repère sur quadrillage, puis un second. Justifier la position de chaque image par la transformation choisie.";
    return general.G;
  }
  if (item.domain === "A") {
    if (/équation|solution/.test(word))
      return "Faire résoudre sans les choix proposés, puis vérifier chaque solution dans l’égalité de départ.";
    if (/développ|factoris|littéral|binôme|distributivité|réduire|termes|identité/.test(word))
      return "Faire repérer les facteurs et les termes. Vérifier la distributivité à chaque ligne. Tester deux valeurs pour repérer une erreur éventuelle.";
    if (/boucle|instruction|programme|algorithme|conditionnel/.test(word))
      return "Faire dresser une table avec une ligne par étape et une colonne par variable. Vérifier les valeurs avant et après la dernière étape.";
    if (/motif|suite|répétition|rang/.test(word))
      return "Faire dessiner les premiers termes et noter leur rang. Demander de décrire la régularité, puis de prévoir le terme suivant.";
    return general.A;
  }
  if (/pourcentage|%|taux|hausse|remise|évolution|prix initial/.test(word))
    return "Faire nommer la valeur qui représente 100 %. Reprendre le calcul avec une base de 100, puis réintroduire les valeurs du problème.";
  if (item.domain === "P") {
    if (/fonction|image|antécédent|affine|coefficient directeur|ordonnée/.test(word))
      return "Faire construire un tableau à deux lignes. Retrouver la valeur connue, puis distinguer le nombre de départ de son image.";
    if (/échelle|sur un plan/.test(word))
      return "Faire écrire les deux longueurs dans la même unité. Indiquer sur le tableau quelle ligne représente le plan et laquelle représente la réalité.";
    return general.P;
  }
  if (/puissance|exposant|scientifique/.test(word))
    return "Faire écrire une puissance sous forme de produit ou d’inverse. Demander de prédire la taille du résultat avant le calcul.";
  if (/racine|carré parfait/.test(word))
    return "Faire retrouver les carrés parfaits voisins. Encadrer la racine positive, puis contrôler le résultat en élevant au carré.";
  if (/fraction|rationnel|dénominateur/.test(word))
    return "Faire placer les nombres sur une droite graduée en fixant l’unité. Demander quelle transformation conserve la valeur d’une fraction.";
  if (/relatif|opposé|signe|négatif/.test(word))
    return "Faire distinguer le signe du nombre et celui de l’opération. Refaire le calcul en changeant un seul signe et comparer.";
  if (/diviseur|divisibilité|multiple|premier|périodique/.test(word))
    return "Faire écrire les premières égalités de produits utiles. Demander si le nombre recherché doit diviser les données ou en être un multiple.";
  if (/décim|chiffre|centième|grand entier/.test(word))
    return "Faire décomposer le nombre par rang dans un tableau de numération. Demander ce que vaut chaque chiffre avant de calculer.";
  return general[item.domain];
}

function performance(label: string, rows: Observed[]) {
  const hits = successCount(rows);
  const omitted = omittedCount(rows);
  const failures = rows.filter(a => !a.correct);
  const detail = failures.length ? failures.map(reference).join(", ") : "—";
  return `<tr><th scope="row">${escape(label)}</th><td>${hits}/${rows.length}</td>
    <td>${rows.length - hits - omitted}</td><td>${omitted}</td><td>${detail}</td></tr>`;
}

function table(label: string, body: string) {
  return `<table><thead><tr><th>${label}</th><th>Réussites</th><th>Erreurs</th><th>Omissions</th><th>À reprendre</th></tr></thead>
    <tbody>${body}</tbody></table>`;
}

function priorities(rows: Observed[]) {
  const groups = new Map<string, Observed[]>();
  for (const row of rows) {
    if (row.correct) continue;
    const key = `${row.item.domain}-${row.item.grade}`;
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  // Repeat errors first, starting with prerequisites. Omission-only groups need a retest.
  return Array.from(groups.values()).map(group =>
    group.sort((a, b) => Number(a.response === null) - Number(b.response === null) || a.item.b - b.item.b)
  ).sort((a, b) =>
    (b.length - omittedCount(b)) - (a.length - omittedCount(a)) ||
    b.length - a.length || a[0].item.b - b[0].item.b
  );
}

function lessonPlan(rows: Observed[], groups: Observed[][]) {
  const first = groups[0]?.[0];
  if (!first) return `<p>Les vingt réponses sont justes. Reprendre les deux questions les plus difficiles sans les propositions.
    Demander une justification écrite et la construction d’une variante où une seule donnée change.</p>`;
  const order = groups.slice(0, 3).map(group => {
    const { item } = group[0];
    const others = rows.filter(a => a.item.domain === item.domain && a.item.grade === item.grade);
    const example = others.find(a => a.correct);
    return `<article><h3>${grade(item.grade)} · ${subjects[item.domain]}</h3>
      <p>Réussites dans cette classe et ce domaine · ${successCount(others)}/${others.length}.
      ${group[0].response === null ? "Vérifier ces notions sans chronomètre avant de conclure." : ""}</p>
      <ul>${group.map(a => `<li>${reference(a)} · ${escape(a.item.skill)}${a.response === null ? " (sans réponse)" : ""}</li>`).join("")}</ul>
      ${example ? `<p><b>Point d’appui.</b> Repartir de ${reference(example)}, réussie sur la compétence « ${escape(example.item.skill)} ». Faire expliciter ce qui change dans ${reference(group[0])}.</p>` : ""}
      <p><b>Premier travail.</b> ${activity(item)}</p></article>`;
  }).join("");
  const next = groups[1]?.[0] ?? groups[0][1];
  return `${order}
    <article class="plan"><h3>Prochaine séance · 25 minutes</h3>
    <p><b>5 min.</b> Reposer ${reference(first)} sans les choix ni le chronomètre. Faire expliquer la consigne et le premier geste envisagé.</p>
    <p><b>10 min.</b> Travailler « ${escape(first.item.skill)} » sur un exemple guidé, puis sur deux variantes numériques.</p>
    <p><b>10 min.</b> ${next
      ? `Reprendre ${reference(next)} sur la compétence « ${escape(next.item.skill)} ». Faire verbaliser la méthode avant de montrer la solution.`
      : "Changer le contexte de la première question. Demander à l’élève d’expliquer comment contrôler son résultat."}</p>
    <p><b>À distance.</b> Quelques jours plus tard, reproposer trois questions inédites sur la priorité retenue.
    Viser deux résolutions autonomes justifiées sur trois avant de monter en difficulté.</p></article>`;
}

function correction(row: Observed) {
  const { item, response, correct } = row;
  const tag = correct ? "Réussite" : response === null ? "Sans réponse" : "Erreur";
  const prompt = (response === null ? "Reposer la question sans limite de temps. " : "") + activity(item);
  return `<article class="entry"><p class="meta">${escape(item.id)} · ${escape(subjects[item.domain])} · ${escape(item.format)} · Palier ${item.difficulty}/5</p>
    <h3>${reference(row)} · ${grade(item.grade)} · ${escape(item.skill)}</h3>
    <p>${escape(item.prompt)}</p>
    <p><b class="${correct ? "yes" : "no"}">${tag}</b>${response === null ? "" : ` · Choix de l’élève <b>${escape(response)}</b>`} · Réponse attendue <b>${escape(item.answer)}</b></p>
    <p>${escape(item.explanation)}</p>
    ${correct ? "" : `<p><b>À essayer.</b> ${prompt}</p>`}</article>`;
}

const css = `
  *{box-sizing:border-box}body{margin:0 auto;padding:2rem;max-width:950px;color:#312927;background:#fffdf9;font:16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
  h1,h2,h3,p{margin:0}h1{font:700 2.2rem/1.1 Georgia,serif;color:#73172a;margin:.65rem 0}
  h2{color:#73172a;margin:1.55rem 0 .45rem;font-size:1.35rem}h3{font-size:1.05rem}
  .meta,footer{font-size:.84em;color:#70574f}.meta{font-weight:600;letter-spacing:.025em}
  p+p,h3+p,ul{margin:.4rem 0 0}article{padding:.9rem 0;border-top:1px solid #d5c7b5;break-inside:avoid}
  .banner,.plan{padding:1rem;background:#f6eddb;border-left:4px solid #73172a;margin-top:1rem}
  table{width:100%;margin:.65rem 0;border-collapse:collapse;font-size:.92em}th,td{padding:.5rem;text-align:center;border-bottom:1px solid #decab7}
  th:first-child,td:last-child,th:last-child{text-align:left}thead{color:#fff;background:#73172a}
  .yes{color:#145338}.no{color:#8e212c}footer{margin-top:1.2rem;border-top:2px solid #73172a;padding-top:.6rem}
  @media(max-width:600px){body{padding:1rem}table{font-size:.78rem;table-layout:fixed}td,th{padding:.25rem}th:first-child{width:27%}}
  @page{size:A4;margin:14mm}@media print{body{font-size:10pt;padding:0;background:white;max-width:none}h2,h3{break-after:avoid}
  thead{color:#73172a;background:none}tr,table,.banner{break-inside:avoid}th,td{padding:.25rem}article{padding:.65rem 0}
  .appendix{break-before:page}h1{font-size:22pt}h2{font-size:14pt}h3{font-size:11pt}}`;

export function teacherReport(race: Race, student: { firstName: string; lastName: string }, date: string): string {
  if (race.attempts.length !== LENGTH) throw new Error("Course incomplète");
  const rows = race.attempts.map((a, i) => ({ ...a, number: i + 1 }));
  const { grade: estimate, low, high, hits, count, reason } = result(race);
  const groups = priorities(rows);
  const strongest = rows.filter(a => a.correct).sort((a, b) => b.item.b - a.item.b).slice(0, 3);
  const stamp = new Date(date).toLocaleString("fr-FR", { timeZone: "Europe/Paris", dateStyle: "long", timeStyle: "short" });
  const caveat = count === 0 ? "Aucune réponse enregistrée. Cette course ne permet pas de décrire les connaissances de l’élève."
    : reason === "incomplete" ? "Moins de 15 questions renseignées. Les omissions pèsent sur le score. Refaire une partie avec plus de temps."
    : reason === "chance" ? "Le score ne permet pas de confirmer un résultat supérieur à celui de choix au hasard. Reprendre quelques exercices sans propositions."
    : "Estimation indicative sur une seule course. Faire justifier les réponses pour vérifier les acquis.";
  const gradeRows = [6, 5, 4, 3].map(year => {
    const given = rows.filter(a => a.item.grade === year);
    return given.length ? performance(`${year}e`, given) : "";
  }).join("");
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
    <title>DojoMath · Bilan individuel</title><style>${css}</style></head>
    <body><main><header><p class="meta">DojoMath · Document confidentiel · ${escape(stamp)} (Paris)</p>
    <h1>${escape(student.firstName)} ${escape(student.lastName)}</h1>
    <p>La course du dojo · Bilan individuel de mathématiques</p></header>
    <section class="banner"><h3>Repère ${grade(estimate)} · ${hits}/${LENGTH} bonnes réponses</h3>
    <p>Choix incorrects · ${count - hits} &nbsp; Questions sans réponse · ${LENGTH - count}</p>
    <p>Chaque omission compte comme une erreur dans le calcul du niveau.</p>
    <p>${reason ? "<b>Estimation fragile.</b> " : ""}${caveat}</p>
    ${estimate === 6 ? "<p>La 6<sup>e</sup> est le plancher du test. Des prérequis du primaire peuvent rester à vérifier.</p>" : ""}
    ${!reason && low !== high ? `<p>Fourchette indicative du modèle entre la ${grade(low)} et la ${grade(high)}.</p>` : ""}</section>
    <h2>Points d’appui</h2>
    ${strongest.length ? `<p>Parmi les questions réussies, voici celles de difficulté estimée la plus élevée.</p>
    <ul>${strongest.map(a => `<li>${reference(a)} · ${grade(a.item.grade)} · ${escape(a.item.skill)}</li>`).join("")}</ul>`
    : "<p>Commencer par un exercice guidé, puis laisser l’élève décrire sa démarche. Aucune réussite observée sur cette série.</p>"}
    <h2>Répartition des réponses</h2>
    ${table("Domaine", domains.map(key => performance(subjects[key], rows.filter(a => a.item.domain === key))).join(""))}
    ${table("Classe des questions", gradeRows)}
    <p class="meta">La difficulté change au fil de la course. Les effectifs varient selon le domaine et la classe. Une compétence reste à confirmer sur plusieurs exercices.</p>
    <h2>Priorités de travail</h2>
    ${lessonPlan(rows, groups)}
    <h2 class="appendix">Les vingt questions commentées</h2>
    ${rows.map(correction).join("")}</main>
    <footer>DojoMath · Bilan à usage pédagogique. Les pistes de travail s’appuient sur les choix enregistrés. Seul un échange avec l’élève permet de comprendre son raisonnement.</footer>
    </body></html>`;
}
