import type { Bonus } from "./types";

// En complément de cinq.ts, mêmes objectifs de 5e (BO du 5 mars 2026, annexe 2).
// Repères : calcul et algèbre p. 7–9, géométrie et mesures p. 12–13,
// données et hasard p. 16–17, proportionnalité p. 18–19, algorithmique p. 20.
export const cinqPlus: Bonus[] = [
  // Palier 1
  ["N", 1, "Lire une fraction comme un quotient", "Que vaut 9/2 en écriture décimale ?", "4,5", "4,1", "0,45", "Dans 9, il y a quatre fois 2 et il reste 1. Le demi restant vaut 0,5.", "Automatisme"],
  ["A", 1, "Interpréter une multiplication implicite", "Que signifie 7a dans une formule ?", "7 × a", "7 + a", "7 ÷ a", "Entre un nombre et une lettre, on peut omettre le signe de multiplication.", "Automatisme"],
  ["G", 1, "Repérer un point sur l’axe des abscisses", "Quel point appartient à l’axe horizontal des abscisses ?", "(−6 ; 0)", "(0 ; −6)", "(6 ; 1)", "Tous les points de cet axe ont une ordonnée nulle.", "Automatisme"],
  ["P", 1, "Relier une fraction à un pourcentage usuel", "Quelle part d’une bouteille représente 75 % de son contenu ?", "Trois quarts", "Deux tiers", "Un quart", "75/100 se simplifie en 3/4 en divisant par 25.", "Automatisme"],

  ["N", 1, "Additionner deux décimaux par compensation", "Que vaut 9,8 + 5,7 ?", "15,5", "15,7", "14,5", "Prends 0,2 à 5,7 et ajoute-le à 9,8. Tu obtiens 10 + 5,5.", "Calcul flash"],
  ["M", 1, "Convertir une capacité en volume", "Une dosette contient 35 mL. Quel volume occupe ce liquide ?", "35 cm³", "350 cm³", "3,5 cm³", "Un millilitre occupe exactement un centimètre cube.", "Calcul flash"],
  ["P", 1, "Trouver un montant correspondant à 1 %", "Une association reçoit 1 % de chaque vente. Que reçoit-elle sur 350 € ?", "3,50 €", "35 €", "0,35 €", "Pour calculer 1 %, divise le montant par 100.", "Calcul flash"],
  ["D", 1, "Exploiter la symétrie autour de la moyenne", "Quelle est la moyenne des trois scores 98, 100 et 102 ?", "100", "99", "101", "Les 2 points manquant au premier score sont exactement compensés par le dernier.", "Calcul flash"],

  ["N", 1, "Mobiliser les nombres relatifs dans une situation de gain", "Je dois 6 jetons à Zoé. Je lui en donne 8. De combien suis-je maintenant en avance ?", "2 jetons", "14 jetons", "6 jetons", "Les 6 premiers jetons règlent la dette. Les 2 autres sont versés en avance.", "Défi logique"],
  ["A", 1, "Analyser une suite d’instructions de rotation", "Un robot fait 1 quart de tour à droite puis 3 à gauche. Où regarde-t-il par rapport au début ?", "Derrière lui", "À sa droite", "Devant lui", "Un virage à gauche annule le virage à droite. Les deux autres font un demi-tour.", "Défi logique"],
  ["G", 1, "Exploiter la symétrie centrale d’une flèche", "Une flèche pointe vers le nord-est. Sur ta feuille, sa copie par un demi-tour pointe vers…", "Le sud-ouest", "Le nord-ouest", "Le sud-est", "Le demi-tour inverse les deux directions. Le nord devient le sud et l’est devient l’ouest.", "Défi logique"],
  ["M", 1, "Comparer les aires des deux moitiés d’un rectangle", "Je coupe un rectangle de 18 cm² le long d’une diagonale. Combien mesurent les aires des deux morceaux ?", "9 cm² chacune", "6 et 12 cm²", "8 et 10 cm²", "La diagonale donne deux triangles superposables. Ils ont donc chacun une aire de 9 cm².", "Défi logique"],

  // Palier 2
  ["N", 2, "Encadrer une fraction par deux entiers consécutifs", "Entre quels entiers consécutifs se trouve 23/5 ?", "4 et 5", "3 et 4", "5 et 6", "On a 20 < 23 < 25. En divisant tout par 5, on trouve 4 < 23/5 < 5.", "Automatisme"],
  ["G", 2, "Identifier des angles correspondants", "Deux parallèles sont coupées par une sécante. Que peut-on affirmer pour deux angles correspondants ?", "Même mesure", "Toujours aigus", "Toujours droits", "Dans cette configuration, un angle et son correspondant sont égaux, quelle que soit la sécante.", "Automatisme"],
  ["M", 2, "Associer un volume au produit de trois dimensions", "Un pavé droit a pour dimensions a, b et c. Quelle formule donne son volume ?", "abc", "a + b + c", "2(ab + ac + bc)", "La base a pour aire ab. En multipliant cette aire par la hauteur c, on obtient abc.", "Automatisme"],
  ["D", 2, "Choisir un graphique adapté à une évolution", "Pour suivre la température heure par heure, quel graphique met le mieux en évidence son évolution ?", "Une courbe", "Un disque", "Un anneau", "La courbe permet de suivre les hausses et les baisses dans l’ordre des heures.", "Automatisme"],

  ["N", 2, "Diviser par un demi", "Que vaut 13 ÷ 0,5 ?", "26", "6,5", "2,6", "Chaque unité contient deux moitiés. Dans 13 unités, il y a donc 26 moitiés.", "Calcul flash"],
  ["A", 2, "Évaluer une expression avec deux variables", "Si a = 5 et b = 8, que vaut 2b − a ?", "11", "2", "6", "Double d’abord 8, puis retire 5. On obtient 16 − 5 = 11.", "Calcul flash"],
  ["P", 2, "Appliquer un pourcentage par division", "Combien font 20 % de 65 ?", "13", "3,25", "12", "20 % correspondent à un cinquième. 65 divisé par 5 vaut 13.", "Calcul flash"],
  ["M", 2, "Trouver la hauteur d’un pavé droit", "Un pavé droit a un volume de 72 cm³ et sa base mesure 9 cm². Quelle est sa hauteur ?", "8 cm", "4 cm", "63 cm", "L’aire de base multipliée par la hauteur doit donner 72. Il faut donc 72 ÷ 9 = 8.", "Calcul flash"],

  ["N", 2, "Utiliser les multiples pour reconnaître un partage exact", "En rangeant 47 billes par sachets de 6, combien manque-t-il de billes pour remplir le dernier sachet ?", "1", "5", "7", "Le multiple de 6 juste au-dessus de 47 est 48. Il manque donc une bille.", "Défi logique"],
  ["A", 2, "Distinguer rang et nombre d’intervalles", "Une chenille est sur la case 1. Elle avance de 2 cases par saut. Combien de sauts pour atteindre la case 15 ?", "7", "8", "14", "Entre les cases 1 et 15, elle avance de 14 cases. Elle fait donc 14 ÷ 2 = 7 sauts.", "Défi logique"],
  ["G", 2, "Compter les cubes cachés par une vue de dessus", "J’empile 9 cubes en 4 piles verticales côte à côte. Combien sont invisibles vus juste du dessus ?", "5", "4", "6", "On voit seulement le cube du haut de chaque pile, soit 4 cubes. Il en reste 9 − 4 = 5 cachés.", "Défi logique"],
  ["P", 2, "Raisonner sur une composition à parts constantes", "Pour 1 verre de jus, je verse 2 verres d’eau. Combien de verres de jus dans 15 verres de mélange ?", "5", "7,5", "10", "Chaque groupe de 3 verres contient 1 verre de jus. Il y a cinq groupes dans 15 verres.", "Défi logique"],

  // Palier 3
  ["N", 3, "Simplifier une écriture comportant plusieurs signes", "Quelle expression revient à calculer (+6) + (−8) − (+5) ?", "6 − 8 − 5", "6 + 8 − 5", "6 − 8 + 5", "Ajouter −8 revient à retirer 8. Soustraire +5 revient à retirer 5.", "Automatisme"],
  ["A", 3, "Traduire une phrase par une expression", "Quelle formule exprime le carré du triple de n ?", "(3n)²", "3n²", "3 + n²", "Le triple est 3n. Pour élever le tout au carré, on place 3n entre parenthèses.", "Automatisme"],
  ["G", 3, "Reconnaître le centre de symétrie du rectangle", "Quel est le centre de symétrie du rectangle ABCD ?", "Milieu de [AC]", "Milieu de [AD]", "Milieu de [BC]", "Les diagonales se coupent en leur milieu commun. C’est autour de ce point que le rectangle fait un demi-tour sur lui-même.", "Automatisme"],
  ["P", 3, "Retrouver un coefficient de proportionnalité décimal", "Dans un tableau de proportionnalité, 8 donne 6. Par quel nombre multiplie-t-on la première ligne ?", "0,75", "1,25", "0,6", "Le coefficient qui transforme 8 en 6 est le quotient 6/8, soit 3/4.", "Automatisme"],

  ["N", 3, "Compensation dans un produit", "Que vaut 25 × 1,6 ?", "40", "4", "400", "Multiplie 25 par 4 et divise 1,6 par 4. Le produit reste le même et vaut 100 × 0,4.", "Calcul flash"],
  ["M", 3, "Trouver l’aire d’un disque à partir du diamètre", "Quel nombre multiplie π dans l’aire en cm² d’un disque de diamètre 18 cm ?", "81", "324", "36", "Le rayon mesure 9 cm. Le nombre qui multiplie π est son carré, 81.", "Calcul flash"],
  ["D", 3, "Calculer une fréquence en décimal", "Sur 25 essais, 17 réussissent. Quelle est la fréquence des échecs en écriture décimale ?", "0,32", "0,68", "0,08", "Il y a 8 échecs. On a 8/25 = 32/100 = 0,32.", "Calcul flash"],
  ["P", 3, "Appliquer le prix au kilo à une fraction d’unité", "À 16 € le kilo, combien coûte une portion de 125 g ?", "2 €", "4 €", "1,25 €", "Huit portions de 125 g pèsent un kilo. Chacune coûte donc 16 ÷ 8 = 2 €.", "Calcul flash"],

  ["N", 3, "Exploiter la symétrie d’une somme de relatifs", "On additionne tous les entiers de −12 à 13 inclus. Quelle somme obtient-on ?", "13", "1", "25", "De −12 à 12, chaque nombre s’annule avec son opposé. Seul 13 reste.", "Défi logique"],
  ["A", 3, "Déterminer une entrée avec les opérations inverses", "Un code à deux chiffres donne 7 si on en retranche 3 puis qu’on divise par 4. Quel est le code ?", "31", "25", "40", "À l’envers, on multiplie 7 par 4 puis on ajoute 3. Le code est 31.", "Défi logique"],
  ["G", 3, "Utiliser un demi-tour sur une grille", "Une grille rectangulaire a 5 lignes et 7 colonnes. Après un demi-tour, où va la case ligne 2, colonne 3 ?", "Ligne 4, col. 5", "Ligne 4, col. 3", "Ligne 3, col. 5", "La deuxième ligne du haut devient la deuxième du bas. La troisième colonne de gauche devient la troisième de droite.", "Défi logique"],
  ["M", 3, "Calculer le périmètre d’un assemblage", "Un carré de côté 6 cm perd un coin carré de côté 2 cm. Quel est le périmètre de la forme en L obtenue ?", "24 cm", "20 cm", "28 cm", "On retire deux bords de 2 cm et on les remplace par deux autres de 2 cm. Le contour garde la même longueur.", "Défi logique"],

  // Palier 4
  ["N", 4, "Repérer un dénominateur commun minimal", "Pour additionner 7/12 et 5/18, quel est le plus petit dénominateur commun ?", "36", "30", "216", "36 est à la fois 3 × 12 et 2 × 18. Aucun multiple positif de 18 plus petit ne convient.", "Automatisme"],
  ["G", 4, "Caractériser un losange par ses diagonales", "Un parallélogramme a des diagonales perpendiculaires de longueurs différentes. Quelle est sa nature ?", "Losange", "Rectangle", "Carré", "Les diagonales perpendiculaires imposent un losange. Leurs longueurs différentes excluent le carré.", "Automatisme"],
  ["M", 4, "Convertir des unités d’aire de part et d’autre du mètre carré", "Quelle écriture donne 0,032 m² en cm² ?", "320 cm²", "32 cm²", "3,2 cm²", "Un mètre carré contient 100 × 100 = 10 000 cm². On multiplie donc 0,032 par 10 000.", "Automatisme"],
  ["D", 4, "Identifier des issues équiprobables après regroupement", "On tire au hasard une des six lettres du mot BANANE. Quelles lettres ont la même chance de sortir ?", "A et N", "B et A", "N et E", "A et N apparaissent chacun deux fois sur les six positions. B et E n’apparaissent qu’une fois chacun.", "Automatisme"],

  ["N", 4, "Factoriser mentalement une somme de produits", "Que vaut 37 × 18 + 63 × 18 ?", "1 800", "180", "1 008", "Le facteur 18 est commun. Réunis 37 et 63 groupes de 18 pour en faire 100.", "Calcul flash"],
  ["A", 4, "Substituer une valeur décimale dans un carré", "Pour x = 1,5, que vaut 4x² ?", "9", "36", "6", "Le carré de 1,5 vaut 2,25. Multiplie ensuite 2,25 par 4.", "Calcul flash"],
  ["M", 4, "Trouver la hauteur d’un cylindre grâce au volume", "Un cylindre de rayon 4 cm a un volume de 96π cm³. Quelle est sa hauteur ?", "6 cm", "24 cm", "12 cm", "Chaque centimètre de hauteur correspond à 16π cm³. Il en faut 96 ÷ 16 = 6.", "Calcul flash"],
  ["P", 4, "Décomposer un pourcentage en parts connues", "Combien font 35 % de 60 ?", "21", "18", "25", "30 % de 60 valent 18 et 5 % valent 3. Additionne ces deux résultats.", "Calcul flash"],

  ["N", 4, "Raisonner sur les chiffres des dizaines et des unités", "Mes deux chiffres ont pour somme 11. En les inversant, je diminue de 27. Qui suis-je ?", "74", "65", "47", "74 devient 47. On perd 3 dizaines et on gagne 3 unités, ce qui donne une baisse de 27.", "Défi logique"],
  ["A", 4, "Repérer l’effet d’une répétition sur un motif", "Un robot répète « rouge, vert, bleu, vert ». Quelle couleur a la 43e perle qu’il pose ?", "Bleu", "Rouge", "Vert", "Dix motifs utilisent 40 perles. La 43e est la troisième du motif suivant, donc bleue.", "Défi logique"],
  ["G", 4, "Dénombrer les sommets après une découpe", "Je coupe un petit coin d’un carré d’un seul trait droit. Combien de sommets a le grand morceau ?", "5", "3", "4", "Un sommet disparaît et la coupe crée deux nouveaux sommets. Le grand morceau en compte 4 − 1 + 2 = 5.", "Défi logique"],
  ["P", 4, "Reconstituer la quantité totale à partir de deux proportions", "Un jeu offre 10 % de cartes rares et 20 % de cartes dorées. Il y a 6 dorées de plus que de rares. Total ?", "60 cartes", "30 cartes", "20 cartes", "L’écart de 10 % du total correspond à 6 cartes. Le total est donc dix fois plus grand.", "Défi logique"],

  // Palier 5
  ["N", 5, "Reconnaître deux puissances égales", "Quelle différence est nulle ?", "8² − 4³", "6² − 3³", "9² − 5³", "8 × 8 et 4 × 4 × 4 valent tous deux 64. Leur différence vaut zéro.", "Automatisme"],
  ["A", 5, "Réduire après distributivité et regrouper les constantes", "Réduis 2(3x + 4) + x − 5.", "7x + 3", "7x − 1", "6x + 4", "Développe en 6x + 8 puis ajoute x − 5. Les termes en x donnent 7x et il reste 3.", "Automatisme"],
  ["G", 5, "Associer les côtés homologues dans un demi-tour", "La symétrie de centre O envoie ABC sur DEF dans cet ordre. Quelle droite est parallèle à (AC) ?", "(DF)", "(DE)", "(EF)", "Le demi-tour envoie A sur D et C sur F. Une droite et son image par un demi-tour sont parallèles.", "Automatisme"],
  ["P", 5, "Reconstituer une échelle en unités homogènes", "Un mur de 7,5 m est représenté par un segment de 3 cm. Quelle est l’échelle ?", "1/250", "1/25", "1/2 500", "7,5 m valent 750 cm. Le rapport 3/750 se simplifie en 1/250.", "Automatisme"],

  ["N", 5, "Réorganiser une somme de fractions", "Que vaut 5/7 + 4/9 + 2/7 − 1/9 ?", "4/3", "5/3", "1", "Les septièmes forment un entier. Les neuvièmes donnent 3/9, soit un tiers supplémentaire.", "Calcul flash"],
  ["D", 5, "Interpréter l’effet d’une variation sur la moyenne", "Cinq notes ont une moyenne de 11. Une seule augmente de 4 points. Quelle est la nouvelle moyenne ?", "11,8", "15", "12,25", "La somme augmente de 4. Partagée entre cinq notes, la hausse de moyenne vaut 4/5 = 0,8.", "Calcul flash"],
  ["M", 5, "Calculer l’aire d’une couronne circulaire", "Deux cercles concentriques ont pour rayons 11 et 10 cm. Quelle est l’aire entre eux en cm² ?", "21π", "π", "42π", "Enlève le petit disque au grand. Les carrés des rayons donnent 121 − 100 = 21.", "Calcul flash"],
  ["P", 5, "Décomposer un pourcentage en fractions simples", "Un réservoir de 80 L est rempli à 37,5 %. Combien contient-il ?", "30 L", "37,5 L", "50 L", "37,5 % représentent la moitié de 75 %. Les trois quarts de 80 L valent 60 L, dont la moitié vaut 30 L.", "Calcul flash"],

  ["N", 5, "Dénombrer les occurrences d’un chiffre par rang", "Pour écrire tous les numéros de 1 à 65 inclus, combien de fois écrit-on le chiffre 5 ?", "17", "16", "15", "Le 5 apparaît 7 fois aux unités et 10 fois aux dizaines. Dans 55, il faut bien compter les deux chiffres.", "Défi logique"],
  ["A", 5, "Utiliser une somme de trois nombres consécutifs", "Trois entiers consécutifs ont une somme de −18. Quel est le plus petit ?", "−7", "−6", "−5", "Le nombre du milieu vaut le tiers de la somme, soit −6. Ses voisins sont −7 et −5.", "Défi logique"],
  ["G", 5, "Exploiter une médiane dans un problème de périmètre", "M est le milieu de [BC]. AB = 10 cm et AM = 8 cm. Le périmètre de ABM est 24 cm. Que vaut BC ?", "12 cm", "6 cm", "14 cm", "Dans le triangle ABM, il reste 24 − 10 − 8 = 6 cm pour BM. Comme M est le milieu de [BC], on double 6 cm.", "Défi logique"],
  ["M", 5, "Calculer une aire par soustraction de bordures", "Une mosaïque de 9 × 9 carreaux a une bordure d’un carreau de large. Combien de carreaux en bordure ?", "32", "36", "28", "Le centre a 7 carreaux de côté. Le cadre contient donc 9² − 7² = 81 − 49 = 32 carreaux.", "Défi logique"],
];
