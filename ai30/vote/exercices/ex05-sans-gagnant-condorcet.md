# Ex 5 : sans gagnant de Condorcet, que faire ?

Le profil « 5 / 4 / 3 » des diapos 36, 38, 44, 46 et 49 du CM04, traité avec toutes les règles du chapitre III : graphe de majorité, Copeland, Kramer-Simpson, Young, Dodgson, Kemeny, tournoi et vote alternatif (IRV). C'est aussi l'exercice 2 du TD04.

## Énoncé

12 votants, 4 candidats :

| 5 | 4 | 3 |
| --- | --- | --- |
| a | b | d |
| b | c | c |
| c | d | a |
| d | a | b |

1. Calcule le graphe de majorité. Y a-t-il un gagnant de Condorcet ?
2. Applique Copeland, puis Kramer-Simpson.
3. Applique Young, Dodgson et Kemeny.
4. Applique la méthode par tournoi pour plusieurs ordres de rencontre.
5. Applique le vote alternatif (Instant Runoff).

## 1 · Graphe de majorité

<details class="corr"><summary>Voir la correction</summary>

| Duel | Pour x | Pour y | Vainqueur |
| --- | --- | --- | --- |
| a / b | 5 + 3 = **8** | 4 | a |
| a / c | 5 | 4 + 3 = **7** | c |
| a / d | 5 | 4 + 3 = **7** | d |
| b / c | 5 + 4 = **9** | 3 | b |
| b / d | 5 + 4 = **9** | 3 | b |
| c / d | 5 + 4 = **9** | 3 | c |

Arcs : a → b, b → c, b → d, c → a, c → d, d → a.

Il y a des **cycles** : a → b → c → a et a → b → d → a. Chaque candidat est battu par au moins un autre : **pas de gagnant de Condorcet**.

Pour la suite, garde la matrice des N(x, y) sous les yeux :

| N(x, y) | a | b | c | d |
| --- | --- | --- | --- | --- |
| a | – | 8 | 5 | 5 |
| b | 4 | – | 9 | 9 |
| c | 7 | 3 | – | 9 |
| d | 7 | 3 | 3 | – |

</details>

## 2 · Copeland et Kramer-Simpson (diapos 35 à 38)

<details class="corr"><summary>Voir la correction de Copeland</summary>

**Règle** : +1 par duel gagné, −1 par duel perdu, 0 en cas d'égalité. On lit le graphe : (arcs sortants) − (arcs entrants).

| Candidat | Bat | Battu par | Score |
| --- | --- | --- | --- |
| a | b | c, d | −1 |
| b | c, d | a | **+1** |
| c | a, d | b | **+1** |
| d | a | b, c | −1 |

**Égalité entre b et c.** Il faut annoncer une règle de départage (par exemple l'ordre alphabétique, qui donne b).

**Questions du TD04 à savoir faire :**

- Score d'un gagnant de Condorcet : il gagne tous ses duels, donc **m − 1** (ici 3), le maximum possible.
- Copeland est **Condorcet cohérente** : si x est gagnant de Condorcet, il a m − 1 ; tout autre candidat perd au moins contre x, donc a au plus (m − 2) − 1 = m − 3 < m − 1. x est le seul élu.
- Lien avec le graphe : le score de Copeland est le degré sortant moins le degré entrant. C'est aussi « le moins de **candidats** à supprimer pour devenir gagnant de Condorcet » (diapo 42) : il suffit de supprimer a pour que b devienne gagnant de Condorcet, et de supprimer b pour c.
- « Plus petite réparation » du graphe de majorité (question 6) : sans duel nul, un candidat de score s a (m − 1 − s)/2 défaites. Pour en faire un gagnant de Condorcet, il faut **inverser au moins ses arcs entrants**, et cela suffit. Le gagnant de Copeland est donc le candidat qui demande **le moins d'arcs à inverser** : la plus petite modification du graphe qui le rende « Condorcet ». Ici b et c n'ont qu'un arc à inverser (a → b, et b → c), a et d en ont deux. Et si un gagnant de Condorcet existe, il n'a aucun arc à inverser : la réparation est vide, d'où la cohérence de Condorcet.

</details>

<details class="corr"><summary>Voir la correction de Kramer-Simpson</summary>

**Règle** : score(x) = min sur y ≠ x de N(x, y), c'est-à-dire le nombre de votants qui soutiennent x dans **son pire duel**. On élit le plus grand score (le moins de regrets).

On prend le minimum de chaque **ligne** de la matrice :

| Candidat | N(x, ·) | Score |
| --- | --- | --- |
| a | 8, 5, 5 | **5** |
| b | 4, 9, 9 | 4 |
| c | 7, 3, 9 | 3 |
| d | 7, 3, 3 | 3 |

**a est élu** : dans son pire duel, a garde 5 votants sur 12 ; les autres tombent plus bas.

</details>

## 3 · Young, Dodgson, Kemeny (diapo 42)

<details class="corr"><summary>Voir la correction de Young</summary>

**Règle** : le moins de **votants** à supprimer pour que le candidat devienne gagnant de Condorcet. Notons A, B, D les nombres de votants gardés dans les colonnes 1 (abcd), 2 (bcda), 3 (dcab).

- **a** perd contre c et d avec 5 contre 7 (colonnes 2 et 3 contre colonne 1). Il faut que B + D < 5 : supprimer **3** votants des colonnes 2-3 (par exemple les 3 de la colonne 3). Alors a/b 5-4, a/c 5-4, a/d 5-4 : a gagne tout. Score **3**.
- **b** perd contre a (4 contre 8 = colonnes 1 et 3). Il faut A + D < 4 : supprimer **5** votants. Score 5.
- **c** doit battre b (D > A + B) et battre d (A + B > D) : c'est **impossible**.
- **d** doit battre b et c, c'est-à-dire D > A + B avec D ≤ 3 : supprimer au moins 7 votants. Score 7.

**Young élit a.**

**Piège (vu dans tes notes de TD)** : Young **supprime** des votants, il ne les fait pas changer d'avis. « Pour que b batte a, il faut que 3 votants changent d'avis sur a/b » est un raisonnement de **Dodgson** (3 flips pour b, voir juste en dessous), pas de Young.

</details>

<details class="corr"><summary>Voir la correction de Dodgson</summary>

**Règle** : le moins de **flips** (échange de deux candidats **adjacents** dans un bulletin) pour que le candidat devienne gagnant de Condorcet. Un flip ne change qu'un seul duel d'un seul votant.

- **b** ne perd que contre a (4-8). Il faut 7 votants pour b, donc 3 votants qui passent b devant a. Dans abcd, a et b sont adjacents : 1 flip par votant. **3 flips.**
- **c** ne perd que contre b (3-9). Il faut 4 votants qui passent c devant b ; dans abcd, b et c sont adjacents : **4 flips**.
- **a** perd contre c et d (5-7). Il faut gagner 2 votants contre c et 2 contre d, au moins 4 flips. Dans bcda : b c **d a** → b c a d → b a c d, 2 flips qui battent d puis c. Deux votants : **4 flips**.
- **d** perd contre b et c (3-9) : il faut 4 votants pour chacun, 2 flips par votant de la colonne 2 (b c d a → b d c a → d b c a) : **8 flips**.

**Dodgson élit b** (3 flips).

</details>

<details class="corr"><summary>Voir la correction de Kemeny</summary>

**Règle** : on cherche l'ordre total le plus proche du profil. La distance entre deux ordres est le nombre de paires rangées différemment (distance de Kendall). Le coût d'un ordre est donc, pour chaque paire, le nombre de votants qui ne sont **pas d'accord** avec lui : on le lit dans la matrice.

- a > b > c > d : 4 (b>a) + 7 (c>a) + 7 (d>a) + 3 (c>b) + 3 (d>b) + 3 (d>c) = **27**
- b > c > d > a : 3 + 3 + 8 (a>b) + 3 + 5 (a>c) + 5 (a>d) = **27**

Ce sont les deux meilleurs ordres sur les 24 (vérifié par énumération dans le calculateur). **Égalité entre a et b** en tête : il faut un départage.

Astuce : un ordre de Kemeny ne contredit jamais le graphe de majorité quand celui-ci est transitif. Ici il y a des cycles, donc tout ordre doit « casser » au moins un arc : abcd casse c → a et d → a, bcda casse a → b.

</details>

## 4 · Méthode par tournoi (diapos 45-46)

<details class="corr"><summary>Voir la correction</summary>

On fait rencontrer les candidats deux à deux suivant un ordre fixé ; le gagnant de chaque duel affronte le suivant.

| Ordre des rencontres | Déroulement | Élu |
| --- | --- | --- |
| a, b, c, d | a bat b, c bat a, c bat d | **c** |
| a, c, b, d | c bat a, b bat c, b bat d | **b** |
| b, c, a, d | b bat c, a bat b, d bat a | **d** |
| c, d, b, a | c bat d, b bat c, a bat b | **a** |

Les **quatre** candidats peuvent gagner selon l'ordre choisi. C'est le problème de la méthode : celui qui fixe l'arbre (l'agenda) décide du résultat, et elle est manipulable.

Propriété : s'il existe un gagnant de Condorcet, il gagne tous ses duels, donc il gagne quel que soit l'arbre. La méthode est **Condorcet cohérente** ; c'est en l'absence de gagnant de Condorcet que l'ordre décide.

</details>

## 5 · Vote alternatif, Instant Runoff (diapos 48-49)

<details class="corr"><summary>Voir la correction</summary>

**Règle** : à chaque tour, chacun vote pour son préféré parmi les candidats restants ; si personne n'a la majorité stricte (ici plus de 6), on élimine celui qui a **le moins de voix**.

- **Tour 1** : a = 5, b = 4, c = 0, d = 3. Pas de majorité ; on élimine **c** (0 voix).
- **Tour 2** : a = 5, b = 4, d = 3 (rien ne change, c n'était le premier de personne). On élimine **d**.
- **Tour 3** : les 3 votants de d reportent sur leur choix suivant encore en course : c est éliminé, donc **a**. a = 8, b = 4.

**a est élu** (majorité 8/12).

</details>

## Bilan

<details class="corr"><summary>Tableau récapitulatif</summary>

| Règle | Élu |
| --- | --- |
| Majoritaire simple | a (5) |
| Deux tours | a (a/b 8-4) |
| Borda | b (22 ; c 19, a 18, d 13) |
| Condorcet | aucun (cycle) |
| Copeland | b et c à égalité (+1) |
| Kramer-Simpson | a (5) |
| Young | a (3 votants) |
| Dodgson | b (3 flips) |
| Kemeny | a ou b (ordres abcd et bcda, coût 27) |
| Tournoi | dépend de l'ordre (les 4 sont possibles) |
| IRV | a |

Les méthodes « proches de Condorcet » ne sont pas d'accord entre elles dès qu'il n'y a pas de gagnant de Condorcet : chacune mesure la « distance » à un gagnant de Condorcet d'une façon différente (candidats, votants, flips, paires).

</details>
