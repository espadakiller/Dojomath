import type { Row } from "./types";

// 5e, année 2026-2027. BO n° 10 du 5 mars 2026, arrêté du 18 février 2026, art. 3.
// https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A
// https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf
// Exercices originaux. Les degrés 1 à 5 indiquent la complexité estimée dans la classe.
export const cinq: Row[] = [
  // N — Annexe 2, p. 7–8. Opérations, nombres relatifs et rationnels, puissances.
  ["N", 1, "Identifier l’opposé d’un nombre", "Quel est l’opposé de −8,5 ?", "8,5", "−8,5", "0,85", "Deux nombres opposés ont pour somme zéro. On a −8,5 + 8,5 = 0."],
  ["N", 1, "Calculer un carré", "Combien vaut 11² ?", "121", "22", "111", "Élever 11 au carré, c’est multiplier 11 par lui-même. 11 × 11 = 121."],
  ["N", 1, "Identifier les facteurs d’un produit", "Dans le produit 8 × (7 + 5), quel est le facteur associé à 8 ?", "12", "7", "5", "La parenthèse forme un seul facteur. Elle vaut 7 + 5 = 12."],
  ["N", 1, "Reconnaître deux fractions égales", "Quelle fraction vaut 7/8 ?", "21/24", "14/24", "17/24", "En multipliant le numérateur et le dénominateur par 3, on obtient 21/24."],
  ["N", 1, "Déterminer un reste", "Léo distribue le maximum de cartes parmi 67, à parts égales entre 9 joueurs. Combien en reste-t-il ?", "4", "7", "5", "Chaque joueur reçoit 7 cartes. Après avoir distribué 9 × 7 = 63 cartes, il en reste 4."],

  ["N", 2, "Comparer deux décimaux négatifs", "Quel nombre est le plus grand ?", "−2,04", "−2,4", "−2,14", "Parmi ces trois nombres négatifs, −2,04 est le plus proche de zéro."],
  ["N", 2, "Appliquer les priorités opératoires", "Que vaut 45 − 6 × 5 ?", "15", "195", "39", "Le produit est prioritaire. 6 × 5 = 30, puis 45 − 30 = 15."],
  ["N", 2, "Tester la divisibilité par 9", "Lequel de ces nombres est divisible par 9 ?", "4 725", "4 722", "4 720", "La somme des chiffres de 4 725 vaut 18, un multiple de 9."],
  ["N", 2, "Comprendre la valeur absolue", "Sur la droite graduée, à quelle distance de zéro se trouve −6,3 ?", "6,3", "−6,3", "3,6", "La distance entre zéro et −6,3 est sa valeur absolue, soit 6,3."],
  ["N", 2, "Reconnaître une écriture cubique", "Quelle puissance est égale à 64 ?", "4³", "6²", "8³", "4³ signifie 4 × 4 × 4, soit 16 × 4 = 64."],

  ["N", 3, "Diviser par un décimal", "Combien de rubans de 0,6 m peut-on couper dans 4,2 m ?", "7", "0,7", "70", "En décimètres, on dispose de 42 dm et chaque ruban mesure 6 dm. 42 ÷ 6 = 7."],
  ["N", 3, "Utiliser la distributivité simple", "Quel calcul donne le même résultat que 29 × 17 ?", "30 × 17 − 17", "30 × 17 − 1", "30 × 17 − 29", "Passer de 30 groupes de 17 à 29 groupes retire un groupe entier de 17."],
  ["N", 3, "Soustraire un nombre négatif", "Que vaut −7 − (−12) ?", "5", "−19", "−5", "Soustraire −12 revient à ajouter 12. On obtient −7 + 12 = 5."],
  ["N", 3, "Additionner des fractions de dénominateurs multiples", "Que vaut 5/6 + 1/3 ?", "7/6", "6/9", "6/6", "Un tiers vaut deux sixièmes. 5/6 + 2/6 = 7/6."],
  ["N", 3, "Comparer des fractions à dénominateurs différents", "Quelle fraction est la plus grande ?", "5/8", "3/5", "1/2", "Sur 40, les trois fractions valent 25/40, 24/40 et 20/40. Le maximum est 25/40."],

  ["N", 4, "Calculer un écart de températures", "Le matin, il fait −4,7 °C. À midi, il fait 2,8 °C. Quelle est la hausse ?", "7,5 °C", "1,9 °C", "6,5 °C", "Pour atteindre zéro, il faut gagner 4,7 °C. Puis on gagne encore 2,8 °C."],
  ["N", 4, "Soustraire des fractions de dénominateurs quelconques", "Que vaut 5/6 − 1/4 ?", "7/12", "4/12", "9/12", "5/6 vaut 10/12 et 1/4 vaut 3/12. On enlève 3 douzièmes à 10 douzièmes."],
  ["N", 4, "Enchaîner carrés, cubes et produits", "Que vaut 3² + 2 × 2³ ?", "25", "34", "21", "On calcule d’abord 3² = 9 et 2³ = 8. Il reste 9 + 2 × 8 = 25."],
  ["N", 4, "Déterminer un chiffre par divisibilité", "Quel chiffre remplace □ pour que 3□54 soit divisible par 9 ?", "6", "3", "9", "Les chiffres connus totalisent 12. Avec 6, la somme atteint 18, multiple de 9."],
  ["N", 4, "Écrire une expression avec parenthèses", "On ajoute 3,5 à 8 puis on divise le tout par 2. Quel calcul convient ?", "(8 + 3,5) ÷ 2", "8 + 3,5 ÷ 2", "8 ÷ 2 + 3,5", "La somme entière est à partager en deux. Les parenthèses imposent l’addition en premier."],

  ["N", 5, "Trouver le premier multiple commun positif", "Deux feux flashent ensemble, l’un toutes les 12 s, l’autre toutes les 18 s. Prochain flash commun dans…", "36 s", "30 s", "6 s", "Les premiers multiples positifs de 12 sont 12, 24, 36. Le premier aussi multiple de 18 est 36."],
  ["N", 5, "Enchaîner des sommes et différences de relatifs", "Que vaut −3,5 − (−1,2) + 2,8 − 0,5 ?", "0", "−2,4", "1", "Les termes positifs 1,2 et 2,8 totalisent 4. Les termes négatifs totalisent −4."],
  ["N", 5, "Calculer un complément à l’unité avec des fractions", "Lina lit 1/3 d’un livre lundi et 2/5 du livre mardi. Quelle fraction lui reste-t-il à lire ?", "4/15", "11/15", "3/8", "Elle a lu 5/15 + 6/15 = 11/15 du livre. Il reste 15/15 − 11/15 = 4/15."],
  ["N", 5, "Résoudre un problème de quotient décimal", "Avec 8 L, on remplit autant de gourdes de 0,75 L que possible. Combien reste-t-il ?", "0,5 L", "0,25 L", "0,75 L", "Dix gourdes contiennent 7,5 L. Il reste 0,5 L, trop peu pour remplir la onzième."],
  ["N", 5, "Calculer une expression à plusieurs priorités", "Que vaut (5² − 3²) ÷ 0,4 + 2 ?", "42", "12", "6,6", "5² − 3² = 25 − 9 = 16. Ensuite 16 ÷ 0,4 = 40, puis 40 + 2 = 42."],

  // A — Annexe 2, p. 8–9, 19 et 20. Calcul littéral, dépendance entre grandeurs, algorithmes.
  ["A", 1, "Exprimer le successeur d’un entier", "Quelle formule donne l’entier qui suit n, pour tout entier n ?", "n + 1", "n − 1", "2n", "Pour passer à l’entier suivant, on ajoute 1."],
  ["A", 1, "Reconnaître la structure d’une expression littérale", "Quelle expression est un produit de deux facteurs ?", "5(x + 2)", "5x + 2", "x + 10", "Dans 5(x + 2), la dernière opération est la multiplication de 5 par la somme x + 2."],
  ["A", 1, "Distinguer entrée et sortie d’un programme", "Un programme lit 9 puis affiche le double du nombre lu. Quelle est la donnée d’entrée ?", "9", "18", "2", "L’entrée est le nombre fourni au départ. La sortie affichée est 18."],

  ["A", 2, "Substituer dans une expression affine", "Si x = 4, combien vaut 3x + 5 ?", "17", "12", "27", "Remplace x par 4. Le produit 3 × 4 vaut 12 et 12 + 5 = 17."],
  ["A", 2, "Résoudre une équation additive", "Quel nombre vérifie x + 7 = 3 ?", "−4", "4", "10", "En retirant 7 des deux côtés, on obtient x = 3 − 7 = −4."],
  ["A", 2, "Prévoir la sortie d’une suite d’instructions", "Le robot lit 6, ajoute 2 au nombre lu puis triple le résultat. Que montre son écran ?", "24", "20", "12", "Le robot calcule d’abord 6 + 2 = 8, puis 3 × 8 = 24."],

  ["A", 3, "Réduire une somme de termes en x", "Réduis 8x + 3 − 5x.", "3x + 3", "6x", "13x + 3", "8x − 5x = 3x. Le terme constant 3 reste à part."],
  ["A", 3, "Résoudre une équation multiplicative", "Quelle est la valeur de x si 4x = 7 ?", "7/4", "4/7", "3", "Divise les deux membres par 4. La solution est le quotient 7/4."],
  ["A", 3, "Construire une formule de coût", "Une sortie coûte 8 € pour le groupe, plus 3 € par élève. Quel prix en euros pour n élèves ?", "8 + 3n", "11n", "8n + 3", "Le groupe paie 8 € une seule fois. À cela s’ajoutent n fois 3 €."],

  ["A", 4, "Développer une différence", "Développe 4(2x − 3).", "8x − 12", "8x − 3", "6x − 12", "Le facteur 4 multiplie chacun des deux termes. 4 × 2x = 8x et 4 × 3 = 12."],
  ["A", 4, "Tester une égalité par substitution", "Pour quelle valeur proposée a-t-on x² + 1 = 2x ?", "1", "2", "0", "Avec 1, les deux expressions valent 2. Avec 2, elles valent 5 et 4. Avec 0, elles valent 1 et 0."],
  ["A", 4, "Simuler une boucle de déplacements", "Un robot répète 4 fois « avance de 5 pas, recule de 2 ». À quelle distance est-il du départ ?", "12 pas", "18 pas", "28 pas", "À chaque tour le robot gagne 5 − 2 = 3 pas. Au bout de quatre tours, il a avancé de 12 pas."],

  ["A", 5, "Généraliser une suite de motifs", "On aligne n carrés en allumettes, avec un côté commun entre voisins. Combien d’allumettes faut-il ?", "3n + 1", "4n", "3n + 4", "Le premier carré prend 4 allumettes et chaque nouveau carré en ajoute 3. Ainsi 4 + 3(n − 1) = 3n + 1."],
  ["A", 5, "Réfuter une affirmation par un contre-exemple", "Quelle valeur de x réfute l’affirmation « pour tout nombre positif x, on a x² ≥ x » ?", "0,5", "1", "2", "0,5 × 0,5 = 0,25. Ce carré est inférieur à 0,5. Un seul contre-exemple suffit."],
  ["A", 5, "Factoriser pour justifier une divisibilité", "Pour n entier, quelle forme de 6n + 9 montre directement que cette somme est un multiple de 3 ?", "3(2n + 3)", "3(2n + 9)", "3(6n + 3)", "Le facteur 3 est commun à 6n et à 9. L’expression entre parenthèses vaut 2n + 3, un entier."],

  // G — Annexe 2, p. 12–13. Repérage, espace, demi-tour, angles, triangles et quadrilatères.
  ["G", 1, "Lire une ordonnée", "Quelle est l’ordonnée de A(−4 ; 7) ?", "7", "−4", "4", "L’ordonnée est la deuxième coordonnée. Ici, elle vaut 7."],
  ["G", 1, "Reconnaître le demi-tour", "Quelle est la mesure de l’angle d’un demi-tour ?", "180°", "90°", "360°", "Un tour mesure 360°. La moitié d’un tour mesure 180°."],
  ["G", 1, "Dénombrer les faces latérales d’un prisme", "Un prisme droit a deux bases triangulaires. Combien a-t-il de faces latérales ?", "3", "5", "6", "Il y a un rectangle pour chacun des trois côtés de la base."],
  ["G", 1, "Identifier des angles supplémentaires", "Quel angle complète 65° pour former un angle plat ?", "115°", "25°", "125°", "Un angle plat mesure 180°. La partie manquante vaut 180° − 65° = 115°."],

  ["G", 2, "Se déplacer sur un axe gradué", "Sur un axe orienté vers la droite, pars de −3 et avance de 7 unités vers la droite. Où arrives-tu ?", "4", "−10", "10", "Depuis −3, il faut 3 unités pour arriver à zéro. Il reste 4 unités à parcourir."],
  ["G", 2, "Identifier le patron d’un cylindre", "Un patron de cylindre droit comporte deux disques identiques. Quelle pièce forme sa surface latérale ?", "Un rectangle", "Un triangle", "Un disque", "Déroule l’étiquette d’une boîte cylindrique. Elle forme un rectangle de même hauteur que la boîte."],
  ["G", 2, "Utiliser les angles opposés par le sommet", "Deux droites se coupent. Un angle vaut 38°. Combien mesure l’angle opposé par le sommet ?", "38°", "142°", "76°", "Deux angles opposés par le sommet ont la même mesure."],
  ["G", 2, "Utiliser la somme des angles du triangle", "Deux angles d’un triangle mesurent 48° et 72°. Combien mesure le troisième ?", "60°", "120°", "90°", "La somme des trois angles vaut 180°. On retire 48° + 72° = 120°."],

  ["G", 3, "Utiliser le centre d’une symétrie centrale", "A et B sont symétriques par rapport à O. Si AO = 6 cm, combien vaut AB ?", "12 cm", "3 cm", "6 cm", "O est le milieu de [AB]. On additionne donc deux longueurs de 6 cm."],
  ["G", 3, "Reconnaître une médiane", "Dans le triangle ABC, I est le milieu de [BC]. Quel nom donne-t-on toujours à (AI) ?", "Médiane", "Médiatrice", "Hauteur", "La médiane issue de A passe par le milieu du côté opposé."],
  ["G", 3, "Reconnaître un parallélogramme par ses diagonales", "Les diagonales d’un quadrilatère se coupent en leur milieu. Quelle nature est garantie ?", "Parallélogramme", "Rectangle", "Losange", "Des diagonales de même milieu caractérisent le parallélogramme. Rien ne garantit que ces diagonales sont égales."],
  ["G", 3, "Utiliser des angles alternes-internes", "Une sécante coupe deux parallèles. Un angle intérieur vaut 67°. Combien mesure son alterne-interne ?", "67°", "113°", "23°", "Les angles alternes-internes découpés sur deux parallèles ont la même mesure."],

  ["G", 4, "Calculer les angles à la base d’un triangle isocèle", "ABC est isocèle en A. Son angle en A vaut 46°. Quelle est la mesure de l’angle en B ?", "67°", "134°", "46°", "Les angles en B et C sont égaux. Ils se partagent les 134° restants, soit 67° chacun."],
  ["G", 4, "Reconnaître une hauteur extérieure", "H est sur (BC), hors de [BC], et (AH) ⟂ (BC). Quelle est la hauteur issue de A dans ABC ?", "(AH)", "(BC)", "(AB)", "La hauteur passe par A et est perpendiculaire à la droite du côté opposé, même si son pied est hors du segment."],
  ["G", 4, "Déterminer les coordonnées après un demi-tour", "Dans un repère, quel point est le symétrique de M(−3 ; 5) par rapport à l’origine ?", "(3 ; −5)", "(3 ; 5)", "(−3 ; −5)", "Après le demi-tour autour de l’origine, chacune des deux coordonnées devient son opposé."],
  ["G", 4, "Identifier un rectangle par ses diagonales", "Les diagonales d’un parallélogramme sont de même longueur. Quelle nature est certaine ?", "Rectangle", "Losange", "Carré", "Dans un parallélogramme, l’égalité des longueurs des diagonales suffit à prouver que c’est un rectangle."],

  ["G", 5, "Trouver le rayon du cercle circonscrit à un triangle rectangle", "ABC est rectangle en A et BC = 14 cm. Quel est le rayon du cercle passant par A, B et C ?", "7 cm", "14 cm", "28 cm", "L’hypoténuse [BC] est un diamètre du cercle circonscrit. Son rayon est la moitié de 14 cm."],
  ["G", 5, "Exploiter la symétrie centrale d’un parallélogramme", "ABCD est un parallélogramme de centre O. Quel est le symétrique du segment [AB] par rapport à O ?", "[CD]", "[AD]", "[BC]", "Le demi-tour de centre O envoie A sur C et B sur D. Le segment image est donc [CD]."],
  ["G", 5, "Combiner angle extérieur et triangle isocèle", "Dans un triangle isocèle, un angle à la base a pour supplément 118°. Quel est l’angle au sommet principal ?", "56°", "62°", "124°", "Chaque angle à la base vaut 180° − 118° = 62°. Il reste 180° − 2 × 62° = 56°."],
  ["G", 5, "Tester la constructibilité d’un triangle", "Deux côtés mesurent 5 cm et 9 cm. Quelle longueur permet de former un triangle non aplati ?", "13 cm", "14 cm", "3 cm", "Le troisième côté doit dépasser 9 − 5 = 4 cm et rester inférieur à 9 + 5 = 14 cm."],

  // M — Annexe 2, p. 12–13. Mesures associées aux solides, aux triangles et aux parallélogrammes.
  ["M", 1, "Relier capacité et volume", "Quel volume correspond à 1 L ?", "1 dm³", "1 cm³", "1 m³", "Un cube dont chaque arête mesure 1 dm occupe 1 dm³, soit 1 L."],
  ["M", 1, "Calculer le volume d’un cube", "Les arêtes d’un cube mesurent 5 cm. Quel est son volume ?", "125 cm³", "25 cm³", "15 cm³", "Le volume du cube vaut 5 × 5 × 5 = 125 cm³."],
  ["M", 1, "Calculer l’aire d’un triangle", "Quelle est l’aire d’un triangle de base 8 cm et de hauteur associée 5 cm ?", "20 cm²", "40 cm²", "13 cm²", "Multiplie la base par la hauteur associée, puis divise par 2. On obtient 8 × 5 ÷ 2 = 20."],

  ["M", 2, "Calculer l’aire d’un parallélogramme", "Un parallélogramme a une base de 9 cm et une hauteur associée de 4 cm. Quelle est son aire ?", "36 cm²", "18 cm²", "26 cm²", "La base multipliée par la hauteur associée donne 9 × 4 = 36 cm²."],
  ["M", 2, "Exprimer l’aire exacte d’un disque", "Un disque a un rayon de 5 cm. Quelle est son aire exacte ?", "25π cm²", "10π cm²", "5π cm²", "Multiplie π par le carré du rayon. Le carré de 5 vaut 25."],
  ["M", 2, "Convertir une aire", "Combien de cm² y a-t-il dans 2,5 dm² ?", "250 cm²", "25 cm²", "2 500 cm²", "1 dm vaut 10 cm, donc 1 dm² vaut 100 cm². On multiplie 2,5 par 100."],

  ["M", 3, "Exploiter le partage d’aire par une médiane", "Une médiane partage un triangle de 54 cm² en deux triangles. Quelle aire a chacun ?", "27 cm²", "18 cm²", "36 cm²", "Les deux triangles ont des bases égales et la même hauteur. Chacun a la moitié de l’aire totale."],
  ["M", 3, "Calculer le volume d’un prisme droit", "Un prisme droit mesure 7 cm de haut. Chaque base a une aire de 12 cm². Quel est le volume ?", "84 cm³", "42 cm³", "168 cm³", "On multiplie l’aire d’une seule base par la hauteur. 12 × 7 = 84."],
  ["M", 3, "Convertir des mètres cubes en litres", "Une cuve pleine contient 0,35 m³ d’eau. Combien de litres contient-elle ?", "350 L", "35 L", "3 500 L", "Un mètre cube vaut 1 000 litres. On calcule 0,35 × 1 000 = 350."],

  ["M", 4, "Calculer le volume exact d’un cylindre", "Un cylindre a un rayon de 3 cm et une hauteur de 5 cm. Quel est son volume exact ?", "45π cm³", "15π cm³", "30π cm³", "L’aire de la base est π × 3² = 9π cm². Multiplie-la par 5 pour obtenir 45π cm³."],
  ["M", 4, "Retrouver une hauteur à partir d’une aire", "Un triangle de base 12 cm a une aire de 42 cm². Quelle hauteur correspond à cette base ?", "7 cm", "3,5 cm", "14 cm", "Le double de l’aire vaut 12 fois la hauteur. On calcule 84 ÷ 12 = 7 cm."],
  ["M", 4, "Soustraire les aires de deux figures", "On découpe un disque de rayon 2 cm dans un carré de côté 6 cm. Quelle aire reste-t-il en cm² ?", "36 − 4π", "36 − 2π", "36 − 16π", "Le carré a une aire de 36 cm². Le disque occupe π × 2² = 4π cm². On soustrait ces aires."],

  ["M", 5, "Trouver l’aire de base d’un prisme puis son volume", "La base d’un prisme droit haut de 8 cm est un triangle de base 6 cm et de hauteur 5 cm. Quel est son volume ?", "120 cm³", "240 cm³", "90 cm³", "La base triangulaire a une aire de 6 × 5 ÷ 2 = 15 cm². Le volume vaut 15 × 8 = 120 cm³."],
  ["M", 5, "Convertir un volume calculé en capacité", "Un bac rectangulaire mesure à l’intérieur 40 cm × 25 cm × 30 cm. Combien de litres peut-il contenir ?", "30 L", "3 L", "300 L", "Le volume intérieur est 30 000 cm³. Comme 1 000 cm³ valent 1 L, le bac contient 30 L."],
  ["M", 5, "Calculer une aire après conversion de longueur", "Un fanion forme un demi-disque de diamètre 0,8 m. Quelle est son aire exacte en cm² ?", "800π", "1 600π", "3 200π", "Le diamètre mesure 80 cm et le rayon 40 cm. La moitié de π × 40² vaut 800π cm²."],

  // D — Annexe 2, p. 16–17. Statistiques et probabilités à une étape.
  ["D", 1, "Lire un effectif dans une série", "Léa saute 3 m, 4 m, 3 m, 5 m, 3 m et 4 m. Combien de sauts mesurent 3 m ?", "3", "2", "6", "La valeur 3 apparaît en première, troisième et cinquième positions."],
  ["D", 1, "Reconnaître un évènement impossible", "On tire un jeton parmi 2, 4, 6, 8 et 10. Quel évènement est impossible ?", "Nombre impair", "Multiple de 3", "Nombre premier", "Tous les nombres sont pairs. Le 6 est multiple de 3 et le 2 est premier."],
  ["D", 1, "Passer d’une chance sur quatre à un pourcentage", "Une case sur quatre est gagnante. Quel pourcentage de chances a-t-on de gagner en tirant une case au hasard ?", "25 %", "4 %", "40 %", "Un quart de 100 vaut 25. On gagne donc avec une probabilité de 25 %."],

  ["D", 2, "Calculer une moyenne simple", "Une équipe marque 8, 12 puis 7 points. Quelle est sa moyenne par match ?", "9", "10", "27", "La somme des scores vaut 27. Sur trois matchs, la moyenne vaut 27 ÷ 3 = 9."],
  ["D", 2, "Calculer une fréquence en fraction", "Sur 15 essais, Sam touche la cible 6 fois. Quelle est la fréquence de réussite ?", "2/5", "2/3", "3/5", "La fréquence est 6/15. En divisant 6 et 15 par 3, tu obtiens 2/5."],
  ["D", 2, "Dénombrer les issues favorables", "Sur un dé équilibré numéroté de 1 à 6, quelle est la probabilité d’obtenir au moins 5 ?", "1/3", "1/6", "5/6", "Les faces 5 et 6 conviennent. Cela fait 2 issues favorables sur 6, soit 1/3."],

  ["D", 3, "Interpréter un secteur circulaire", "Sur un diagramme circulaire, 90° représentent le judo. Sur 32 inscrits, combien font du judo ?", "8", "16", "4", "Un angle de 90° occupe le quart du disque. Le quart de 32 vaut 8."],
  ["D", 3, "Calculer une probabilité de tirage", "Un sac contient 3 jetons verts, 5 bleus et 2 jaunes. Quelle est la probabilité de tirer un vert au hasard ?", "30 %", "3 %", "37,5 %", "Il y a 10 jetons et 3 sont verts. La probabilité est 3/10, soit 30 %."],
  ["D", 3, "Comparer fréquence observée et probabilité", "Une pièce équilibrée donne 8 piles en 10 lancers. Quelle est la fréquence observée de pile ?", "0,8", "0,5", "0,2", "On a observé 8 piles sur 10 lancers, soit 0,8. La probabilité théorique de pile reste 0,5."],

  ["D", 4, "Retrouver une valeur à partir de la moyenne", "La moyenne de quatre notes est 13. Trois notes sont 12, 16 et 10. Quelle est la dernière ?", "14", "13", "15", "Les quatre notes totalisent 4 × 13 = 52. Il manque 52 − (12 + 16 + 10) = 14."],
  ["D", 4, "Construire un secteur de diagramme circulaire", "Sur 30 coureurs, 12 ont choisi le lion. Quel angle leur réserver sur un diagramme circulaire ?", "144°", "120°", "40°", "Un coureur représente 360° ÷ 30 = 12°. Douze coureurs représentent donc 144°."],
  ["D", 4, "Comparer les chances de deux tirages", "Dans quel sac la proportion de billes rouges est-elle la plus forte ?", "4 sur 7", "5 sur 10", "3 sur 8", "4/7 dépasse la moitié, 5/10 vaut la moitié et 3/8 est inférieur à la moitié."],

  ["D", 5, "Calculer une moyenne après ajout d’une donnée", "Trois courses durent en moyenne 18 s. Une quatrième dure 14 s. Quelle est la nouvelle moyenne ?", "17 s", "16 s", "17,5 s", "Les quatre durées totalisent 3 × 18 + 14 = 68 secondes. On divise cette somme par 4."],
  ["D", 5, "Reconstituer un effectif à partir d’une fréquence", "La barre « vélo » représente 35 % des élèves, soit 14 élèves. Combien y a-t-il d’élèves en tout ?", "40", "49", "35", "Divise 14 par 7. Ainsi 5 % correspondent à 2 élèves et 100 % à 20 fois 2 élèves."],
  ["D", 5, "Modéliser une probabilité après modification du contenu", "On ajoute 2 billes bleues à 3 bleues et 7 rouges. Quelle est la probabilité de tirer une bleue au hasard ?", "5/12", "5/10", "3/12", "Après l’ajout, il y a 5 billes bleues et 12 billes au total. On a donc 5 chances sur 12."],

  // P — Annexe 2, p. 18–19. Proportions, prix, pourcentages, échelles et représentations.
  ["P", 1, "Appliquer la linéarité multiplicative", "Pour 4 bols de soupe, il faut 300 g de carottes. Combien en faut-il pour 12 bols identiques ?", "900 g", "600 g", "1 200 g", "Le nombre de bols est multiplié par 3. On multiplie aussi la masse de carottes par 3."],
  ["P", 1, "Calculer 10 % d’une quantité", "Sur 260 places, 10 % sont libres. Combien de places sont libres ?", "26", "2,6", "234", "10 % représentent un dixième. Il suffit de diviser 260 par 10."],

  ["P", 2, "Déterminer un prix unitaire", "Cinq bracelets identiques coûtent 17,50 €. Combien coûte un bracelet au même tarif ?", "3,50 €", "3,05 €", "2,50 €", "Pour obtenir le prix d’un bracelet, partage 17,50 € en cinq parts égales."],
  ["P", 2, "Calculer un tarif non proportionnel", "On paie 4 € d’entrée puis 2 € par tour. Combien coûtent 3 tours, entrée comprise ?", "10 €", "18 €", "6 €", "Les 4 € d’entrée s’ajoutent une seule fois aux 6 € des tours. Le prix n’est pas proportionnel au nombre de tours."],

  ["P", 3, "Vérifier la constance d’un coefficient", "Un tableau donne 2 → 7 et 4 → 14. Quelle paire peut le compléter en gardant la proportionnalité ?", "6 → 21", "6 → 16", "6 → 28", "Comme 6 = 2 + 4, la valeur associée vaut 7 + 14 = 21."],
  ["P", 3, "Exprimer une proportion en pourcentage", "Dans un dojo de 40 élèves, 14 portent une ceinture verte. Quel pourcentage cela représente-t-il ?", "35 %", "14 %", "28 %", "14/40 = 7/20 = 35/100. Les ceintures vertes représentent donc 35 % des élèves."],

  ["P", 4, "Utiliser une échelle et changer d’unité", "Sur un plan à l’échelle 1/500, deux portes sont distantes de 7 cm. Quelle distance réelle les sépare ?", "35 m", "3,5 m", "350 m", "7 × 500 = 3 500 cm. En divisant par 100, on obtient 35 m."],
  ["P", 4, "Calculer une distance à vitesse constante", "À vitesse constante, une cycliste parcourt 12 km en 45 min. Quelle distance parcourt-elle en 1 h ?", "16 km", "15 km", "18 km", "En 15 minutes, elle parcourt 12 ÷ 3 = 4 km. En quatre quarts d’heure, elle parcourt 16 km."],

  ["P", 5, "Reconnaître graphiquement la proportionnalité", "La droite passant par O(0 ; 0) et A(4 ; 10) passe aussi par lequel de ces points ?", "(6 ; 15)", "(6 ; 12)", "(6 ; 14)", "Sur cette droite passant par l’origine, on multiplie l’abscisse par 10/4 = 2,5. Pour 6, on obtient 15."],
  ["P", 5, "Calculer un prix après réduction", "Une veste à 80 € bénéficie d’une remise de 15 %. Combien paie-t-on ?", "68 €", "65 €", "12 €", "10 % de 80 € valent 8 €, et 5 % valent 4 €. La remise est donc de 12 €. Il reste 68 € à payer."],
];
