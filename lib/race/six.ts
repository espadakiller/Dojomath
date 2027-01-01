import type { Row } from "./types";

// 6e, programme de mathématiques du cycle 3 en vigueur depuis la rentrée 2025.
// BO n° 16 du 17 avril 2025, arrêté du 10 avril 2025, annexe 2.
// https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A
// https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf
// Les questions et les paliers de difficulté sont propres à DojoMath.
export const six: Row[] = [
  // N · Nombres entiers et décimaux, fractions et pourcentages, p. 13–16.
  ["N", 1, "Lire le rang des chiffres", "Dans 72,46, quel est le chiffre des dixièmes ?", "4", "2", "6", "Le chiffre des dixièmes est le premier après la virgule."],
  ["N", 1, "Décomposer un grand entier", "Quel nombre vaut 3 millions et 5 milliers ?", "3 005 000", "3 050 000", "3 000 005", "Ajoute 5 000 à 3 000 000."],
  ["N", 1, "Comparer deux nombres décimaux", "Quel est le plus grand de ces trois nombres ?", "5,7", "5,09", "5,62", "Écris 5,7 sous la forme 5,70. On a 5,70 > 5,62 > 5,09."],
  ["N", 1, "Reconnaître une fraction d’un tout", "Sur les 8 parts égales d’une tarte, Sam en mange 3. Quelle fraction mange-t-il ?", "3/8", "5/8", "3/5", "Le 3 compte les parts mangées et le 8 toutes les parts."],
  ["N", 1, "Multiplier un décimal par 10", "Combien font 6,08 × 10 ?", "60,8", "6,8", "608", "Les 6 unités deviennent 6 dizaines et les 8 centièmes deviennent 8 dixièmes."],

  ["N", 2, "Passer des centièmes à l’écriture décimale", "Comment écrire 307/100 avec une virgule ?", "3,07", "30,7", "0,307", "307 centièmes font 3 unités et 7 centièmes."],
  ["N", 2, "Intercaler un nombre décimal", "Quel nombre est strictement entre 2,4 et 2,5 ?", "2,45", "2,04", "2,50", "2,40 < 2,45 < 2,50. La dernière valeur est égale à 2,5."],
  ["N", 2, "Lire une graduation décimale", "De 1 à 2, il y a 5 intervalles égaux. Quelle est la première graduation après 1 ?", "1,2", "1,5", "1,1", "Un pas vaut 1 ÷ 5 = 0,2. Avance d’un pas à partir de 1."],
  ["N", 2, "Soustraire des décimaux", "Tu paies 3,65 € avec 5 €. Quelle monnaie récupères-tu ?", "1,35 €", "2,35 €", "1,45 €", "Ajoute 35 centimes pour atteindre 4 €, puis 1 € pour atteindre 5 €."],
  ["N", 2, "Identifier des fractions équivalentes", "Quelle fraction vaut 3/5 ?", "9/15", "6/15", "3/15", "Multiplier le haut et le bas par 3 ne change pas la fraction."],

  ["N", 3, "Arrondir un décimal au dixième", "Quel est l’arrondi de 6,97 au dixième ?", "7,0", "6,9", "6,97", "Le chiffre des centièmes est 7. Le dixième supérieur à 6,9 est 7,0."],
  ["N", 3, "Multiplier par un centième", "Combien font 82,5 × 0,01 ?", "0,825", "8,25", "0,0825", "Multiplier par 0,01 revient à diviser par 100."],
  ["N", 3, "Interpréter une fraction comme quotient", "Quel nombre faut-il multiplier par 7 pour obtenir 4 ?", "4/7", "7/4", "28", "Par définition du quotient, 7 × (4/7) = 4."],
  ["N", 3, "Appliquer une fraction à une quantité", "Le dojo possède 28 ceintures. Les 3/4 sont jaunes. Combien sont jaunes ?", "21", "7", "24", "Un quart de 28 vaut 7. Trois quarts en font 3 × 7."],
  ["N", 3, "Calculer un reste entier", "On range 53 balles par sacs de 8. Combien restent hors des sacs pleins ?", "5", "6", "3", "Six sacs contiennent 48 balles. Il reste 53 − 48 = 5 balles."],

  ["N", 4, "Diviser un décimal par un entier", "On partage 7,2 L de jus à parts égales entre 8 équipes. Combien reçoit chacune ?", "0,9 L", "0,09 L", "1,1 L", "72 dixièmes divisés par 8 donnent 9 dixièmes de litre."],
  ["N", 4, "Additionner des fractions de dénominateurs multiples", "Combien font 2/3 + 1/6 ?", "5/6", "3/9", "3/6", "Remplace 2/3 par 4/6, puis ajoute un sixième."],
  ["N", 4, "Exprimer une part en pourcentage", "9 élèves sur 20 viennent à vélo. Quel pourcentage représentent-ils ?", "45 %", "9 %", "55 %", "Multiplie les deux nombres par 5. On obtient 45 sur 100."],
  ["N", 4, "Multiplier deux décimaux", "Combien font 1,4 × 0,6 ?", "0,84", "8,4", "0,084", "14 dixièmes fois 6 dixièmes donnent 84 centièmes."],
  ["N", 4, "Situer une fraction supérieure à 1", "Combien manque-t-il à 11/4 pour atteindre 3 ?", "1/4", "3/4", "1/3", "3 vaut 12/4. Il manque un quart à 11/4."],

  ["N", 5, "Appliquer un pourcentage puis soustraire", "Un kimono à 60 € est soldé à −15 %. Quel prix paies-tu ?", "51 €", "45 €", "9 €", "10 % valent 6 € et 5 % valent 3 €. Retire donc 9 € à 60 €."],
  ["N", 5, "Contrôler un produit par un ordre de grandeur", "Quel nombre est le plus proche de 19,8 × 0,49 ?", "10", "1", "100", "19,8 est proche de 20 et 0,49 de la moitié de 1. Le produit vaut environ 10."],
  ["N", 5, "Comparer des fractions à dénominateurs différents", "Laquelle de ces fractions est la plus grande ?", "5/6", "3/4", "7/12", "En douzièmes, ces fractions valent 10/12, 9/12 et 7/12. C’est 10/12 qui gagne."],
  ["N", 5, "Interpréter le quotient et le reste", "Un minibus prend 12 élèves par trajet. Combien de trajets au minimum pour 85 élèves ?", "8", "7", "9", "En 7 trajets, on transporte 84 élèves. Il faut un trajet de plus pour le dernier."],
  ["N", 5, "Soustraire des fractions dans un problème", "Une gourde pleine contient 3/4 L. Après avoir bu 3/8 L, combien reste-t-il ?", "3/8 L", "1/2 L", "1/8 L", "La gourde contenait 6/8 L. Après avoir bu 3/8 L, il reste 3/8 L."],

  // A · Algèbre, modèles pré-algébriques et motifs, p. 16. Pensée informatique, p. 28.
  ["A", 1, "Trouver un terme manquant", "Quel nombre complète 17 + □ = 30 ?", "13", "23", "47", "Pour trouver ce qu’il faut ajouter, calcule 30 − 17."],
  ["A", 1, "Prolonger une suite additive", "Le score augmente de 4 à chaque tour. Après 5, 9, 13, quel est le score suivant ?", "17", "16", "21", "Ajoute 4 au dernier score, soit 13 + 4 = 17."],
  ["A", 1, "Exécuter des instructions dans l’ordre", "Pars de 6, ajoute 2, puis double le résultat. Où arrives-tu ?", "16", "10", "14", "Fais d’abord 6 + 2 = 8. Le double de 8 est 16."],

  ["A", 2, "Trouver un facteur manquant", "Un paquet contient toujours le même nombre de cartes. 6 paquets en ont 54. Et un paquet ?", "9", "8", "48", "Cherche le nombre qui, multiplié par 6, donne 54."],
  ["A", 2, "Comparer les deux membres d’une égalité", "Quel nombre complète 14 + 8 = 10 + □ ?", "12", "22", "4", "À gauche, tu obtiens 22. À droite, il faut ajouter 12 à 10."],
  ["A", 2, "Répéter une instruction de déplacement", "Un robot fait 3 fois le même trajet de 4 pas en avant. Combien fait-il de pas ?", "12", "7", "16", "Il fait 4 + 4 + 4 = 12 pas."],

  ["A", 3, "Retrouver une valeur initiale", "Je double un nombre puis j’ajoute 7. J’obtiens 25. Quel était mon nombre ?", "9", "16", "18", "Défais les opérations en sens inverse. Retire 7 à 25, puis divise 18 par 2."],
  ["A", 3, "Déterminer le rang d’un motif", "Le motif 1 a 4 points. Chaque nouveau motif gagne 3 points. Combien en a le motif 5 ?", "16", "19", "15", "Du 1er au 5e motif, on ajoute 4 fois 3 points aux 4 du départ."],
  ["A", 3, "Coder un chemin avec une rotation", "Le robot regarde vers le nord. Quel virage lui permet de repartir vers l’est ?", "¼ à droite", "¼ à gauche", "½ tour", "Quand le robot regarde le nord, l’est est à sa droite. Il tourne de 90°."],

  ["A", 4, "Utiliser un modèle de partage inégal", "Léo et Eva ont 26 billes. Léo en a 6 de plus qu’Eva. Combien en a Eva ?", "10", "13", "16", "Retire les 6 billes supplémentaires. Les 20 restantes font deux parts égales de 10."],
  ["A", 4, "Exécuter une boucle avec deux opérations", "Pars de 1. Répète deux fois « ajoute 3 puis double ». Quel nombre obtiens-tu ?", "22", "16", "14", "Au premier tour, tu obtiens 8. Au second, tu obtiens (8 + 3) × 2 = 22."],
  ["A", 4, "Déduire une quantité par différence", "4 cahiers identiques et un stylo à 3 € coûtent 15 €. Quel est le prix d’un cahier ?", "3 €", "3,75 €", "4,50 €", "Les 4 cahiers coûtent 15 − 3 = 12 €. Divise ce prix par 4."],

  ["A", 5, "Généraliser un motif de carrés accolés", "On aligne 6 carrés en allumettes, avec un côté commun entre voisins. Combien d’allumettes ?", "19", "24", "18", "Le premier carré prend 4 allumettes. Chacun des 5 suivants en ajoute 3."],
  ["A", 5, "Partager une somme en parts multiples", "Noé a trois fois autant de jetons que Mia. Ensemble, ils en ont 32. Combien en a Noé ?", "24", "8", "16", "Mia a une part et Noé en a trois. Une part vaut 32 ÷ 4 = 8 jetons."],
  ["A", 5, "Comparer deux achats pour isoler une inconnue", "3 livres identiques et un sac coûtent 29 €. Un livre et le même sac coûtent 15 €. Prix du livre ?", "7 €", "14 €", "8 €", "Les 14 € de différence paient deux livres supplémentaires. Chacun coûte 7 €."],

  // G · Configurations planes, symétrie axiale et vision dans l’espace, p. 23–24.
  ["G", 1, "Reconnaître un angle droit", "Quelle est la mesure d’un angle droit ?", "90°", "45°", "180°", "Un angle droit vaut le quart d’un tour complet de 360°."],
  ["G", 1, "Distinguer rayon et diamètre", "Quel est le diamètre d’un cercle de rayon 7 cm ?", "14 cm", "3,5 cm", "7 cm", "Un diamètre mesure deux fois le rayon."],
  ["G", 1, "Connaître les solides usuels", "Combien de faces possède un cube ?", "6", "8", "12", "Il y a quatre faces autour du cube, une au-dessus et une au-dessous."],
  ["G", 1, "Identifier le milieu d’un segment", "I est le milieu de [AB] et AB = 18 cm. Combien mesure AI ?", "9 cm", "18 cm", "36 cm", "Le milieu partage le segment en deux parties de même longueur."],

  ["G", 2, "Classer un angle selon sa mesure", "Comment appelle-t-on un angle de 125° ?", "Obtus", "Aigu", "Plat", "Un angle supérieur à 90° et inférieur à 180° est obtus."],
  ["G", 2, "Reconnaître une corde", "A et B sont sur un cercle. [AB] ne passe pas par le centre. Qu’est-ce que [AB] ?", "Une corde", "Un rayon", "Un diamètre", "Une corde relie deux points du cercle. Seules celles qui passent par le centre sont des diamètres."],
  ["G", 2, "Identifier une médiatrice", "Quel nom porte la droite perpendiculaire à [AB] passant par son milieu ?", "Médiatrice", "Parallèle à (AB)", "Droite (AB)", "La médiatrice coupe le segment en son milieu et à angle droit."],
  ["G", 2, "Utiliser les propriétés du triangle équilatéral", "Combien mesure chaque angle d’un triangle équilatéral ?", "60°", "90°", "45°", "Ses trois angles sont égaux et leur somme vaut 180°. Calcule 180 ÷ 3."],

  ["G", 3, "Appliquer la définition d’une bissectrice", "Une bissectrice partage un angle de 86°. Combien mesure chacun des deux angles ?", "43°", "172°", "47°", "La bissectrice partage l’angle en deux angles égaux. Divise 86 par 2."],
  ["G", 3, "Situer un point par rapport à un disque", "OM = 3 cm. Où est M par rapport au disque de centre O et de rayon 5 cm ?", "À l’intérieur", "Sur le bord", "À l’extérieur", "La distance au centre est inférieure au rayon. M est strictement à l’intérieur."],
  ["G", 3, "Calculer le troisième angle d’un triangle", "Deux angles d’un triangle mesurent 40° et 65°. Combien mesure le troisième ?", "75°", "105°", "85°", "La somme vaut 180°. Retire les deux angles connus, soit 105°."],
  ["G", 3, "Conserver une distance par symétrie", "[AB] mesure 6,5 cm. Quelle longueur a son image par symétrie axiale ?", "6,5 cm", "13 cm", "3,25 cm", "Le reflet d’un segment a la même longueur que le segment."],

  ["G", 4, "Utiliser l’équidistance sur une médiatrice", "M est sur la médiatrice de [AB]. AB = 8 cm et MA = 5 cm. Combien vaut MB ?", "5 cm", "4 cm", "8 cm", "Chaque point de la médiatrice est à la même distance de A et de B. Ainsi MB = MA."],
  ["G", 4, "Déterminer les angles d’un triangle isocèle", "Dans ABC, AB = AC et l’angle en A vaut 40°. Combien vaut l’angle en B ?", "70°", "40°", "140°", "B et C ont le même angle. Partage les 140° restants en deux angles égaux."],
  ["G", 4, "Visualiser un assemblage de cubes", "Deux dés cubiques identiques sont collés face contre face. Combien de faces des dés restent exposées ?", "10", "11", "12", "Deux faces sont collées l’une contre l’autre. Il reste 12 − 2 = 10 faces carrées."],
  ["G", 4, "Relier un point et son symétrique à l’axe", "M est à 4 cm de la droite (d). M′ est son symétrique par rapport à (d). Combien vaut MM′ ?", "8 cm", "4 cm", "2 cm", "L’axe est la médiatrice de [MM′]. On compte 4 cm de chaque côté."],

  ["G", 5, "Trouver le centre du cercle circonscrit", "Dans un triangle à trois côtés inégaux, quelles droites se coupent au centre du cercle circonscrit ?", "Médiatrices", "Bissectrices", "Côtés", "À l’intersection des médiatrices, les distances aux trois sommets sont égales."],
  ["G", 5, "Enchaîner complément et bissectrice", "Un triangle rectangle a un angle de 32°. La bissectrice de l’autre angle aigu donne deux angles de…", "29°", "58°", "74°", "L’autre angle aigu mesure 90° − 32° = 58°. Sa moitié vaut 29°."],
  ["G", 5, "Reconnaître une configuration par équidistance", "PA = PB et QA = QB. Les quatre points sont distincts. Quelle droite est (PQ) pour [AB] ?", "Médiatrice", "Parallèle", "Droite (AB)", "P et Q sont chacun à égale distance de A et de B. Ils déterminent la médiatrice de [AB]."],
  ["G", 5, "Dénombrer des cubes cachés", "Un grand cube plein est formé de 3 × 3 × 3 petits cubes. Combien ne touchent aucune face extérieure ?", "1", "3", "9", "En enlevant la couche extérieure de chaque côté, il reste le seul cube du centre."],

  // M · Longueurs, aires, volumes et durées, p. 19–20.
  ["M", 1, "Convertir des mètres en centimètres", "Combien de centimètres mesure une corde de 2,5 m ?", "250 cm", "25 cm", "2 500 cm", "Un mètre vaut 100 cm. Multiplie 2,5 par 100."],
  ["M", 1, "Calculer le périmètre d’un carré", "Un carré a un côté de 6 cm. Quelle est la longueur de son contour ?", "24 cm", "36 cm", "12 cm", "Le périmètre est la somme des longueurs des quatre côtés."],
  ["M", 1, "Lire une durée en minutes", "Combien de minutes dure un entraînement de 1 h 20 min ?", "80 min", "120 min", "70 min", "Une heure fait 60 minutes. Ajoute les 20 minutes suivantes."],

  ["M", 2, "Calculer une aire rectangulaire", "Un tapis mesure 7 m sur 3 m. Quelle est son aire ?", "21 m²", "20 m²", "10 m²", "Pour un rectangle, multiplie la longueur par la largeur."],
  ["M", 2, "Reconnaître l’unité de volume", "Quelle unité mesure le volume d’un petit cube ?", "cm³", "cm²", "cm", "Le centimètre cube est le volume d’un cube de 1 cm de côté."],
  ["M", 2, "Calculer un horaire d’arrivée", "Le départ est à 14 h 45. La course dure 35 minutes. À quelle heure finit-elle ?", "15 h 20", "15 h 10", "15 h 30", "Il faut 15 minutes pour arriver à 15 h. Il reste alors 20 minutes."],

  ["M", 3, "Calculer une durée entre deux instants", "Une séance commence à 9 h 48 et finit à 10 h 17. Combien de temps dure-t-elle ?", "29 min", "31 min", "69 min", "Compte 12 minutes jusqu’à 10 h, puis 17 minutes."],
  ["M", 3, "Déterminer un volume par couches", "Trois couches contiennent chacune 8 cubes de 1 cm³. Quel est le volume total ?", "24 cm³", "11 cm³", "18 cm³", "Chaque couche a un volume de 8 cm³. Les 3 couches donnent 3 × 8 cm³."],
  ["M", 3, "Exprimer le périmètre d’un disque par son diamètre", "Un disque a un diamètre de 9 cm. Quel est son périmètre exact ?", "9π cm", "18π cm", "81π cm", "Le périmètre d’un disque vaut π multiplié par son diamètre."],

  ["M", 4, "Convertir des aires", "Combien de centimètres carrés valent 2,4 dm² ?", "240 cm²", "24 cm²", "2 400 cm²", "Un décimètre carré contient 10 × 10 = 100 centimètres carrés."],
  ["M", 4, "Convertir une durée décimale", "Quelle durée correspond à 1,25 h ?", "1 h 15 min", "1 h 25 min", "1 h 45 min", "0,25 h est un quart d’heure, soit 15 minutes."],
  ["M", 4, "Calculer le tour d’une roue", "Une roue a un rayon de 5 cm. Quelle est la longueur de son tour avec π ≈ 3,14 ?", "31,4 cm", "15,7 cm", "78,5 cm", "Son diamètre est de 10 cm. Multiplie-le par 3,14."],

  ["M", 5, "Combiner périmètre et aire", "Un rectangle de 26 m de périmètre mesure 9 m de long. Quelle est son aire ?", "36 m²", "45 m²", "72 m²", "Le demi-périmètre vaut 13 m. La largeur vaut 13 − 9 = 4 m. L’aire vaut 9 × 4 m²."],
  ["M", 5, "Décomposer un contour avec une partie courbe", "Un demi-disque a un diamètre de 10 cm. Quel est son périmètre, côté droit inclus, avec π ≈ 3,14 ?", "25,7 cm", "15,7 cm", "41,4 cm", "Le demi-tour mesure 3,14 × 10 ÷ 2 = 15,7 cm. Ajoute les 10 cm du diamètre."],
  ["M", 5, "Calculer une durée au passage de minuit", "Un train part à 23 h 52 et arrive le lendemain à 1 h 09. Quelle est la durée du trajet ?", "1 h 17 min", "1 h 57 min", "2 h 17 min", "Compte 8 minutes pour atteindre minuit, puis 1 h 09."],

  // D · Enquêtes, tri de données, équiprobabilité et comparaison à l’expérience, p. 25–26.
  ["D", 1, "Lire un effectif", "Au sondage, 8 élèves préfèrent la danse, 12 le judo et 5 le tennis. Quel sport arrive en tête ?", "Judo", "Danse", "Tennis", "Le plus grand effectif est 12. C’est celui du judo."],
  ["D", 1, "Délimiter les valeurs d’une probabilité", "Quel nombre peut être une probabilité ?", "0,6", "1,2", "6", "Une probabilité est comprise entre 0 et 1, bornes incluses."],
  ["D", 1, "Identifier un événement impossible", "On lance un dé classique numéroté de 1 à 6. Quelle est la probabilité d’obtenir 8 ?", "0", "1/8", "1/6", "Aucune face ne porte le 8. L’évènement est impossible."],

  ["D", 2, "Compter les occurrences d’une valeur", "Les notes sont 12, 14, 12, 10, 15, 12 et 14. Combien d’élèves ont eu 12 ?", "3", "2", "4", "La note 12 apparaît en première, troisième et sixième positions."],
  ["D", 2, "Choisir la population d’une enquête", "Pour connaître le sport préféré de chaque élève de 6e du collège, qui interroger ?", "Tous les 6e", "Les sportifs", "Une seule 6e", "Chaque élève de sixième doit pouvoir donner sa réponse, même sans pratiquer de sport."],
  ["D", 2, "Calculer la probabilité d’une issue", "Une roue équilibrée a 8 secteurs égaux, dont un seul bleu. Quelle chance de tomber sur le bleu ?", "1/8", "7/8", "1/7", "Si les secteurs ont la même chance de sortir, le bleu compte pour une chance sur huit."],

  ["D", 3, "Filtrer des données avec un seuil inclus", "Les sauts mesurent 91, 87, 95, 90 et 86 cm. Combien atteignent au moins 90 cm ?", "3", "2", "4", "On garde 91, 95 et aussi 90, car le seuil est inclus."],
  ["D", 3, "Dénombrer les résultats favorables", "Un dé équilibré à 6 faces porte les nombres de 1 à 6. Quelle chance d’obtenir un multiple de 3 ?", "1/3", "1/6", "1/2", "Deux résultats conviennent, 3 et 6. Deux chances sur six donnent une chance sur trois."],
  ["D", 3, "Interpréter une barre graduée", "Une barre mesure 7 carreaux. Deux carreaux représentent 10 votes. Combien de votes indique la barre ?", "35", "70", "14", "Un carreau représente 5 votes. Les 7 carreaux correspondent à 7 × 5 votes."],

  ["D", 4, "Calculer une probabilité complémentaire par dénombrement", "Un sac contient 3 jetons gris, 2 bleus et 5 verts. Au hasard, quelle chance de ne pas tirer un gris ?", "7/10", "3/10", "5/10", "Il y a 2 + 5 = 7 jetons non gris parmi les 10 jetons."],
  ["D", 4, "Croiser deux critères de sélection", "Quelle salle pour 10 personnes avec 25 € ? A (12 places, 28 €), B (10 places, 25 €), C (8 places, 20 €).", "B", "A", "C", "A dépasse le budget. C est trop petite. B remplit les deux conditions."],
  ["D", 4, "Interpréter un secteur circulaire", "Sur un diagramme circulaire de 36 votes, un quart du disque est bleu. Combien de votes pour le bleu ?", "9", "12", "18", "Un quart de 36 vaut 36 ÷ 4 = 9."],

  ["D", 5, "Comparer deux probabilités de tirage", "Un sac A a 2 billes rouges sur 5. B en a 3 sur 10. Où a-t-on le plus de chances de tirer rouge ?", "Sac A", "Sac B", "Même chance", "Dans le sac A, 2/5 vaut 4/10. C’est plus que les 3/10 du sac B."],
  ["D", 5, "Comparer un résultat observé à une probabilité", "Une pièce équilibrée donne 12 piles en 20 lancers. Quelle part de piles observe-t-on ?", "60 %", "50 %", "12 %", "12 sur 20 vaut 60 sur 100. Le résultat observé peut s’écarter des 50 % théoriques."],
  ["D", 5, "Reconstituer une donnée manquante", "Il y a 31 filles dans la course. Sur les 28 élèves de 6e, 12 sont des filles. Combien de filles hors 6e ?", "19 filles", "16 filles", "32 filles", "Retire les 12 filles de 6e des 31 filles inscrites."],

  // P · Proportionnalité de grandeurs, linéarité, retour à l’unité et échelles, p. 27.
  ["P", 1, "Appliquer une relation de double", "Au même prix au kilo, 2 kg de pommes coûtent 5 €. Quel prix pour 4 kg ?", "10 €", "7 €", "20 €", "La masse double, donc le prix double aussi."],
  ["P", 1, "Utiliser un prix à l’unité", "Un ticket vaut 1,50 €. Combien coûtent 4 tickets à ce tarif ?", "6 €", "4,50 €", "5,50 €", "Le prix de 4 tickets est 4 × 1,50 €, soit 6 €."],

  ["P", 2, "Réduire les quantités d’une recette", "Une recette pour 6 personnes demande 240 g de farine. Combien en faut-il pour 3 personnes ?", "120 g", "80 g", "480 g", "Pour deux fois moins de personnes, divise la quantité par 2."],
  ["P", 2, "Revenir à l’unité", "Trois cahiers de même prix coûtent 7,50 €. Quel est le prix d’un cahier ?", "2,50 €", "4,50 €", "3,50 €", "Divise le prix des 3 cahiers par 3."],

  ["P", 3, "Reconnaître un tarif proportionnel", "Quel tarif donne un coût proportionnel au nombre de séances ?", "4 € chacune", "10 € le mois", "1re à −50 %", "Avec 4 € par séance, le coût total s’obtient en multipliant le nombre de séances par 4."],
  ["P", 3, "Utiliser l’additivité des quantités", "Au même tarif au kilo, 2 kg de riz valent 7 € et 3 kg valent 10,50 €. Quel prix pour 5 kg ?", "17,50 €", "14 €", "21 €", "5 kg correspondent à 2 kg et 3 kg réunis. Additionne les deux prix."],

  ["P", 4, "Passer par une quantité intermédiaire", "Une imprimante sort 24 pages en 4 minutes à rythme constant. Combien en 7 minutes ?", "42", "28", "48", "En une minute, elle imprime 24 ÷ 4 = 6 pages. Multiplie 6 par 7."],
  ["P", 4, "Lire une échelle donnée par une correspondance", "Sur un plan, 2 cm représentent 50 m. Quelle distance réelle représentent 7 cm ?", "175 m", "350 m", "125 m", "Un centimètre représente 25 m. Multiplie par 7 pour obtenir 175 m."],

  ["P", 5, "Tester la proportionnalité malgré un forfait", "Un taxi facture 3 € au départ puis 2 € par km. Quel supplément paie-t-on pour passer de 2 à 4 km ?", "4 €", "7 €", "11 €", "Le trajet passe de 7 € à 11 €. Les 3 € de départ sont comptés une seule fois."],
  ["P", 5, "Déterminer la longueur sur un plan", "Sur un plan, 3 cm représentent 12 m. Quelle longueur dessiner pour un mur de 18 m ?", "4,5 cm", "6 cm", "2 cm", "1 cm représente 4 m. Divise la longueur réelle de 18 m par 4 pour obtenir 4,5 cm."],
];
