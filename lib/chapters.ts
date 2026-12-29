export type LessonFile = {
  kind: "Cours" | "Fiche" | "Activité" | "Exercices" | "Corrigé" | "Quiz";
  title: string;
  href: string;
  pages: number;
};

export type Chapter = {
  title: string;
  lesson: string;
  example: string;
  documents: LessonFile[];
};

export const chapters: Partial<Record<string, Chapter[]>> = {
  "6e": [
    {
      title: "Les nombres entiers naturels",
      lesson: "Chaque chiffre a une valeur qui dépend de sa position. Pour comparer deux nombres de même longueur, on lit leurs chiffres de gauche à droite jusqu’à la première différence.",
      example: "Dans 57 306, le 7 vaut 7 000. On a 57 306 > 56 930 car 7 milliers valent plus que 6 milliers.",
      documents: [
        { kind: "Cours", title: "Lire, comparer et calculer avec les entiers", href: "/fiches/6e/01-lire-comparer-et-calculer-avec-les-entiers.pdf", pages: 6 },
        { kind: "Exercices", title: "Du tableau de numération aux opérations", href: "/fiches/6e/01-du-tableau-de-numeration-aux-operations.pdf", pages: 1 },
      ],
    },
    {
      title: "Premiers éléments de géométrie",
      lesson: "Le segment [AB] a deux extrémités. La demi-droite [AB) part de A et passe par B. La droite (AB) se prolonge dans les deux sens.",
      example: "Si C est entre A et B, alors AC + CB = AB. Avec AC = 3 cm et CB = 5 cm, on obtient AB = 8 cm.",
      documents: [
        { kind: "Cours", title: "Points, droites, segments et longueurs", href: "/fiches/6e/02-points-droites-segments-et-longueurs.pdf", pages: 2 },
        { kind: "Exercices", title: "Tracer et nommer les objets géométriques", href: "/fiches/6e/02-tracer-et-nommer-les-objets-geometriques.pdf", pages: 1 },
        { kind: "Activité", title: "Chasse au trésor avec une règle graduée", href: "/fiches/6e/02-chasse-au-tresor-avec-une-regle-graduee.pdf", pages: 1 },
      ],
    },
    {
      title: "Les fractions",
      lesson: "Le dénominateur donne le nombre de parts égales dans une unité. Le numérateur indique combien de ces parts on prend.",
      example: "Pour placer 5/4 sur une droite, partage chaque unité en quatre et avance de cinq graduations depuis zéro. Tu arrives à 1 + 1/4.",
      documents: [
        { kind: "Cours", title: "Du partage au quotient", href: "/fiches/6e/03-du-partage-au-quotient.pdf", pages: 3 },
        { kind: "Activité", title: "Découvrir les fractions", href: "/fiches/6e/03-decouvrir-les-fractions.pdf", pages: 3 },
        { kind: "Exercices", title: "Colorier une fraction de figure", href: "/fiches/6e/03-colorier-une-fraction-de-figure.pdf", pages: 1 },
        { kind: "Exercices", title: "Lire et écrire une fraction", href: "/fiches/6e/03-lire-et-ecrire-une-fraction.pdf", pages: 1 },
        { kind: "Exercices", title: "Reconnaître des fractions égales", href: "/fiches/6e/03-reconnaitre-des-fractions-egales.pdf", pages: 1 },
        { kind: "Exercices", title: "Placer des fractions sur une demi-droite", href: "/fiches/6e/03-placer-des-fractions-sur-une-demi-droite.pdf", pages: 1 },
        { kind: "Activité", title: "Découvrir le quotient pas à pas", href: "/fiches/6e/03-decouvrir-le-quotient-pas-a-pas.pdf", pages: 7 },
        { kind: "Exercices", title: "Compléter des produits avec des fractions", href: "/fiches/6e/03-completer-des-produits-avec-des-fractions.pdf", pages: 1 },
      ],
    },
    {
      title: "La position des droites",
      lesson: "Deux droites perpendiculaires se coupent à angle droit. Deux droites distinctes perpendiculaires à une même droite sont parallèles.",
      example: "Si (d) et (f) sont toutes les deux perpendiculaires à (g), on peut conclure que (d) et (f) sont parallèles sans mesurer leur écart.",
      documents: [
        { kind: "Cours", title: "Droites sécantes, perpendiculaires et parallèles", href: "/fiches/6e/04-droites-secantes-perpendiculaires-et-paralleles.pdf", pages: 3 },
        { kind: "Exercices", title: "Vérifier et tracer des perpendiculaires", href: "/fiches/6e/04-verifier-et-tracer-des-perpendiculaires.pdf", pages: 1 },
        { kind: "Exercices", title: "Distinguer les parallèles des sécantes", href: "/fiches/6e/04-distinguer-les-paralleles-des-secantes.pdf", pages: 1 },
        { kind: "Exercices", title: "Utiliser les propriétés des droites", href: "/fiches/6e/04-utiliser-les-proprietes-des-droites.pdf", pages: 1 },
        { kind: "Exercices", title: "Justifier une réponse à partir d’une figure", href: "/fiches/6e/04-justifier-une-reponse-a-partir-dune-figure.pdf", pages: 1 },
      ],
    },
    {
      title: "Les nombres décimaux",
      lesson: "Après la virgule, le premier chiffre représente les dixièmes, le deuxième les centièmes et le troisième les millièmes.",
      example: "On peut écrire 4,7 sous la forme 4,70. On voit alors que 4,7 > 4,65, car 70 centièmes dépassent 65 centièmes.",
      documents: [
        { kind: "Cours", title: "Fractions décimales et écriture à virgule", href: "/fiches/6e/05-fractions-decimales-et-ecriture-a-virgule.pdf", pages: 2 },
        { kind: "Exercices", title: "Passer d’une écriture à l’autre", href: "/fiches/6e/05-passer-dune-ecriture-a-lautre.pdf", pages: 1 },
        { kind: "Exercices", title: "Écrire et décomposer les décimaux", href: "/fiches/6e/05-ecrire-et-decomposer-les-decimaux.pdf", pages: 1 },
      ],
    },
    {
      title: "Les stratégies de calcul mental",
      lesson: "Pour additionner plusieurs nombres, regroupe ceux qui donnent une dizaine ou un nombre entier. Pour multiplier par 5, tu peux multiplier par 10 puis diviser par 2.",
      example: "8,5 + 12,7 + 1,5 = (8,5 + 1,5) + 12,7 = 10 + 12,7 = 22,7.",
      documents: [
        { kind: "Cours", title: "Calcul mental et priorités opératoires", href: "/fiches/6e/06-calcul-mental-et-priorites-operatoires.pdf", pages: 4 },
        { kind: "Exercices", title: "Multiplier et diviser par 10, 100 ou 1 000", href: "/fiches/6e/06-multiplier-et-diviser-par-10-100-ou-1-000.pdf", pages: 1 },
        { kind: "Exercices", title: "Calculer en ligne par regroupements", href: "/fiches/6e/06-calculer-en-ligne-par-regroupements.pdf", pages: 1 },
        { kind: "Exercices", title: "Respecter les priorités opératoires", href: "/fiches/6e/06-respecter-les-priorites-operatoires.pdf", pages: 1 },
        { kind: "Exercices", title: "Trouver des astuces de calcul", href: "/fiches/6e/06-trouver-des-astuces-de-calcul.pdf", pages: 1 },
        { kind: "Quiz", title: "Cinq questions et leurs réponses", href: "/fiches/6e/06-cinq-questions-et-leurs-reponses.pdf", pages: 11 },
        { kind: "Fiche", title: "Grille de réponses du quiz", href: "/fiches/6e/06-grille-de-reponses-du-quiz.pdf", pages: 1 },
      ],
    },
  ],
  "4e": [
    {
      title: "Les nombres relatifs",
      lesson: "Le produit ou le quotient de deux nombres non nuls de même signe est positif. S’ils sont de signes contraires, il est négatif.",
      example: "Dans (−3) × 4 × (−2), il y a deux facteurs négatifs. Le produit est donc positif et vaut 24.",
      documents: [
        { kind: "Cours", title: "Les quatre opérations sur les relatifs", href: "/fiches/4e/01-les-quatre-operations-sur-les-relatifs.pdf", pages: 2 },
        { kind: "Exercices", title: "Réviser le classement et les opérations", href: "/fiches/4e/01-reviser-le-classement-et-les-operations.pdf", pages: 1 },
        { kind: "Exercices", title: "Multiplier deux nombres relatifs", href: "/fiches/4e/01-multiplier-deux-nombres-relatifs.pdf", pages: 1 },
        { kind: "Exercices", title: "Déterminer le signe d’un produit", href: "/fiches/4e/01-determiner-le-signe-dun-produit.pdf", pages: 1 },
        { kind: "Exercices", title: "Diviser deux nombres relatifs", href: "/fiches/4e/01-diviser-deux-nombres-relatifs.pdf", pages: 1 },
        { kind: "Exercices", title: "Problème d’âge dans la Rome antique", href: "/fiches/4e/01-probleme-dage-dans-la-rome-antique.pdf", pages: 1 },
        { kind: "Exercices", title: "Parcours progressif sur les quatre opérations", href: "/fiches/4e/01-parcours-progressif-sur-les-quatre-operations.pdf", pages: 1 },
        { kind: "Corrigé", title: "Solutions du parcours progressif", href: "/fiches/4e/01-solutions-du-parcours-progressif.pdf", pages: 1 },
      ],
    },
    {
      title: "Le théorème de Pythagore",
      lesson: "Dans un triangle rectangle, le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés. L’hypoténuse est le côté opposé à l’angle droit.",
      example: "Si ABC est rectangle en A, avec AB = 3 cm et AC = 4 cm, alors BC² = 3² + 4² = 25. Donc BC = 5 cm.",
      documents: [
        { kind: "Cours", title: "Théorème de Pythagore et racines carrées", href: "/fiches/4e/02-theoreme-de-pythagore-et-racines-carrees.pdf", pages: 4 },
        { kind: "Activité", title: "Découvrir la relation entre les trois carrés", href: "/fiches/4e/02-decouvrir-la-relation-entre-les-trois-carres.pdf", pages: 1 },
        { kind: "Activité", title: "La démonstration en images", href: "/fiches/4e/02-la-demonstration-en-images.pdf", pages: 19 },
        { kind: "Exercices", title: "Identifier les triangles rectangles", href: "/fiches/4e/02-identifier-les-triangles-rectangles.pdf", pages: 1 },
        { kind: "Exercices", title: "Écrire l’égalité de Pythagore", href: "/fiches/4e/02-ecrire-legalite-de-pythagore.pdf", pages: 1 },
        { kind: "Activité", title: "Passer de l’aire du carré à son côté", href: "/fiches/4e/02-passer-de-laire-du-carre-a-son-cote.pdf", pages: 1 },
        { kind: "Exercices", title: "Arrondir une racine carrée", href: "/fiches/4e/02-arrondir-une-racine-carree.pdf", pages: 1 },
        { kind: "Exercices", title: "Encadrer entre deux carrés parfaits", href: "/fiches/4e/02-encadrer-entre-deux-carres-parfaits.pdf", pages: 1 },
        { kind: "Exercices", title: "Calculer des carrés et des racines", href: "/fiches/4e/02-calculer-des-carres-et-des-racines.pdf", pages: 1 },
        { kind: "Exercices", title: "Calculer une longueur et résoudre des problèmes", href: "/fiches/4e/02-calculer-une-longueur-et-resoudre-des-problemes.pdf", pages: 1 },
        { kind: "Corrigé", title: "Solutions détaillées des problèmes de longueurs", href: "/fiches/4e/02-solutions-detaillees-des-problemes-de-longueurs.pdf", pages: 2 },
        { kind: "Fiche", title: "Réviser les égalités et les racines", href: "/fiches/4e/02-reviser-les-egalites-et-les-racines.pdf", pages: 1 },
      ],
    },
    {
      title: "Le repérage dans un pavé droit",
      lesson: "Pour repérer un point dans l’espace, on lit d’abord son abscisse, puis son ordonnée et enfin son altitude. Chaque coordonnée correspond à un axe du repère.",
      example: "Pour placer M(3 ; 2 ; 1), pars de l’origine et avance de 3 unités selon le premier axe, de 2 selon le deuxième puis de 1 selon le troisième.",
      documents: [
        { kind: "Cours", title: "Se repérer dans l’espace", href: "/fiches/4e/03-se-reperer-dans-lespace.pdf", pages: 2 },
        { kind: "Fiche", title: "La leçon à compléter", href: "/fiches/4e/03-la-lecon-a-completer.pdf", pages: 2 },
        { kind: "Activité", title: "Se repérer dans une pièce", href: "/fiches/4e/03-se-reperer-dans-une-piece.pdf", pages: 1 },
        { kind: "Exercices", title: "Lire les coordonnées des points", href: "/fiches/4e/03-lire-les-coordonnees-des-points.pdf", pages: 1 },
        { kind: "Exercices", title: "Défi sur les coordonnées et les milieux", href: "/fiches/4e/03-defi-sur-les-coordonnees-et-les-milieux.pdf", pages: 1 },
      ],
    },
    {
      title: "Les nombres rationnels",
      lesson: "Un nombre rationnel est le quotient de deux entiers, avec un dénominateur non nul. Pour comparer deux fractions, on peut les écrire avec le même dénominateur positif.",
      example: "5/7 = 30/42. Comme 30 < 31, on obtient 5/7 < 31/42.",
      documents: [
        { kind: "Cours", title: "Fractions et nombres rationnels", href: "/fiches/4e/04-fractions-et-nombres-rationnels.pdf", pages: 2 },
        { kind: "Exercices", title: "Reconnaître des écritures égales", href: "/fiches/4e/04-reconnaitre-des-ecritures-egales.pdf", pages: 1 },
        { kind: "Exercices", title: "Comparer et ranger des fractions", href: "/fiches/4e/04-comparer-et-ranger-des-fractions.pdf", pages: 1 },
      ],
    },
    {
      title: "Le calcul littéral · Première partie",
      lesson: "Une lettre représente un nombre. Le signe × peut être omis entre un nombre et une lettre. Pour évaluer une expression, remplace chaque occurrence de la lettre par la même valeur, entre parenthèses si elle est négative.",
      example: "Un cahier coûte x euros. Trois cahiers et un stylo à 2 € coûtent 3x + 2. Pour x = 4, le prix est 3 × 4 + 2 = 14 €.",
      documents: [
        { kind: "Exercices", title: "Simplifier une écriture et remplacer les lettres", href: "/fiches/4e/05-simplifier-une-ecriture-et-remplacer-les-lettres.pdf", pages: 1 },
        { kind: "Exercices", title: "Produire et comparer des expressions", href: "/fiches/4e/05-produire-et-comparer-des-expressions.pdf", pages: 1 },
        { kind: "Corrigé", title: "Détail du plan de travail sur les expressions", href: "/fiches/4e/05-detail-du-plan-de-travail-sur-les-expressions.pdf", pages: 2 },
        { kind: "Exercices", title: "Réduire des produits et résoudre des défis", href: "/fiches/4e/05-reduire-des-produits-et-resoudre-des-defis.pdf", pages: 1 },
      ],
    },
    {
      title: "Les volumes",
      lesson: "Le volume d’un prisme droit ou d’un cylindre se calcule en multipliant l’aire de la base par la hauteur. Pour une pyramide ou un cône, on divise ce produit par trois.",
      example: "Une pyramide de base carrée de côté 4 cm et de hauteur 9 cm a un volume de (4 × 4 × 9) ÷ 3 = 48 cm³.",
      documents: [
        { kind: "Cours", title: "Aires, conversions et volumes de solides", href: "/fiches/4e/06-aires-conversions-et-volumes-de-solides.pdf", pages: 5 },
        { kind: "Fiche", title: "Les formules usuelles", href: "/fiches/4e/06-les-formules-usuelles.pdf", pages: 1 },
        { kind: "Exercices", title: "Reconnaître et représenter les solides", href: "/fiches/4e/06-reconnaitre-et-representer-les-solides.pdf", pages: 1 },
        { kind: "Exercices", title: "Associer les solides à leurs patrons", href: "/fiches/4e/06-associer-les-solides-a-leurs-patrons.pdf", pages: 1 },
        { kind: "Exercices", title: "Convertir et calculer des volumes", href: "/fiches/4e/06-convertir-et-calculer-des-volumes.pdf", pages: 1 },
      ],
    },
    {
      title: "Le calcul littéral · Deuxième partie",
      lesson: "Deux expressions sont équivalentes si elles donnent le même résultat pour toutes les valeurs possibles des lettres. On peut le prouver en les réduisant. Un seul contre-exemple suffit pour montrer qu’elles ne sont pas équivalentes.",
      example: "5x + 4 + 3x = 8x + 4 pour tout x. En revanche, pour x = 2, 8x + 4 vaut 20 et 12x vaut 24.",
      documents: [
        { kind: "Cours", title: "Expressions équivalentes, sommes et produits", href: "/fiches/4e/07-expressions-equivalentes-sommes-et-produits.pdf", pages: 2 },
        { kind: "Exercices", title: "Réduire des expressions littérales", href: "/fiches/4e/07-reduire-des-expressions-litterales.pdf", pages: 1 },
        { kind: "Quiz", title: "Cinq questions de révision avec réponses", href: "/fiches/4e/07-cinq-questions-de-revision-avec-reponses.pdf", pages: 11 },
        { kind: "Fiche", title: "Grille de réponses du quiz", href: "/fiches/4e/07-grille-de-reponses-du-quiz.pdf", pages: 1 },
      ],
    },
    {
      title: "Les translations",
      lesson: "Une translation fait glisser chaque point d’une figure dans la même direction, dans le même sens et sur la même distance. Pour construire l’image d’un polygone, déplace chaque sommet puis relie les points dans le même ordre.",
      example: "Si le déplacement de A vers B fait trois carreaux vers la droite et deux vers le haut, applique ce déplacement à M pour obtenir son image M′. La longueur MM′ est égale à AB.",
      documents: [
        { kind: "Exercices", title: "Repérer les images par translation", href: "/fiches/4e/08-reperer-les-images-par-translation.pdf", pages: 1 },
        { kind: "Exercices", title: "Construire l’image de points et de figures", href: "/fiches/4e/08-construire-limage-de-points-et-de-figures.pdf", pages: 1 },
        { kind: "Exercices", title: "Compléter des frises par translation", href: "/fiches/4e/08-completer-des-frises-par-translation.pdf", pages: 1 },
      ],
    },
  ],
};
