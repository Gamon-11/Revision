# Ex 3 : les paradoxes du scrutin à deux tours

Les quatre contre-exemples du CM04 (diapos 17 à 26). À l'examen, on te demande typiquement « montrer avec un contre-exemple que la méthode X ne vérifie pas la propriété Y » : ces quatre profils sont des modèles à recopier sur ta feuille A4.

Pour chaque exercice : calcule le résultat **avant**, puis **après** la modification, et conclus en une phrase avec le nom de la propriété violée.

## Exercice 3.1 : manipulation (diapos 17-19)

Profil sincère :

| 10 | 6 | 5 |
| --- | --- | --- |
| b | c | a |
| a | a | d |
| c | d | b |
| d | b | c |

1. Qui est élu au scrutin à deux tours ?
2. Les 6 votants de la colonne 2 (c > a > d > b) votent comme si leurs préférences étaient a > c > d > b. Que se passe-t-il ? Ont-ils intérêt à mentir ?

<details class="corr"><summary>Voir la correction</summary>

**1. Vote sincère.** 1er tour : a = 5, b = 10, c = 6, d = 0. Personne n'a plus de 10,5 voix ; **b et c** vont au second tour.

2nd tour b contre c : b est préféré par la colonne 1 (10) et la colonne 3 (5, où b est 3e et c 4e) ; c par la colonne 2 (6). b = 15, c = 6 : **b est élu**.

**2. Vote stratégique.** La colonne 2 vote a > c > d > b. 1er tour : a = 5 + 6 = 11, b = 10. 11 > 21/2 : **a est élu dès le 1er tour**.

Pour ces 6 votants, a est leur **2e choix**, alors que b, élu sinon, est leur **dernier**. Ils ont gagné à mentir : le scrutin à deux tours est **manipulable** (le vote stratégique peut être profitable).

**Remarque utile** : dans le profil sincère, a est **gagnant de Condorcet** (a/b : 11 contre 10, a/c : 15 contre 6, a/d : 21 contre 0), mais il est éliminé au 1er tour avec 5 voix. Ce même profil montre donc aussi que le deux-tours **n'est pas Condorcet cohérent** (question posée en A21).

</details>

## Exercice 3.2 : non-monotonie (diapos 20-21)

| 6 | 5 | 4 | 2 |
| --- | --- | --- | --- |
| a | c | b | b |
| b | a | c | a |
| c | b | a | c |

1. Qui est élu ?
2. a fait une campagne contre b, qui marche : les 2 votants b > a > c deviennent a > b > c. Qui est élu maintenant ?

<details class="corr"><summary>Voir la correction</summary>

**1.** 1er tour : a = 6, b = 4 + 2 = 6, c = 5. a et b au second tour.
2nd tour a/b : a est préféré par les colonnes 1 (6) et 2 (5, c > a > b) ; b par les colonnes 3 et 4 (6). a = 11, b = 6 : **a est élu**.

**2.** Nouveau profil : la colonne 4 devient a > b > c.
1er tour : a = 6 + 2 = 8, b = 4, c = 5. **a et c** au second tour (b est éliminé).
2nd tour a/c : a est préféré par les colonnes 1 et 4 (8) ; c par les colonnes 2 et 3 (5 + 4 = 9). **c est élu.**

a a **gagné des voix** (il est monté en tête chez 2 votants, rien d'autre n'a changé) et il **perd** l'élection. Le scrutin à deux tours est **non monotone**.

Le mécanisme à expliquer : en prenant des voix à b, a a changé **l'adversaire** du second tour ; il bat b mais perd contre c.

</details>

## Exercice 3.3 : abstention (diapos 22-23)

| 4 | 4 | 3 |
| --- | --- | --- |
| a | c | b |
| b | b | c |
| c | a | a |

1. Qui est élu ?
2. Deux votants de la colonne 1 (a > b > c) restent chez eux. Qui est élu ? Ont-ils eu raison ?

<details class="corr"><summary>Voir la correction</summary>

**1.** 1er tour : a = 4, b = 3, c = 4. a et c au second tour.
2nd tour a/c : a = 4 (colonne 1), c = 4 + 3 = 7 (colonnes 2 et 3, b > c > a). **c est élu**, c'est le **dernier choix** de la colonne 1.

**2.** Il reste 2 votants a > b > c.
1er tour : a = 2, b = 3, c = 4. **b et c** au second tour.
2nd tour b/c : b est préféré par les colonnes 1 (2) et 3 (3), c par la colonne 2 (4). b = 5, c = 4 : **b est élu**.

En s'abstenant, les deux votants obtiennent b (leur 2e choix) au lieu de c (leur dernier). Ne pas voter leur a été profitable : le deux-tours **ne respecte pas la propriété de participation** (il n'incite pas à aller voter).

</details>

## Exercice 3.4 : séparabilité (diapos 24-26)

Deux circonscriptions :

Circonscription 1

| 4 | 3 | 3 | 3 |
| --- | --- | --- | --- |
| a | b | c | c |
| b | a | a | b |
| c | c | b | a |

Circonscription 2

| 4 | 3 | 3 | 3 |
| --- | --- | --- | --- |
| a | b | c | b |
| b | a | a | c |
| c | c | b | a |

Calcule le résultat dans chaque circonscription, puis sur la réunion des deux.

<details class="corr"><summary>Voir la correction</summary>

**Circonscription 1.** 1er tour : a = 4, b = 3, c = 6. a et c au second tour. a/c : a = 4 + 3 = 7 (colonnes 1, 2), c = 6. **a est élu.**

**Circonscription 2.** 1er tour : a = 4, b = 6, c = 3. a et b au second tour. a/b : a = 4 + 3 = 7 (colonnes 1, 3), b = 6. **a est élu.**

**Réunion** (26 votants) :

| 8 | 6 | 6 | 3 | 3 |
| --- | --- | --- | --- | --- |
| a | b | c | c | b |
| b | a | a | b | c |
| c | c | b | a | a |

1er tour : a = 8, b = 6 + 3 = 9, c = 6 + 3 = 9. **b et c** au second tour : a, élu dans les deux circonscriptions, ne passe même pas le 1er tour.
2nd tour b/c : b = 8 + 6 + 3 = 17, c = 9. **b est élu.**

Le deux-tours **n'est pas séparable** (on dit aussi « non cohérent par réunion ») : un candidat élu par P1 et par P2 doit être élu par P1 ∪ P2, et ici ce n'est pas le cas.

**Remarque** : sur la réunion, a est **gagnant de Condorcet** (a/b : 14 contre 12, a/c : 14 contre 12). Attention cependant : le cours dit qu'**aucune** méthode Condorcet cohérente n'est séparable ; seules les méthodes **par score** (majoritaire simple, Borda…) le sont toutes.

</details>

## Récapitulatif

<details class="corr"><summary>Tableau à recopier sur la feuille A4</summary>

| Propriété violée | Ce qu'elle exige | Profil | Avant | Après |
| --- | --- | --- | --- | --- |
| Manipulation | Aucun votant ne doit obtenir un meilleur résultat en mentant sur ses préférences | 10 bacd, 6 cadb, 5 adbc | b élu | 6 votants mentent (acdb) → a élu |
| Monotonie | Faire monter le gagnant dans des bulletins ne doit pas le faire perdre | 6 abc, 5 cab, 4 bca, 2 bac | a élu | 2 bac → abc : c élu |
| Participation | Venir voter ne doit pas donner un résultat pire que s'abstenir | 4 abc, 4 cba, 3 bca | c élu | 2 abc s'abstiennent : b élu |
| Séparabilité | Un candidat élu dans deux circonscriptions doit être élu sur leur réunion | C1 et C2 ci-dessus | a élu deux fois | réunion : b élu |
| Condorcet | S'il existe un gagnant de Condorcet, il doit être élu | profil de la manipulation | a gagnant de Condorcet | éliminé au 1er tour |

</details>
