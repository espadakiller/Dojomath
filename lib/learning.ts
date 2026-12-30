export const catalog = [
  {
    group: "Collège", slug: "6e", label: "6e",
    intro: "Révise les nombres entiers, les fractions, les décimaux, le calcul mental et la géométrie avec les cours et exercices gratuits de 6e.",
  },
  {
    group: "Collège", slug: "5e", label: "5e",
    intro: "Comprendre les proportions, calculer avec des nombres relatifs et reconnaître les propriétés des triangles.",
  },
  {
    group: "Collège", slug: "4e", label: "4e",
    intro: "Révise les nombres relatifs, le théorème de Pythagore, le calcul littéral et les volumes avec les cours et exercices gratuits de 4e.",
  },
  {
    group: "Collège", slug: "3e", label: "3e",
    intro: "Relier une fonction à sa courbe, rédiger une démonstration de géométrie et préparer le brevet.",
  },
  {
    group: "Lycée", slug: "seconde", label: "Seconde",
    intro: "Étudier le signe d’une expression, interpréter les variations d’une fonction et manipuler les coordonnées de vecteurs.",
  },
  {
    group: "Lycée", slug: "premiere", label: "Première",
    intro: "Étudier le second degré, donner du sens à la dérivation et modéliser une évolution à l’aide d’une suite.",
  },
  {
    group: "Lycée", slug: "terminale", label: "Terminale",
    intro: "Choisir une méthode pour les limites, le calcul intégral ou les probabilités et s’entraîner à rédiger pour le bac.",
  },
  {
    group: "Supérieur", slug: "analyse", label: "Analyse",
    intro: "Préciser les hypothèses d’un théorème, étudier la convergence d’une suite ou justifier un passage à la limite.",
  },
  {
    group: "Supérieur", slug: "algebre", label: "Algèbre",
    intro: "Relier systèmes linéaires, matrices et applications linéaires. Travailler la rédaction d’un raisonnement sur les espaces vectoriels.",
  },
  {
    group: "Supérieur", slug: "probabilites", label: "Probabilités",
    intro: "Modéliser une expérience aléatoire, identifier une loi de probabilité et calculer une espérance.",
  },
] as const;

export const courses = catalog.filter(course => course.group === "Collège");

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

export const examSections = [
  ...exams,
  { slug: "methode", label: "Méthode", title: "Méthode pour les épreuves de maths" },
] as const;

export const faces = (["Collège", "Lycée", "Annales", "Supérieur"] as const).map(title => ({
  title,
  links: title === "Annales"
    ? examSections.map(({ label, slug }) => ({ label, href: `/annales/${slug}` }))
    : catalog.filter(course => course.group === title)
      .map(({ label, slug }) => ({ label, href: `/cours/${slug}` })),
}));
