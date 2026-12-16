# Ex 1 : gagnant de Condorcet et graphe de majorité

Les trois petits profils du CM04 (diapos 12, 13, 39 et 40). Ils servent à tout le reste : savoir faire les duels un par un, dessiner le graphe de majorité et reconnaître un cycle. Lis l'énoncé, réponds sur papier, puis ouvre la correction.

**Pourquoi on saute de la diapo 13 à la diapo 39 ?** C'est le cours qui fait ce saut. Il définit le gagnant de Condorcet aux diapos 12-13, puis s'en sert comme critère pour juger les autres méthodes : majoritaire simple et à deux tours (diapos 14-29, exercices 2 et 3), méthodes sans classement et par score (diapos 30-34, exercice 4). Il ne revient aux duels qu'aux diapos 35-46 (Copeland, Simpson), et c'est là qu'il introduit le graphe de majorité (diapo 39) et redessine le paradoxe (diapo 40 = même profil que la diapo 13). Cet exercice regroupe ces diapos parce que c'est le même calcul : les duels un par un.

## Méthode à appliquer partout

Pour chaque paire {x, y}, on compte **N(x, y)** = nombre de votants qui classent x avant y. On ne regarde que l'ordre relatif de x et y dans chaque bulletin : les autres candidats ne comptent pas.

- x **bat** y si N(x, y) > N(y, x) (majorité stricte) ;
- **graphe de majorité** : un arc x → y quand x bat y ;
- **gagnant de Condorcet** : candidat qui bat **tous** les autres, donc qui a un arc vers chacun ;
- **perdant de Condorcet** : candidat battu par tous les autres.

Avec m candidats il y a m(m − 1)/2 duels : 3 pour 3 candidats, 6 pour 4, 10 pour 5. Écris-les tous, dans l'ordre, c'est ce que le correcteur vérifie.

## Exercice 1.1 : un gagnant de Condorcet (diapo 12)

| ≥1 | ≥2 | ≥3 |
| --- | --- | --- |
| a | a | c |
| b | c | b |
| c | b | a |

Y a-t-il un gagnant de Condorcet ? Dessine le graphe de majorité.

<details class="corr"><summary>Voir la correction</summary>

| Duel | Votants pour le 1er | Votants pour le 2nd | Vainqueur |
| --- | --- | --- | --- |
| a / b | 1, 2 → **2** | 3 → 1 | a |
| a / c | 1, 2 → **2** | 3 → 1 | a |
| b / c | 1 → 1 | 2, 3 → **2** | c |

Graphe : a → b, a → c, c → b.

**a est gagnant de Condorcet** : il bat b et c. b est perdant de Condorcet (battu par a et par c).

</details>

## Exercice 1.2 : aucun gagnant (diapos 13 et 40)

| ≥1 | ≥2 | ≥3 |
| --- | --- | --- |
| a | b | c |
| b | c | a |
| c | a | b |

Même question. Que peut-on en conclure sur la relation « est majoritairement préféré à » ?

<details class="corr"><summary>Voir la correction</summary>

| Duel | Résultat | Vainqueur |
| --- | --- | --- |
| a / b | 2 (votants 1, 3) contre 1 | a |
| a / c | 1 (votant 1) contre 2 (votants 2, 3) | c |
| b / c | 2 (votants 1, 2) contre 1 | b |

Graphe : a → b → c → a. C'est un **cycle** : chaque candidat est battu par un autre, donc **il n'y a pas de gagnant de Condorcet**.

C'est le **paradoxe de Condorcet** : les préférences individuelles sont toutes transitives, mais la préférence majoritaire ne l'est pas (a > b et b > c, mais c > a). La majorité n'est un bon outil qu'avec 2 candidats (théorème de May).

D'où les questions du cours : une méthode **Condorcet cohérente** élit le gagnant de Condorcet quand il existe ; il faut ensuite décider quoi faire quand il n'existe pas (Copeland, Simpson, Kemeny, etc., voir l'exercice 5).

</details>

## Exercice 1.3 : graphe de majorité pondéré (diapo 39)

| 2 | 1 |
| --- | --- |
| a | b |
| b | a |
| c | c |

Les nombres en tête de colonne sont des **effectifs** : 2 votants ont l'ordre a > b > c, 1 votant b > a > c. Dessine le graphe de majorité et trouve le gagnant de Condorcet.

<details class="corr"><summary>Voir la correction</summary>

- a / b : 2 contre 1, a gagne ;
- a / c : 3 contre 0, a gagne ;
- b / c : 3 contre 0, b gagne.

Graphe : a → b, a → c, b → c. Il est **transitif** (c'est l'ordre a > b > c). a a un arc vers tous les autres : **a est gagnant de Condorcet**.

Astuce de rédaction : quand les colonnes ont des effectifs, écris le calcul sous la forme « a/b : 2 (col. 1) contre 1 (col. 2) » pour que le correcteur suive.

</details>

## Exercice 1.4 : à retenir

<details class="corr"><summary>Les points de cours à savoir réciter</summary>

- Le gagnant de Condorcet, s'il existe, est **unique** (deux gagnants devraient se battre mutuellement).
- Il peut **ne pas exister** (cycle, exercice 1.2).
- Avec un **nombre impair** de votants aux préférences strictes, il n'y a jamais d'égalité dans un duel : le graphe de majorité est un **tournoi** (un arc entre chaque paire).
- Avec un nombre pair, un duel peut finir à égalité : pas d'arc, et un candidat à égalité avec un autre **n'est pas** gagnant de Condorcet (il faut une majorité stricte).
- Exemple réel (diapo 52) : Bayrou en 2007 aurait battu Royal et Sarkozy au second tour, il était gagnant de Condorcet, mais il est arrivé 3e au premier tour.

</details>
