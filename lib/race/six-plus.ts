import type { Bonus } from "./types";

// Complément 6e. Même référence que six.ts, BO du 17 avril 2025, annexe 2.
// https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf
// N et A p. 13–16, M p. 19–20, G p. 23–24, D p. 25–26, P p. 27, algorithmes p. 28.
// Questions originales. Les difficultés sont des estimations avant expérimentation.
export const sixPlus: Bonus[] = [
  // Palier 1
  ["N", 1, "Associer moitié et écriture décimale", "Quel nombre vaut la moitié de 1 ?", "0,5", "0,2", "0,05", "Cinq dixièmes et cinq dixièmes font une unité.", "Automatisme"],
  ["N", 1, "Compléter à la centaine", "Combien faut-il ajouter à 68 pour atteindre 100 ?", "32", "42", "22", "Ajoute 2 pour atteindre 70, puis 30 pour atteindre 100.", "Calcul flash"],
  ["N", 1, "Doubler un nombre à deux chiffres", "Quel est le double de 46 ?", "92", "82", "96", "Double 40 et 6 séparément. Tu obtiens 80 + 12.", "Calcul flash"],
  ["A", 1, "Raisonner sur un ordre de passage", "Lion passe avant Zèbre. Zèbre passe avant Panda. Qui passe au milieu de ces trois animaux ?", "Zèbre", "Lion", "Panda", "L’ordre est Lion, Zèbre, Panda. Zèbre est donc deuxième.", "Défi logique"],
  ["A", 1, "Déduire une place après dépassement", "Tu doubles la personne en deuxième position. À quelle place arrives-tu juste après ce dépassement ?", "2e", "1re", "3e", "Tu prends sa place. La personne en tête est toujours devant toi.", "Défi logique"],
  ["G", 1, "Nommer un segment", "Comment note-t-on le segment qui joint A et B ?", "[AB]", "(AB)", "AB", "Les crochets désignent le segment, les parenthèses la droite et AB la longueur.", "Automatisme"],
  ["G", 1, "Dénombrer des sommets communs", "Deux carrés ont un seul sommet en commun et aucun autre point commun. Combien de sommets distincts ?", "7", "8", "6", "Compte 4 sommets par carré et retire celui que tu as compté deux fois.", "Défi logique"],
  ["M", 1, "Reconnaître le quart d’heure", "Combien de minutes dure un quart d’heure ?", "15 min", "25 min", "20 min", "Une heure compte 60 minutes. Un quart d’heure dure 60 ÷ 4 minutes.", "Automatisme"],
  ["M", 1, "Additionner des longueurs et changer d’unité", "Tu relies sans les superposer deux rubans de 35 cm et 65 cm. Quelle longueur obtiens-tu ?", "1 m", "90 cm", "110 cm", "Les longueurs s’ajoutent. Tu trouves 100 cm, soit 1 m.", "Calcul flash"],
  ["D", 1, "Reconnaître un évènement certain", "Un sac contient seulement des billes rouges. Quelle est la probabilité d’en tirer une rouge ?", "1", "0", "1/2", "Toutes les billes sont rouges. Le tirage d’une rouge est certain.", "Automatisme"],
  ["P", 1, "Calculer un nombre d’objets par lots", "Un sachet contient 6 graines. Combien de graines y a-t-il dans 7 sachets identiques ?", "42", "36", "13", "Les 7 sachets forment 7 groupes de 6 graines. Calcule 7 × 6.", "Calcul flash"],
  ["P", 1, "Passer d’un nombre de paires à un nombre de joueurs", "Six gants sont rangés par paires. Chaque boxeur prend une paire. Combien de boxeurs peut-on équiper ?", "3", "6", "12", "Un boxeur a besoin de 2 gants. Avec 6 gants, tu peux former 3 paires.", "Défi logique"],

  // Palier 2
  ["N", 2, "Lire une fraction décimale en millièmes", "Quelle fraction représente 0,009 ?", "9/1 000", "9/100", "9/10", "Le 9 est le troisième chiffre après la virgule. Il vaut neuf millièmes.", "Automatisme"],
  ["N", 2, "Regrouper des compléments à l’unité", "Calcule 4,7 + 1,8 + 0,3 de tête.", "6,8", "6,5", "7,8", "Regroupe 4,7 et 0,3 pour faire 5. Ajoute ensuite 1,8.", "Calcul flash"],
  ["N", 2, "Multiplier par 5 en passant par 10", "Combien font 48 × 5 ?", "240", "480", "200", "Multiplie 48 par 10 et prends la moitié de 480.", "Calcul flash"],
  ["A", 2, "Repérer une régularité périodique", "Une frise répète étoile, cœur, lune, dans cet ordre. Quel est le 8e dessin ?", "Cœur", "Étoile", "Lune", "Après 6 dessins, deux motifs entiers sont finis. Le 8e est le deuxième du motif suivant.", "Défi logique"],
  ["A", 2, "Conserver un total après un échange", "Mia a 9 cartes et Tom en a 5. Combien Mia doit-elle donner à Tom pour qu’ils en aient autant ?", "2", "4", "7", "Ils ont 14 cartes. Pour en avoir 7 chacun, Mia doit en donner 2.", "Défi logique"],
  ["G", 2, "Reconnaître deux droites perpendiculaires", "Que signifie l’écriture (d) ⟂ (f) ?", "Angle droit", "Même droite", "Aucun point", "Deux droites perpendiculaires se coupent en formant quatre angles droits.", "Automatisme"],
  ["G", 2, "Repérer un point fixe d’une symétrie", "Aya place un point sur l’axe d’une symétrie. Où se trouve le symétrique de ce point ?", "Au même endroit", "À sa gauche", "À sa droite", "Un point situé sur l’axe de symétrie est son propre symétrique.", "Défi logique"],
  ["M", 2, "Relier kilomètres et mètres", "Quelle distance vaut 1 km et 40 m ?", "1 040 m", "1 400 m", "140 m", "Le kilomètre vaut 1 000 m. On ajoute les 40 m.", "Automatisme"],
  ["M", 2, "Cumuler de courtes durées", "Combien de temps durent 6 manches de 30 secondes sans pause ?", "3 min", "1 min 20 s", "5 min", "Deux manches durent une minute. Six manches durent trois minutes.", "Calcul flash"],
  ["D", 2, "Associer une probabilité à une pièce équilibrée", "Une pièce équilibrée a une face étoile et une face soleil. Quelle chance d’obtenir le soleil ?", "1/2", "1/4", "1", "Les deux faces ont la même chance de sortir. Une seule porte le soleil.", "Automatisme"],
  ["P", 2, "Utiliser un facteur de réduction entier", "Pour 12 crêpes, il faut 300 mL de lait. Même recette pour 4 crêpes. Combien de lait ?", "100 mL", "150 mL", "75 mL", "On divise le nombre de crêpes et la quantité de lait par 3.", "Calcul flash"],
  ["P", 2, "Composer des groupes de tailles différentes", "Pour garer 4 vélos et 3 tricycles, combien faut-il de supports si chaque roue a son support ?", "17", "14", "21", "Compte 8 roues de vélo et 9 roues de tricycle. Il faut donc 17 supports.", "Défi logique"],

  // Palier 3
  ["N", 3, "Associer fraction, décimal et pourcentage", "Quel pourcentage correspond à 0,75 ?", "75 %", "7,5 %", "0,75 %", "Le nombre 0,75 représente 75 centièmes, donc 75 pour cent.", "Automatisme"],
  ["N", 3, "Multiplier par 25 grâce au quart de 100", "Combien font 36 × 25 ?", "900", "800", "960", "Dans 36, il y a 9 groupes de 4. Chaque groupe donne 4 × 25 = 100.", "Calcul flash"],
  ["N", 3, "Additionner des fractions de même dénominateur", "Calcule 4/9 + 7/9.", "11/9", "11/18", "1/3", "Quatre neuvièmes et sept neuvièmes font onze neuvièmes.", "Calcul flash"],
  ["A", 3, "Exploiter la parité d’une répétition", "Une lampe est éteinte. Chaque pression inverse son état. Comment est-elle après 25 pressions ?", "Allumée", "Éteinte", "Clignotante", "Deux pressions s’annulent. Après 24 pressions, la lampe est éteinte. La dernière l’allume.", "Défi logique"],
  ["A", 3, "Distinguer nombre de bornes et nombre d’intervalles", "Sur un chemin droit, on plante 11 arbres espacés de 3 m. Quelle distance entre le premier et le dernier ?", "30 m", "33 m", "36 m", "Entre 11 arbres en ligne il y a 10 intervalles de 3 m.", "Défi logique"],
  ["G", 3, "Identifier le sommet d’un angle", "Quel est le sommet de l’angle ABC ?", "B", "A", "C", "Dans le nom d’un angle donné par trois lettres, la lettre du milieu désigne son sommet.", "Automatisme"],
  ["G", 3, "Déduire une longueur par deux milieux", "B est le milieu de [AC] et C celui de [BD]. Si AB = 4 cm, quelle est la longueur AD ?", "12 cm", "8 cm", "16 cm", "Les points sont alignés dans l’ordre A, B, C, D. AB, BC et CD mesurent chacun 4 cm.", "Défi logique"],
  ["M", 3, "Identifier l’unité d’aire adaptée", "Quel carré a une aire de 1 dm² ?", "Côté 10 cm", "Côté 100 cm", "Côté 1 cm", "Une aire de 1 dm² est celle d’un carré de côté 1 dm, c’est-à-dire 10 cm.", "Automatisme"],
  ["M", 3, "Retrouver l’heure de départ", "Tu veux arriver à 16 h 10 après 25 minutes de marche. À quelle heure partir ?", "15 h 45", "15 h 55", "16 h 35", "Recule de 10 minutes jusqu’à 16 h, puis encore de 15 minutes.", "Calcul flash"],
  ["D", 3, "Exprimer des chances sous forme décimale", "Une carte sur 5 est gagnante. Si chaque carte a la même chance de sortir, quelle probabilité de gain ?", "0,2", "0,5", "0,05", "Une chance sur cinq vaut 1/5, soit 2/10 ou 0,2.", "Automatisme"],
  ["P", 3, "Calculer un prix pour une masse fractionnaire", "À 8 € le kilo, quel est le prix de 750 g de raisin ?", "6 €", "4 €", "7,50 €", "750 g représentent trois quarts de kilo. Un quart coûte 2 €, donc trois quarts coûtent 6 €.", "Calcul flash"],
  ["P", 3, "Identifier un cas de non-proportionnalité", "À 5 ans, Ana mesure 1 m. Quelle sera sa taille à 10 ans, d’après cette seule donnée ?", "On ne sait pas", "2 m", "1,50 m", "Doubler l’âge ne double pas la taille. La mesure à 5 ans ne suffit pas pour prévoir celle à 10 ans.", "Défi logique"],

  // Palier 4
  ["N", 4, "Associer des écritures mixtes et fractionnaires", "Quel nombre s’écrit 2 + 5/8 ?", "21/8", "7/8", "15/8", "Deux unités valent 16 huitièmes. Ajoute les 5 huitièmes.", "Automatisme"],
  ["N", 4, "Diviser par 4 en prenant deux moitiés", "Combien vaut 15,6 ÷ 4 ?", "3,9", "3,4", "7,8", "La moitié de 15,6 vaut 7,8. Prends encore la moitié pour obtenir 3,9.", "Calcul flash"],
  ["N", 4, "Multiplier par 99 en utilisant 100", "Calcule mentalement 99 × 13.", "1 287", "1 299", "1 313", "Enlève 13 à 100 × 13. Le résultat vaut 1 300 − 13 = 1 287.", "Calcul flash"],
  ["A", 4, "Raisonner sur une différence constante", "J’ai 10 ans et ma sœur en a 6. Quand j’aurai 20 ans, quel âge aura-t-elle ?", "16 ans", "12 ans", "14 ans", "Vous aurez tous les deux 10 ans de plus. L’écart de 4 ans ne change pas.", "Défi logique"],
  ["A", 4, "Répéter un bloc de rotations", "Un robot regarde au nord. Il répète 7 fois « tourne d’un quart de tour à droite ». Où regarde-t-il ?", "Ouest", "Est", "Sud", "Quatre quarts de tour le ramènent au nord. Les trois suivants le mènent à l’est, au sud, puis à l’ouest.", "Défi logique"],
  ["G", 4, "Reconnaître le lieu des points à distance fixée", "Quelle figure réunit tous les points situés exactement à 2 cm de O, et eux seuls ?", "Un cercle", "Un disque", "Un carré", "Le cercle réunit les points à la distance fixée. Le disque inclut aussi ceux de l’intérieur.", "Automatisme"],
  ["G", 4, "Relier pliage et médiatrice", "Sur une feuille, A et B sont distincts. Un pli amène A sur B. Que sait-on de tout point M du pli ?", "MA = MB", "MA = AB", "MB = 2 × MA", "La droite du pli est la médiatrice de [AB]. Tous ses points sont à égale distance de A et de B.", "Défi logique"],
  ["M", 4, "Exprimer les dixièmes d’heure en minutes", "Combien de minutes dure 0,6 h ?", "36 min", "6 min", "60 min", "Un dixième d’heure fait 6 minutes. Six dixièmes en font 36.", "Automatisme"],
  ["M", 4, "Calculer une aire par soustraction", "On retire un carré de 3 cm de côté d’une feuille de 8 cm sur 5 cm. Quelle aire reste-t-il ?", "31 cm²", "37 cm²", "34 cm²", "La feuille a une aire de 40 cm². Le carré en occupe 9. Il reste donc 31 cm².", "Calcul flash"],
  ["D", 4, "Distinguer prévision et certitude", "On lance dix fois une pièce équilibrée. Quelle affirmation est vraie sur le nombre de piles ?", "0 à 10 possibles", "Toujours 5", "Au moins 1", "La probabilité de pile est 1/2 par lancer, mais il est possible d’obtenir zéro pile ou même dix.", "Automatisme"],
  ["P", 4, "Calculer à partir d’une durée fractionnaire", "Un robinet verse 12 L par minute à débit constant. Combien verse-t-il en 1 min 15 s ?", "15 L", "13,8 L", "18 L", "Un quart de minute donne 3 litres. Ajoute ces 3 litres aux 12 litres de la première minute.", "Calcul flash"],
  ["P", 4, "Comparer deux conditionnements par une quantité commune", "À quantité égale, quel lot est le moins cher ? 4 jus à 6 €, 6 jus à 8 € ou 3 jus à 5 € ?", "6 jus à 8 €", "4 jus à 6 €", "3 jus à 5 €", "Pour 12 jus, les trois offres coûtent respectivement 18 €, 16 € et 20 €. La deuxième est la meilleure.", "Défi logique"],

  // Palier 5
  ["N", 5, "Reconnaître un quotient sans écriture décimale finie", "Laquelle de ces fractions ne peut pas s’écrire exactement avec un nombre fini de décimales ?", "1/3", "1/8", "1/4", "Un huitième vaut 0,125 et un quart vaut 0,25. Pour un tiers, les 3 se répètent sans fin.", "Automatisme"],
  ["N", 5, "Multiplier un décimal par un quart", "Que vaut 0,25 × 3,6 ?", "0,9", "9", "0,09", "Multiplier par 0,25 revient à prendre le quart. La moitié de 3,6 vaut 1,8 et sa moitié vaut 0,9.", "Calcul flash"],
  ["N", 5, "Regrouper des fractions complémentaires", "Calcule 7/10 + 3/4 + 3/10.", "1,75", "1,25", "1,3", "Les deux fractions en dixièmes font 1. Ajoute trois quarts, soit 0,75.", "Calcul flash"],
  ["A", 5, "Retrouver une valeur à partir de deux sommes liées", "Poires identiques. Une pomme et deux poires font 350 g. Avec une poire de moins, 225 g. Masse de la pomme ?", "100 g", "125 g", "175 g", "La poire de plus pèse 350 − 225 = 125 g. La pomme pèse donc 225 − 125 = 100 g.", "Défi logique"],
  ["A", 5, "Identifier le premier rang dépassant un seuil", "Un escargot monte de 3 m le jour et descend de 1 m la nuit. Parti du sol, quel jour atteint-il 9 m ?", "4e jour", "5e jour", "3e jour", "Après trois nuits, il est à 6 m. Le quatrième jour, il atteint 9 m avant de redescendre.", "Défi logique"],
  ["G", 5, "Caractériser les angles d’un triangle rectangle isocèle", "Quelles mesures ont les deux angles aigus d’un triangle rectangle isocèle ?", "45° et 45°", "60° et 30°", "60° et 60°", "Les deux angles aigus se partagent également les 90° qui restent après l’angle droit.", "Automatisme"],
  ["G", 5, "Repérer les faces opposées d’un cube", "Sur un dé posé à plat, deux faces opposées totalisent toujours 7. Quelle somme sur les 4 faces verticales ?", "14", "21", "28", "Les quatre faces verticales forment deux paires de faces opposées. Leur somme vaut 7 + 7.", "Défi logique"],
  ["M", 5, "Passer d’une aire en m² à des cm²", "Un quart de mètre carré, c’est combien de cm² ?", "2 500 cm²", "250 cm²", "25 cm²", "Un carré de 1 m de côté occupe 100 × 100 = 10 000 cm². Prends-en le quart.", "Automatisme"],
  ["M", 5, "Déduire le diamètre d’un périmètre", "Un cercle a une longueur de 18π cm. Combien mesure son rayon ?", "9 cm", "18 cm", "36 cm", "Le tour du cercle vaut π fois le diamètre. Le diamètre est donc 18 cm et le rayon en vaut la moitié.", "Calcul flash"],
  ["D", 5, "Comparer des résultats à une probabilité théorique", "On gagne une fois sur 4 en théorie. Sur 40 essais, quel résultat est le plus proche de cette proportion ?", "11 gains", "8 gains", "14 gains", "Un quart de 40 vaut 10. C’est 11 qui s’en approche le plus, à un gain près.", "Automatisme"],
  ["P", 5, "Appliquer un coefficient de proportionnalité décimal", "Un rouleau de 4 m coûte 14 €. Au même prix au mètre, combien coûtent 2,5 m ?", "8,75 €", "7,50 €", "9,50 €", "Deux mètres coûtent 7 € et un demi-mètre coûte 1,75 €. Ajoute ces deux prix.", "Calcul flash"],
  ["P", 5, "Comparer des productions simultanées", "3 machines identiques font ensemble 3 badges en 2 min. Combien en font 9 au même rythme en 4 min ?", "18", "9", "27", "Avec 3 fois plus de machines, on obtient 9 badges en 2 minutes. En doublant la durée, on obtient 18 badges.", "Défi logique"],
];
