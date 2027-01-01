import type { Bonus } from "./types";

// Compléments originaux de 3e, numéros 101 à 160.
// Repères du cycle 4 : https://eduscol.education.fr/document/14068/download
export const troisPlus: Bonus[] = [
  // Palier 1
  ["N",1,"Passer d’une puissance négative à un décimal","Quel nombre décimal vaut 10⁻⁴ ?","0,0001","−0,0001","0,001","C’est l’inverse de 10 000, soit un dix-millième.","Automatisme"],
  ["A",1,"Substituer un nombre négatif","Si x = −4, combien vaut x² + 2 ?","18","−14","14","Le carré de −4 vaut 16. Ajoute 2.","Automatisme"],
  ["G",1,"Repérer l’hypoténuse pour la trigonométrie","ABC est rectangle en B. Quelle longueur est au dénominateur de sin(Â) ?","AC","AB","BC","Le sinus a pour dénominateur l’hypoténuse, opposée à l’angle droit en B.","Automatisme"],
  ["P",1,"Lire l’ordonnée à l’origine","La droite d’équation y = 7x − 6 coupe l’axe vertical à quelle hauteur ?","−6","7","6","Sur l’axe vertical, x vaut 0 et y vaut −6.","Automatisme"],
  ["N",1,"Calculer une somme de racines","Calcule √36 + √64.","14","10","12","Calcule chaque racine séparément. 6 + 8 = 14.","Calcul flash"],
  ["M",1,"Calculer une distance en une demi-heure","Un tram roule à 34 km/h de moyenne. Quelle distance fait-il en 30 min ?","17 km","68 km","10,2 km","En une demi-heure, il parcourt la moitié de 34 km.","Calcul flash"],
  ["M",1,"Calculer une aire après agrandissement","On double le côté d’un carré d’aire 15 cm². Nouvelle aire ?","60 cm²","30 cm²","225 cm²","Les aires sont multipliées par 2², donc par 4.","Calcul flash"],
  ["P",1,"Calculer mentalement un pourcentage","Un sac coûte 48 €. Quel montant économises-tu avec une remise de 12,5 % ?","6 €","4 €","42 €","12,5 % vaut un huitième. La remise vaut 48 ÷ 8.","Calcul flash"],
  ["N",1,"Utiliser la parité d’une somme","Parmi trois entiers consécutifs, le plus petit est impair. Que dire de leur somme ?","Elle est paire","Elle est impaire","Cela dépend","Les deux nombres impairs donnent une somme paire. On ajoute le nombre pair du milieu.","Défi logique"],
  ["G",1,"Identifier une rotation à partir d’une position","Une roue porte les chiffres d’une horloge. Après un demi-tour, quel chiffre est en haut si le 3 y était ?","9","6","12","Un demi-tour sépare deux positions opposées, donc décalées de six graduations.","Défi logique"],
  ["D",1,"Raisonner sur les issues d’une expérience","Deux dés classiques donnent une somme de 11. Quel nombre figure forcément sur un des dés ?","5","4","3","Seuls 5 et 6 peuvent donner 11 avec des faces de 1 à 6.","Défi logique"],
  ["A",1,"Remonter un programme de calcul","Je double un nombre puis je retire le nombre de départ. Le résultat est −8. Quel était ce nombre ?","−8","−4","8","Pour un nombre x, on obtient 2x − x = x.","Défi logique"],

  // Palier 2
  ["N",2,"Reconnaître un inverse","Pour a non nul, que vaut a⁵ × a⁻⁵ ?","1","0","a¹⁰","Le produit vaut a à la puissance 5 − 5, soit a⁰ = 1.","Automatisme"],
  ["A",2,"Développer un produit de deux binômes","Dans (x + 2)(x − 7), quel est le coefficient de x ?","−5","5","−14","Les deux termes en x sont 2x et −7x. Leur somme vaut −5x.","Automatisme"],
  ["G",2,"Calculer un rapport d’homothétie","Une homothétie envoie A sur A′ du même côté de O. OA = 8 et OA′ = 6. Quel est son rapport ?","0,75","−0,75","4/3","Le rapport est positif et vaut OA′/OA = 6/8.","Automatisme"],
  ["D",2,"Passer d’un secteur à une fréquence","Sur un diagramme circulaire, un secteur mesure 72°. Quelle fréquence représente-t-il ?","20 %","25 %","18 %","72° est un cinquième de 360°, soit 20 %.","Automatisme"],
  ["N",2,"Calculer avec des puissances de dix","Combien vaut 0,007 × 10⁵ ?","700","70","7 000","Décale la virgule de cinq rangs vers la droite.","Calcul flash"],
  ["M",2,"Passer des km/h aux m/s","Un véhicule roule à 54 km/h. Combien de mètres fait-il en une seconde ?","15 m","18 m","5,4 m","54 000 mètres en 3 600 secondes donnent 15 mètres par seconde.","Calcul flash"],
  ["P",2,"Calculer une image par une fonction affine","Pour g(x) = 8 − 0,5x, calcule g(−12).","14","2","−2","La moitié de −12 est −6. On obtient 8 − (−6) = 14.","Calcul flash"],
  ["A",2,"Simplifier un produit littéral","Calcule (−3x) × (−2x) pour x = 5.","150","30","−150","Le produit est 6x². Avec x = 5, c’est 6 × 25.","Calcul flash"],
  ["G",2,"Composer deux symétries centrales","Un dessin subit deux demi-tours de même centre. Où se retrouve-t-il ?","À sa place","À l’envers","En miroir","Deux demi-tours de même centre forment un tour entier.","Défi logique"],
  ["M",2,"Découper un cube en cubes semblables","On partage chaque arête d’un cube en trois parties égales et on le quadrille. Combien de petits cubes ?","27","9","18","Il y a trois couches de neuf cubes, soit 3³.","Défi logique"],
  ["N",2,"Utiliser une divisibilité commune","Je suis un entier entre 40 et 60, divisible par 6 et 9. Qui suis-je ?","54","48","45","Les multiples communs sont les multiples de 18. Seul 54 est dans cet intervalle.","Défi logique"],
  ["P",2,"Distinguer coût fixe et variable","Un trajet coûte 3 € au départ puis 2 € par km. De combien le prix monte-t-il de 5 à 8 km ?","6 €","9 €","16 €","Le forfait ne change pas. Les trois kilomètres en plus coûtent 3 × 2 €.","Défi logique"],

  // Palier 3
  ["N",3,"Réduire un produit avec des puissances","Simplifie 2⁶ × 2⁻¹ ÷ 2³.","4","16","256","L’exposant final est 6 − 1 − 3 = 2. On obtient 2².","Automatisme"],
  ["A",3,"Factoriser une expression du second degré","Quelle est la forme factorisée de 4x² − 1 ?","(2x−1)(2x+1)","(4x−1)(4x+1)","(2x−1)²","C’est la différence des carrés de 2x et de 1.","Automatisme"],
  ["G",3,"Utiliser la tangente d’un angle","Un triangle rectangle a deux côtés de l’angle droit égaux. Que vaut la tangente d’un angle aigu ?","1","0,5","√2","Le rapport du côté opposé au côté adjacent vaut 1.","Automatisme"],
  ["M",3,"Appliquer le coefficient de réduction à un volume","On divise les longueurs d’un solide par 2. Son volume initial est de 72 L. Quel est le nouveau ?","9 L","18 L","36 L","Le volume est divisé par 2³, donc par 8.","Automatisme"],
  ["N",3,"Exploiter une différence de carrés","Calcule 51² − 49² sans poser les carrés.","200","4","100","Le produit (51 − 49)(51 + 49) vaut 2 × 100.","Calcul flash"],
  ["P",3,"Retrouver un prix initial","Après une augmentation de 20 %, un abonnement coûte 42 €. Quel était son prix ?","35 €","33,60 €","36 €","Le prix initial multiplié par 1,2 donne 42. On divise 42 par 1,2.","Calcul flash"],
  ["M",3,"Calculer la masse à partir de la masse volumique","Un métal a une masse volumique de 7,5 g/cm³. Quelle est la masse de 40 cm³ ?","300 g","30 g","3 000 g","Multiplie le volume par la masse volumique, soit 40 × 7,5.","Calcul flash"],
  ["D",3,"Retrouver un total à partir de la moyenne","La moyenne de 8 scores est 12,5. Quelle est leur somme ?","100","96","104","La somme vaut 8 fois 12,5, soit 100.","Calcul flash"],
  ["G",3,"Dénombrer par les symétries d’un cube","On peint un cube sur ses six faces et on le découpe en 27 cubes égaux. Combien ont trois faces peintes ?","8","6","12","Seuls les huit cubes situés aux sommets ont trois faces peintes.","Défi logique"],
  ["A",3,"Traduire un partage par une équation","Un stylo et son étui coûtent 11 €. L’étui coûte 9 € de plus que le stylo. Prix du stylo ?","1 €","2 €","5,50 €","Une fois les 9 € en plus retirés, les 2 € restants représentent deux fois le prix du stylo.","Défi logique"],
  ["N",3,"Chercher le chiffre des unités d’une puissance","Quel est le chiffre des unités de 9²⁵ ?","9","1","5","Les unités alternent entre 9 et 1. Pour un exposant impair on retrouve 9.","Défi logique"],
  ["P",3,"Comparer des évolutions inverses","Une page a été agrandie à 200 %. Quelle échelle de photocopie rétablit sa taille initiale ?","50 %","100 %","25 %","Après multiplication par 2 il faut diviser les longueurs par 2.","Défi logique"],

  // Palier 4
  ["N",4,"Simplifier un quotient de puissances de bases liées","Simplifie 8⁴ ÷ 2⁹.","8","2","16","8⁴ = (2³)⁴ = 2¹². Le quotient vaut 2³.","Automatisme"],
  ["A",4,"Résoudre une équation produit avec deux coefficients","Quels sont les zéros de (3x + 1)(2x − 5) ?","−1/3 et 5/2","1/3 et −5/2","−3 et 2/5","On résout séparément 3x + 1 = 0 et 2x − 5 = 0.","Automatisme"],
  ["M",4,"Calculer le volume d’une boule à partir du diamètre","Une boule mesure 10 cm de diamètre. Son volume exact en cm³ vaut…","500π/3","4000π/3","100π","Le rayon vaut 5. On applique 4π × 5³/3.","Automatisme"],
  ["P",4,"Déterminer l’ordonnée à l’origine","Une droite de pente −3 passe par (−2 ; 9). Quelle est son ordonnée à l’origine ?","3","15","−3","Dans 9 = −3 × (−2) + b, on obtient b = 9 − 6.","Automatisme"],
  ["N",4,"Calculer avec des fractions de signes différents","Calcule (3/4 − 1) ÷ (−1/8).","2","−2","1/32","La différence vaut −1/4. Multiplie-la par −8.","Calcul flash"],
  ["G",4,"Calculer une longueur par similitude","Les côtés d’un triangle sont 6, 8 et 10 cm. Un triangle semblable a pour petit côté 9 cm. Grand côté ?","15 cm","13 cm","12 cm","Le rapport vaut 9/6, soit 1,5. Multiplie 10 par ce rapport.","Calcul flash"],
  ["M",4,"Relier le rapport des aires au rapport des longueurs","Une affiche est agrandie à 150 % en longueur et en largeur. Par combien son aire est-elle multipliée ?","2,25","1,5","3","Chaque dimension est multipliée par 1,5. L’aire est multipliée par 1,5².","Calcul flash"],
  ["P",4,"Composer des pourcentages","Une quantité diminue de 50 % puis augmente de 60 %. Quelle est sa variation totale ?","−20 %","+10 %","−30 %","Le coefficient global vaut 0,5 × 1,6 = 0,8. Il reste 80 % du départ.","Calcul flash"],
  ["N",4,"Exploiter les diviseurs d’un entier","Un entier positif a exactement trois diviseurs positifs. Lequel est possible ?","49","27","21","49 a pour seuls diviseurs 1, 7 et 49. Les deux autres entiers en ont quatre.","Défi logique"],
  ["A",4,"Analyser une boucle et une condition","Si n est pair, divise-le par 2, sinon ajoute 1. Départ 15. Après quatre étapes, que vaut n ?","2","1","4","Les quatre valeurs successives sont 16, 8, 4 et 2.","Défi logique"],
  ["G",4,"Exploiter une invariance par rotation","Un motif non vide de points hors du centre est invariant par rotation de 120°. Quel effectif est possible ?","15","14","16","Les points se regroupent par trois. Parmi les choix, seul 15 est un multiple de 3.","Défi logique"],
  ["D",4,"Compter des couples équiprobables","Deux dés ordinaires équilibrés sont lancés indépendamment. Quelle est la probabilité d’un produit impair ?","1/4","1/2","3/4","Il faut deux nombres impairs. On compte 3 × 3 couples favorables parmi 36.","Défi logique"],

  // Palier 5
  ["A",5,"Factoriser puis résoudre une équation","Quelles valeurs de x vérifient (x − 2)² = 3(x − 2) ?","2 et 5","5 seulement","−2 et 5","On ramène tout à gauche pour obtenir (x − 2)(x − 5) = 0.","Automatisme"],
  ["P",5,"Déterminer une image par interpolation affine","La fonction affine f vérifie f(−1) = 11 et f(3) = 3. Que vaut f(0) ?","9","7","13","La pente vaut (3 − 11)/4 = −2. De −1 à 0, l’image baisse de 2.","Automatisme"],
  ["G",5,"Combiner Pythagore et trigonométrie","Dans un triangle rectangle, sin α = 3/5 pour un angle aigu. Que vaut tan α ?","3/4","4/5","4/3","Pour une hypoténuse de 5, le côté opposé vaut 3 et l’adjacent vaut 4 par Pythagore.","Automatisme"],
  ["M",5,"Retrouver une longueur par le volume","Une boule a un volume de 288π cm³. Quel est son diamètre ?","12 cm","6 cm","18 cm","Le cube du rayon vaut 288 × 3/4 = 216. Le rayon vaut 6 cm, donc le diamètre 12 cm.","Automatisme"],
  ["N",5,"Reconnaître un produit de nombres conjugués","Combien vaut 997 × 1 003 ?","999 991","999 994","1 000 009","On calcule (1 000 − 3)(1 000 + 3) = 1 000 000 − 9.","Calcul flash"],
  ["N",5,"Multiplier des écritures scientifiques","Que vaut (2,5 × 10⁻⁷) × (8 × 10³) ?","2 × 10⁻³","2 × 10⁻⁴","2 × 10⁻⁵","Le produit donne 20 × 10⁻⁴, que l’on réécrit 2 × 10⁻³.","Calcul flash"],
  ["M",5,"Convertir un débit en changeant les deux unités","Combien de litres par seconde représentent 7,2 m³ par heure ?","2 L/s","20 L/s","0,2 L/s","Il s’agit de 7 200 L en 3 600 s. On obtient 2 L/s.","Calcul flash"],
  ["P",5,"Calculer un taux réciproque","Après une baisse de 20 %, quelle hausse permet de revenir à la valeur de départ ?","25 %","20 %","40 %","Pour passer de 80 à 100, il faut ajouter 20 sur 80, soit 25 %.","Calcul flash"],
  ["G",5,"Dénombrer les cubes sur les arêtes","Un cube peint à l’extérieur est découpé en 64 cubes égaux. Combien ont exactement deux faces peintes ?","24","32","16","Sur chacune des douze arêtes, deux cubes hors des sommets ont deux faces peintes.","Défi logique"],
  ["N",5,"Exploiter le cycle des unités d’une puissance","Quel est le chiffre des unités de 2²⁰²⁶ ?","4","6","8","Les unités suivent le cycle 2, 4, 8, 6. Le reste de 2 026 dans la division par 4 est 2.","Défi logique"],
  ["A",5,"Résoudre un problème de dénombrement par une équation","Dix vélos et tricycles ont en tout 24 roues. Combien y a-t-il de vélos ?","6","4","8","Dix vélos auraient 20 roues. Les quatre roues en plus correspondent à quatre tricycles.","Défi logique"],
  ["D",5,"Calculer une probabilité par complément","On lance trois pièces équilibrées indépendamment. Probabilité de voir à la fois pile et face ?","3/4","1/2","7/8","Sur les huit suites possibles, seules PPP et FFF ne conviennent pas. Il reste six suites.","Défi logique"],
];
