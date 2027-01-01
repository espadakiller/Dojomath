import { chapters } from "@/lib/chapters";

// A worksheet can be withdrawn independently of the revision guide.
function availableFiles(grade: string, ids: string[]) {
  const files = chapters[grade]?.flatMap(chapter => chapter.documents) ?? [];
  return ids.filter(id => files.some(file => file.href === `/fiches/${grade}/${id}.pdf`));
}

export const guides = [
  {
    slug: "fractions-6e",
    grade: "6e",
    topic: "Fractions",
    title: "Fractions en 6e, du partage à la droite graduée",
    teaser: "Où placer 5/4 sur une droite graduée ?",
    description: "Comprendre le numérateur et le dénominateur, placer 5/4 et reconnaître des fractions égales. Trois exercices corrigés et des fiches de 6e en PDF.",
    intro: "Un quart, c’est une des quatre parts égales d’une unité. Pour placer cinq quarts, il faut donc dépasser la première unité.",
    question: "Pourquoi 5/4 dépasse-t-il 1 ?",
    explanation: "Le 4 du bas indique le nombre de parts égales dans une unité. Le 5 du haut indique le nombre de parts que l’on prend.",
    steps: [
      "Repère 0 et 1. Partage la distance entre ces deux nombres en quatre intervalles égaux.",
      "Pars de 0 et avance de cinq intervalles. Au quatrième, tu arrives sur 1. Au cinquième, tu es un quart plus loin.",
      "Tu peux aussi écrire 5/4 = 4/4 + 1/4 = 1 + 1/4. Sur la droite, c’est le nombre 1,25.",
    ],
    warning: "Entre 0 et 1, cinq traits délimitent quatre intervalles. Compte les intervalles en partant de 0.",
    exercises: [
      ["Où placer 7/4 sur la même droite ?", "Sept pas d’un quart donnent 4/4 + 3/4. Le point est donc à un quart de 2, juste avant 2. Son abscisse est 1,75."],
      ["Lequel est le plus grand, 2/3 ou 2/5 ?", "Pour une même unité, un tiers est plus grand qu’un cinquième. Prendre deux parts de chaque donne donc 2/3 > 2/5."],
      ["Est-ce que 3/4 et 6/8 sont égaux ?", "Oui. Découpe chaque quart en deux parts égales. Les trois quarts deviennent six huitièmes. On a multiplié le numérateur et le dénominateur par 2."],
    ],
    documents: availableFiles("6e", ["03-du-partage-au-quotient", "03-placer-des-fractions-sur-une-demi-droite", "03-reconnaitre-des-fractions-egales"]),
    parentTip: "Demandez à votre enfant de dessiner deux bandes de même longueur, puis de colorier cinq quarts. Son dessin doit montrer une bande entière et un quart de la seconde.",
  },
  {
    slug: "calcul-fractions",
    grade: "Collège",
    topic: "Calcul",
    title: "Addition et soustraction de fractions",
    teaser: "Comment calculer 1/3 + 1/4 ?",
    description: "Additionner et soustraire des fractions de dénominateurs différents avec un schéma, un exemple détaillé et quatre exercices corrigés gratuits.",
    intro: "Pour additionner ou soustraire des fractions, il faut compter des parts de même taille. Écris les fractions avec un dénominateur commun, puis additionne ou soustrais les numérateurs.",
    question: "Comment additionner un tiers et un quart ?",
    explanation: "Imagine une tablette de douze carrés. Un tiers correspond à quatre carrés et un quart à trois carrés. Ensemble, cela fait sept carrés sur douze.",
    steps: [
      "Choisis un multiple commun à 3 et 4. Le plus petit entier strictement positif qui convient est 12.",
      "Multiplie les deux nombres de la première fraction par 4 et ceux de la seconde par 3. Tu obtiens 1/3 = 4/12 et 1/4 = 3/12.",
      "Additionne les numérateurs. On obtient 4/12 + 3/12 = 7/12. La fraction est irréductible, car 7 et 12 ont pour seul diviseur positif commun 1.",
    ],
    warning: "Additionner aussi les dénominateurs donnerait 2/7. Or 2/7 est inférieur à 1/3. Ajouter une quantité positive devrait augmenter la valeur de départ.",
    exercises: [
      ["2/5 + 1/5", "Les parts sont déjà des cinquièmes. On additionne 2 et 1 et on garde 5 au dénominateur. Le résultat est 3/5."],
      ["3/4 − 1/6", "Les deux fractions s’écrivent en douzièmes. On calcule 9/12 − 2/12 = 7/12."],
      ["5/6 + 1/3", "Un tiers vaut deux sixièmes. On obtient 5/6 + 2/6 = 7/6, soit 1 + 1/6. Une fraction peut dépasser 1."],
      ["3/8 + 1/4 − 1/8", "On remplace 1/4 par 2/8, puis on calcule (3 + 2 − 1)/8 = 4/8. En divisant le haut et le bas par 4, on trouve 1/2."],
    ],
    documents: [],
    parentTip: "Demandez pourquoi on conserve le 12 dans la somme. Une bonne explication évoque la taille des parts, par exemple « on compte toujours des douzièmes ».",
  },
  {
    slug: "theoreme-pythagore-4e",
    grade: "4e",
    topic: "Pythagore",
    title: "Le théorème de Pythagore en 4e",
    teaser: "Pythagore, faut-il ajouter ou soustraire ?",
    description: "Repérer l’hypoténuse, calculer une longueur et rédiger une réponse avec le théorème de Pythagore. Schéma, trois exercices corrigés et PDF gratuits en 4e.",
    intro: "Dans un triangle rectangle, le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés. L’hypoténuse est le côté opposé à l’angle droit.",
    question: "Comment trouver la longueur manquante ?",
    explanation: "Le triangle ABC est rectangle en A. On connaît AB = 6 cm et AC = 8 cm. Le côté BC, en face de A, est l’hypoténuse.",
    steps: [
      "Commence par la propriété. Comme ABC est rectangle en A, le théorème de Pythagore donne BC² = AB² + AC².",
      "Remplace les longueurs connues. BC² = 6² + 8² = 36 + 64 = 100. On vient de trouver le carré de la longueur.",
      "Une longueur est positive, donc BC = √100 = 10 cm. C’est bien le plus long côté du triangle.",
    ],
    warning: "Si tu cherches un côté de l’angle droit, soustrais les carrés. Avec BC = 10 cm et AC = 8 cm, on a AB² = 100 − 64 = 36, donc AB = 6 cm.",
    exercises: [
      ["Un rectangle de 5 cm sur 12 cm. Quelle diagonale ?", "La diagonale forme avec les deux côtés un triangle rectangle. Son carré vaut 5² + 12² = 25 + 144 = 169. La diagonale mesure √169 = 13 cm."],
      ["Une échelle de 5 m est posée à 3 m du mur. À quelle hauteur arrive-t-elle ?", "Le mur et le sol sont perpendiculaires. L’échelle est l’hypoténuse. La hauteur h vérifie h² = 5² − 3² = 16. L’échelle atteint 4 m."],
      ["Les côtés de l’angle droit mesurent 4 cm et 7 cm. Quelle hypoténuse au millimètre près ?", "Son carré vaut 4² + 7² = 65. L’hypoténuse mesure exactement √65 cm, soit environ 8,1 cm au millimètre près."],
    ],
    documents: availableFiles("4e", ["02-theoreme-de-pythagore-et-racines-carrees", "02-calculer-une-longueur-et-resoudre-des-problemes", "02-solutions-detaillees-des-problemes-de-longueurs"]),
    parentTip: "Tournez la feuille d’un quart de tour et demandez à votre enfant de montrer l’hypoténuse. Il doit pouvoir la retrouver en cherchant le côté opposé à l’angle droit.",
  },
] as const;

export type Guide = (typeof guides)[number];

export function revisionSeason(date: Date) {
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(date);
  if (day >= "2026-12-19" && day < "2027-01-04") return "Avant la reprise du 4 janvier";
  if (day >= "2027-01-04" && day < "2027-02-01") return "Reprendre le rythme en janvier";
  if (day >= "2027-02-01" && day < "2027-03-01") return "Les révisions de février";
  return "Révisions au collège";
}
