export const courses = [
  {
    group: "Collège", slug: "6e", label: "6e",
    intro: "Passer d’un dessin à une fraction, comparer des décimaux et choisir la bonne opération dans un problème.",
    question: "Lina a lu les trois quarts d’un livre de 120 pages. Combien de pages lui reste-t-il à lire ?",
    answer: "Un quart du livre représente 120 ÷ 4 = 30 pages. Après en avoir lu trois quarts, il reste un quart, soit 30 pages.",
  },
  {
    group: "Collège", slug: "5e", label: "5e",
    intro: "Comprendre les proportions, calculer avec des nombres relatifs et reconnaître les propriétés des triangles.",
    question: "Une recette pour 4 personnes demande 180 g de farine. Quelle quantité faut-il pour 6 personnes ?",
    answer: "Pour une personne, il faut 180 ÷ 4 = 45 g. On multiplie ensuite par 6 pour obtenir 270 g.",
  },
  {
    group: "Collège", slug: "4e", label: "4e",
    intro: "Mettre un problème en équation, utiliser les puissances et savoir quand appliquer le théorème de Pythagore.",
    question: "Un rectangle mesure 6 cm sur 8 cm. Quelle est la longueur de sa diagonale ?",
    answer: "La diagonale est l’hypoténuse d’un triangle rectangle. Son carré vaut 6² + 8² = 100. Elle mesure donc 10 cm.",
  },
  {
    group: "Collège", slug: "3e", label: "3e",
    intro: "Relier une fonction à sa courbe, rédiger une démonstration de géométrie et préparer le brevet.",
    question: "Un trajet coûte 4 € de prise en charge puis 2 € par kilomètre. Combien de kilomètres peut-on parcourir avec 18 € ?",
    answer: "On cherche x tel que 4 + 2x = 18. Il reste 14 € après la prise en charge. À 2 € par kilomètre, on parcourt 7 km.",
  },
  {
    group: "Lycée", slug: "seconde", label: "Seconde",
    intro: "Étudier le signe d’une expression, interpréter les variations d’une fonction et manipuler les coordonnées de vecteurs.",
    question: "Pour quelles valeurs de x le produit (x − 2)(x + 3) est-il strictement négatif ?",
    answer: "Les facteurs s’annulent en 2 et en −3. Ils sont de signes opposés entre ces deux valeurs. La solution est l’intervalle ]−3 ; 2[.",
  },
  {
    group: "Lycée", slug: "premiere", label: "Première",
    intro: "Étudier le second degré, donner du sens à la dérivation et modéliser une évolution à l’aide d’une suite.",
    question: "Une suite géométrique de premier terme u₀ = 200 augmente de 5 % à chaque étape. Que vaut u₂ ?",
    answer: "Une hausse de 5 % correspond à un facteur 1,05. Deux hausses successives donnent u₂ = 200 × 1,05² = 220,5.",
  },
  {
    group: "Lycée", slug: "terminale", label: "Terminale",
    intro: "Choisir une méthode pour les limites, le calcul intégral ou les probabilités et s’entraîner à rédiger pour le bac.",
    question: "Quelle est l’aire sous la courbe de f(x) = 3x² entre 0 et 2 ?",
    answer: "La fonction est positive sur [0 ; 2]. Son intégrale donne donc l’aire cherchée. Une primitive est F(x) = x³, d’où F(2) − F(0) = 8 unités d’aire.",
  },
  {
    group: "Supérieur", slug: "analyse", label: "Analyse",
    intro: "Préciser les hypothèses d’un théorème, étudier la convergence d’une suite ou justifier un passage à la limite.",
    question: "Quelle est la limite de n ÷ (n + 1) quand n tend vers l’infini ?",
    answer: "Pour n positif non nul, on divise le numérateur et le dénominateur par n. L’expression devient 1 ÷ (1 + 1/n), qui tend vers 1.",
  },
  {
    group: "Supérieur", slug: "algebre", label: "Algèbre",
    intro: "Relier systèmes linéaires, matrices et applications linéaires. Travailler la rédaction d’un raisonnement sur les espaces vectoriels.",
    question: "Quel est le noyau de l’application linéaire de ℝ² dans ℝ définie par f(x, y) = 2x − y ?",
    answer: "On résout 2x − y = 0, soit y = 2x. Chaque vecteur du noyau s’écrit donc x(1, 2). C’est la droite engendrée par (1, 2).",
  },
  {
    group: "Supérieur", slug: "probabilites", label: "Probabilités",
    intro: "Modéliser une expérience aléatoire, identifier une loi de probabilité et calculer une espérance.",
    question: "On lance trois fois une pièce équilibrée, de façon indépendante. Quelle est la probabilité d’obtenir exactement deux fois pile ?",
    answer: "Il y a trois positions possibles pour l’unique face. Chaque suite de trois lancers a une probabilité de 1/8. La probabilité cherchée vaut donc 3/8.",
  },
] as const;

export const exams = [
  {
    slug: "brevet", label: "Brevet",
    title: "Annales de maths du brevet",
    description: "Sujets de mathématiques de la série générale. Commencez par les automatismes, puis reprenez les problèmes en justifiant chaque réponse.",
    papers: [
      { name: "Antilles et Guyane", file: "diplome-national-du-brevet-2026-mathematiques-serie-generale-518657.pdf" },
      { name: "Amérique du Nord", file: "diplome-national-du-brevet-2026-mathematiques-serie-generale-516986.pdf" },
    ],
  },
  {
    slug: "bac", label: "Bac",
    title: "Annales de maths du bac",
    description: "Sujets du bac général en métropole. Choisissez l’épreuve qui correspond à votre classe et à votre spécialité.",
    papers: [
      { name: "Première · Épreuve anticipée avec spécialité maths", file: "baccalaureat-general-2026-mathematiques-epreuve-anticipee-pour-les-candidats-avec-enseignements-de.pdf" },
      { name: "Terminale · Spécialité maths, jour 1", file: "baccalaureat-general-2026-mathematiques-517598.pdf" },
    ],
  },
] as const;

export const faces = (["Collège", "Lycée", "Annales", "Supérieur"] as const).map(title => ({
  title,
  links: title === "Annales"
    ? exams.map(({ label, slug }) => ({ label, href: `/annales/${slug}` }))
    : courses.filter(course => course.group === title)
      .map(({ label, slug }) => ({ label, href: `/cours/${slug}` })),
}));
