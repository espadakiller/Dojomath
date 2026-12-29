export type LessonFile = {
  kind: "Cours" | "Fiche" | "Activité" | "Exercices" | "Corrigé" | "Quiz";
  title: string;
  href: string;
  pages: number;
};

export type Chapter = {
  title: string;
  method: string;
  lesson: string;
  diagram?: "segment" | "fractions" | "paralleles" | "triangle" | "translation";
  formula: string;
  example: string;
  caution: string;
  documents: LessonFile[];
};

export const chapters: Partial<Record<string, Chapter[]>> = {
  "6e": [
    {
      title: "Les nombres entiers naturels",
      method: "Comparer deux entiers",
      lesson: "Le nombre qui a le plus de chiffres est le plus grand. À longueur égale, compare les chiffres de gauche à droite.",
      formula: "57 306 > 56 930",
      example: "Les deux nombres ont 5 dizaines de milliers. Au rang des milliers, 7 dépasse 6. Tu peux t’arrêter là.",
      caution: "Les trois derniers chiffres peuvent être trompeurs. Ici, 306 est plus petit que 930.",
      documents: [
        { kind: "Cours", title: "Lire, comparer et calculer avec les entiers", href: "/fiches/6e/01-lire-comparer-et-calculer-avec-les-entiers.pdf", pages: 6 },
        { kind: "Exercices", title: "Du tableau de numération aux opérations", href: "/fiches/6e/01-du-tableau-de-numeration-aux-operations.pdf", pages: 1 },
      ],
    },
    {
      title: "Premiers éléments de géométrie",
      method: "Mesurer un segment",
      lesson: "[AB] désigne le segment entre A et B. Sa longueur se note AB. Si C est sur [AB], les deux longueurs AC et CB s’additionnent.",
      diagram: "segment",
      formula: "AB = 3 + 5 = 8 cm",
      example: "On parcourt 3 cm de A à C, puis 5 cm de C à B.",
      caution: "Vérifie que C se trouve bien entre A et B avant d’additionner.",
      documents: [
        { kind: "Cours", title: "Points, droites, segments et longueurs", href: "/fiches/6e/02-points-droites-segments-et-longueurs.pdf", pages: 2 },
        { kind: "Exercices", title: "Tracer et nommer les objets géométriques", href: "/fiches/6e/02-tracer-et-nommer-les-objets-geometriques.pdf", pages: 1 },
        { kind: "Activité", title: "Chasse au trésor avec une règle graduée", href: "/fiches/6e/02-chasse-au-tresor-avec-une-regle-graduee.pdf", pages: 1 },
      ],
    },
    {
      title: "Les fractions",
      method: "Lire une fraction",
      lesson: "Le dénominateur indique en combien de parts égales on partage une unité. Le numérateur indique combien de parts on prend.",
      diagram: "fractions",
      formula: "5/4 = 4/4 + 1/4 = 1 + 1/4",
      example: "Avec cinq quarts, tu remplis une unité entière et tu prends encore un quart de la suivante.",
      caution: "Garde la même unité pour les deux partages. Une fraction peut dépasser 1.",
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
      method: "Démontrer que deux droites sont parallèles",
      lesson: "Dans un plan, deux droites distinctes perpendiculaires à une même droite sont parallèles.",
      diagram: "paralleles",
      formula: "(d) ∥ (f)",
      example: "Les angles droits montrent que (d) et (f) sont toutes les deux perpendiculaires à (g).",
      caution: "Un dessin à main levée peut tromper. Cherche les angles droits codés ou donnés dans l’énoncé.",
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
      method: "Comparer des décimaux",
      lesson: "Commence par les parties entières. Si elles sont égales, compare les dixièmes, puis les centièmes, et ainsi de suite.",
      formula: "4,7 = 4,70 > 4,65",
      example: "Les deux nombres ont 4 unités. Le premier a 7 dixièmes et le second en a 6.",
      caution: "Un chiffre de plus après la virgule ne rend pas un nombre plus grand.",
      documents: [
        { kind: "Cours", title: "Fractions décimales et écriture à virgule", href: "/fiches/6e/05-fractions-decimales-et-ecriture-a-virgule.pdf", pages: 2 },
        { kind: "Exercices", title: "Passer d’une écriture à l’autre", href: "/fiches/6e/05-passer-dune-ecriture-a-lautre.pdf", pages: 1 },
        { kind: "Exercices", title: "Écrire et décomposer les décimaux", href: "/fiches/6e/05-ecrire-et-decomposer-les-decimaux.pdf", pages: 1 },
      ],
    },
    {
      title: "Les stratégies de calcul mental",
      method: "Calculer mentalement",
      lesson: "Dans une somme, tu peux changer l’ordre des termes pour former des nombres entiers et simplifier le calcul.",
      formula: "8,5 + 12,7 + 1,5 = 22,7",
      example: "Regroupe 8,5 et 1,5 pour obtenir 10. Il reste à ajouter 12,7.",
      caution: "En présence d’une multiplication, respecte les priorités. Dans 8 + 2 × 5, calcule 2 × 5 en premier.",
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
      method: "Trouver le signe d’un produit",
      lesson: "Dans un produit sans facteur nul, compte les facteurs négatifs. Un nombre pair donne un produit positif, un nombre impair donne un produit négatif.",
      formula: "(−3) × 4 × (−2) = 24",
      example: "Les deux signes négatifs se compensent. Pour la valeur, calcule 3 × 4 × 2.",
      caution: "Cette règle concerne les produits. Pour une somme, (−3) + (−2) vaut −5.",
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
      method: "Choisir la bonne opération",
      lesson: "Dans un triangle rectangle, le carré de l’hypoténuse est la somme des carrés des deux autres côtés. L’hypoténuse est en face de l’angle droit.",
      diagram: "triangle",
      formula: "BC² = 3² + 4² = 25",
      example: "ABC est rectangle en A. Pour retrouver la longueur BC, prends la racine carrée de 25. On obtient 5 cm.",
      caution: "Pour chercher un côté de l’angle droit, soustrais les carrés. Par exemple, AB² = BC² − AC².",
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
      method: "Lire trois coordonnées",
      lesson: "Dans un pavé droit muni d’un repère, lis dans l’ordre l’abscisse, l’ordonnée et l’altitude. Chaque axe a sa propre graduation.",
      formula: "M(3 ; 2 ; 1)",
      example: "Depuis l’origine, avance de 3 unités selon le premier axe, de 2 selon le deuxième puis monte de 1 selon le troisième.",
      caution: "L’ordre compte. M(3 ; 2 ; 1) et N(2 ; 3 ; 1) ont la même altitude mais occupent deux positions différentes.",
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
      method: "Comparer deux fractions",
      lesson: "Pour comparer deux fractions, écris-les avec le même dénominateur positif. Tu peux alors comparer les numérateurs.",
      formula: "5/7 = 30/42 < 31/42",
      example: "Pour passer de 7 à 42, multiplie par 6. Multiplie aussi 5 par 6 pour conserver la même fraction.",
      caution: "Modifier seulement le dénominateur change la valeur de la fraction.",
      documents: [
        { kind: "Cours", title: "Fractions et nombres rationnels", href: "/fiches/4e/04-fractions-et-nombres-rationnels.pdf", pages: 2 },
        { kind: "Exercices", title: "Reconnaître des écritures égales", href: "/fiches/4e/04-reconnaitre-des-ecritures-egales.pdf", pages: 1 },
        { kind: "Exercices", title: "Comparer et ranger des fractions", href: "/fiches/4e/04-comparer-et-ranger-des-fractions.pdf", pages: 1 },
      ],
    },
    {
      title: "Le calcul littéral · Première partie",
      method: "Remplacer une lettre",
      lesson: "Une lettre représente un nombre. Pour calculer la valeur d’une expression, remplace chaque occurrence de la lettre par ce nombre.",
      formula: "3x + 2 = 3 × (−4) + 2",
      example: "Pour x = −4, le produit vaut −12. En ajoutant 2, on trouve −10.",
      caution: "3x signifie 3 × x. Pense aux parenthèses quand tu remplaces x par un nombre négatif.",
      documents: [
        { kind: "Exercices", title: "Simplifier une écriture et remplacer les lettres", href: "/fiches/4e/05-simplifier-une-ecriture-et-remplacer-les-lettres.pdf", pages: 1 },
        { kind: "Exercices", title: "Produire et comparer des expressions", href: "/fiches/4e/05-produire-et-comparer-des-expressions.pdf", pages: 1 },
        { kind: "Corrigé", title: "Détail du plan de travail sur les expressions", href: "/fiches/4e/05-detail-du-plan-de-travail-sur-les-expressions.pdf", pages: 2 },
        { kind: "Exercices", title: "Réduire des produits et résoudre des défis", href: "/fiches/4e/05-reduire-des-produits-et-resoudre-des-defis.pdf", pages: 1 },
      ],
    },
    {
      title: "Les volumes",
      method: "Calculer le volume d’une pyramide",
      lesson: "Multiplie l’aire de la base par la hauteur de la pyramide, puis divise le résultat par 3.",
      formula: "V = (4 × 4 × 9) ÷ 3 = 48 cm³",
      example: "Une base carrée de côté 4 cm a une aire de 16 cm². Avec 9 cm de hauteur, le volume vaut le tiers de 144 cm³.",
      caution: "La hauteur est perpendiculaire à la base. Ne la confonds pas avec une arête latérale.",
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
      method: "Réduire une expression",
      lesson: "Regroupe les termes qui ont la même partie littérale. Additionne leurs coefficients et conserve la partie littérale.",
      formula: "5x + 4 + 3x = 8x + 4",
      example: "Cinq fois x et trois fois x donnent huit fois x. Le nombre 4 reste à part.",
      caution: "8x + 4 et 12x ne sont pas équivalents. Pour x = 2, on obtient 20 et 24.",
      documents: [
        { kind: "Cours", title: "Expressions équivalentes, sommes et produits", href: "/fiches/4e/07-expressions-equivalentes-sommes-et-produits.pdf", pages: 2 },
        { kind: "Exercices", title: "Réduire des expressions littérales", href: "/fiches/4e/07-reduire-des-expressions-litterales.pdf", pages: 1 },
        { kind: "Quiz", title: "Cinq questions de révision avec réponses", href: "/fiches/4e/07-cinq-questions-de-revision-avec-reponses.pdf", pages: 11 },
        { kind: "Fiche", title: "Grille de réponses du quiz", href: "/fiches/4e/07-grille-de-reponses-du-quiz.pdf", pages: 1 },
      ],
    },
    {
      title: "Les translations",
      method: "Construire une image par translation",
      lesson: "Pour chaque sommet, reproduis le même déplacement, dans la même direction, le même sens et sur la même distance.",
      diagram: "translation",
      formula: "MM′ = AB",
      example: "Pour aller de A à B, avance de 3 carreaux vers la droite puis de 2 vers le haut. Repars de M et répète ce trajet pour placer M′.",
      caution: "La distance seule ne suffit pas. Vérifie aussi la direction et le sens des deux flèches.",
      documents: [
        { kind: "Exercices", title: "Repérer les images par translation", href: "/fiches/4e/08-reperer-les-images-par-translation.pdf", pages: 1 },
        { kind: "Exercices", title: "Construire l’image de points et de figures", href: "/fiches/4e/08-construire-limage-de-points-et-de-figures.pdf", pages: 1 },
        { kind: "Exercices", title: "Compléter des frises par translation", href: "/fiches/4e/08-completer-des-frises-par-translation.pdf", pages: 1 },
      ],
    },
  ],
};
