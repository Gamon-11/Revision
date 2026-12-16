# Ex 7 : propriétés, électeur médian, Arrow

La partie « théorie » du CM04 (diapos 10-11, 33, 43, 53 à 60), en exercices : démontrer qu'une règle viole une propriété, reconnaître des préférences à pic simple, appliquer l'électeur médian, citer Arrow et May. On y trouve aussi la question de cours A22 (ChatGPT et l'électeur médian) et l'exercice 3 du TD04 (version 2.1.2).

## Exercice 7.1 : Borda ne vérifie pas l'IIA (TD04, final A21)

Rappel : **indépendance des alternatives non pertinentes (IIA)** : si deux profils P et P′ rangent a et b de la même façon chez chaque votant, alors la société doit ranger a et b de la même façon dans P et dans P′. Ce que les votants pensent de c ne doit pas changer le duel a / b.

Montre avec un contre-exemple que Borda ne vérifie pas l'IIA.

<details class="corr"><summary>Voir la correction</summary>

Profil P (5 votants) :

| 3 | 2 |
| --- | --- |
| a | b |
| b | c |
| c | a |

Borda (2, 1, 0) : a = 3×2 = 6, b = 3×1 + 2×2 = **7**, c = 2×1 = 2. Société : **b > a**.

Profil P′ : les 3 premiers votants font seulement remonter c **entre a et b** :

| 3 | 2 |
| --- | --- |
| a | b |
| c | c |
| b | a |

Borda : a = 6, b = 2×2 = 4, c = 3 + 2 = 5. Société : **a > b**.

Dans P comme dans P′, 3 votants préfèrent a à b et 2 préfèrent b à a : rien n'a changé sur la paire {a, b}. Pourtant l'ordre social entre a et b s'inverse, à cause de la position de c. **Borda viole l'IIA.**

</details>

## Exercice 7.2 : le deux-tours n'est pas Condorcet cohérent (TD04, final A21)

Montre avec un contre-exemple que le scrutin majoritaire à deux tours ne respecte pas le critère de Condorcet.

<details class="corr"><summary>Voir la correction</summary>

On reprend le profil sincère de la manipulation (diapo 17) :

| 10 | 6 | 5 |
| --- | --- | --- |
| b | c | a |
| a | a | d |
| c | d | b |
| d | b | c |

a est gagnant de Condorcet : a/b 11-10, a/c 15-6, a/d 21-0. Mais au 1er tour a n'a que 5 voix (b = 10, c = 6) : il est **éliminé**, et b gagne le second tour contre c (15-6). Le deux-tours n'élit pas le gagnant de Condorcet alors qu'il existe.

Ce profil est déjà sur ta feuille A4 (exercice 3.1) : un seul profil pour deux questions.

</details>

## Exercice 7.3 : préférences à pic simple (TD04 v2.1.2, exercice 3)

| 4 | 2 | 3 | 1 |
| --- | --- | --- | --- |
| a | b | d | c |
| b | c | e | d |
| c | d | c | b |
| d | a | b | e |
| e | e | a | a |

1. Montre que les préférences sont à pic simple.
2. Calcule le résultat de la méthode de l'électeur médian.
3. Vérifie que c'est un gagnant de Condorcet.
4. Est-il possible de manipuler ?

<details class="corr"><summary>Voir la correction</summary>

**1.** Il faut d'abord **trouver l'axe**. Astuce de TD : sur un axe, le candidat classé **dernier** par un votant à pic simple est forcément à une **extrémité**. Les derniers sont e, e, a, a : les extrémités sont **a et e**. On essaie l'axe alphabétique **a < b < c < d < e**.

Test pratique : pour tout k, les k premiers candidats de chaque bulletin doivent former un **intervalle** de l'axe (les préférences décroissent de chaque côté du pic).

- a b c d e : {a}, {a, b}, {a, b, c}, … ✓
- b c d a e : {b}, {b, c}, {b, c, d}, {a, …, d} ✓
- d e c b a : {d}, {d, e}, {c, d, e}, {b, …, e} ✓
- c d b e a : {c}, {c, d}, {b, c, d}, {b, …, e} ✓

Les préférences sont **à pic simple** sur a < b < c < d < e. (Ton dessin de TD : en traçant le rang en fonction de la position sur l'axe, chaque courbe n'a qu'un seul sommet.)

**2.** Pics (premiers choix) rangés sur l'axe : a, a, a, a, b, b, c, d, d, d. Il y a 10 votants : le 5e et le 6e pic valent **b**. L'électeur médian a pour pic b : **b est élu**.

**3.** Duels de b : b/a **6-4** (colonnes 2, 3, 4) ; b/c **6-4** (colonnes 1, 2) ; b/d **6-4** (colonnes 1, 2) ; b/e **7-3** (colonnes 1, 2, 4). b bat tout le monde : **gagnant de Condorcet**, comme l'annonce le théorème de l'électeur médian.

**4.** Non. Un votant dont le pic est à gauche de b (pic a) ne peut, en mentant sur son pic, que déplacer la médiane **vers la droite**, donc l'éloigner de lui ; même raisonnement pour les pics à droite (c, d). Un votant dont le pic est b a déjà gagné. La méthode de l'électeur médian n'est **pas manipulable** sur des préférences à pic simple.

Le prix à payer (tes notes de TD) : on **viole l'universalité**, la méthode ne marche que sur les profils à pic simple. C'est une des façons d'échapper au théorème d'Arrow (exercice 7.5).

*Anciennes versions du TD04* : le profil était écrit avec les candidats 1 à 5 (4 : 12345, 2 : 23415, 3 : 45321, 1 : 34251). C'est **le même profil** avec a = 1, b = 2, …, e = 5 : la correction est identique, avec 2 élu.

</details>

## Exercice 7.4 : ChatGPT et l'électeur médian (final A22, question de cours)

On a demandé à ChatGPT : « Donne-moi un exemple pour le théorème de l'électeur médian lorsque les préférences de 5 votants sont à pic simple et qu'il y a 4 alternatives. » Réponse :

> Votant 1 : A > B > C > D
> Votant 2 : B > A > D > C
> Votant 3 : D > C > A > B
> Votant 4 : B > C > D > A
> Votant 5 : D > A > C > B
>
> Selon le théorème de l'électeur médian, l'alternative préférée est l'alternative qui est préférée par l'électeur médian, c'est-à-dire le 3e votant. Dans ce cas, l'alternative préférée est donc D.

Pointer les éventuelles erreurs. Proposer une correction.

<details class="corr"><summary>Voir la correction</summary>

**Erreur 1 : les préférences ne sont pas à pic simple.** Sur un axe, le candidat classé **dernier** par un votant à pic simple est forcément à une **extrémité** de l'axe (les préférences décroissent de chaque côté du pic). Ici les derniers sont D, C, B, A et B : **quatre** candidats différents, alors qu'un axe n'a que **deux** extrémités. Aucun axe ne convient, le théorème ne s'applique pas.

**Erreur 2 : l'électeur médian n'est pas « le 3e votant ».** La numérotation des votants n'a aucun sens. L'électeur médian est celui dont le **pic est la médiane des pics rangés sur l'axe**.

**Erreur 3 : D n'est pas gagnant de Condorcet.** D perd contre B (3-2 : votants 1, 2, 4). En fait il n'y en a pas : A bat B (3-2), B bat D (3-2), D bat A (3-2), c'est un cycle.

**Correction** (axe A < B < C < D) :

| Votant | Préférences | Pic |
| --- | --- | --- |
| 1 | A > B > C > D | A |
| 2 | B > C > A > D | B |
| 3 | C > B > D > A | C |
| 4 | C > D > B > A | C |
| 5 | D > C > B > A | D |

Chaque bulletin décroît de part et d'autre du pic. Pics triés : A, B, **C**, C, D : la médiane est **C**. Vérification : C bat A (4-1), B (3-2) et D (4-1), c'est bien le gagnant de Condorcet.

</details>

## Exercice 7.5 : Arrow, May, jury de Condorcet

Réponds en quelques lignes, comme dans une question de cours.

1. Énonce le théorème de May. Pourquoi ne résout-il pas le problème du vote ?
2. Énonce le théorème d'impossibilité d'Arrow et définis chacune des propriétés.
3. Comment peut-on « échapper » à Arrow ?
4. Énonce le théorème du jury de Condorcet. Calcule la probabilité que la majorité de 3 jurés se trompe si chacun se trompe avec p = 0,4.

<details class="corr"><summary>Correction 1 : May</summary>

**Théorème de May (1952)** : avec **2 candidats** et un nombre **impair** de votants, la **majorité** est l'**unique** règle qui vérifie domaine universel, anonymat (tous les votants traités pareil), neutralité (tous les candidats traités pareil) et monotonie, et donne un gagnant unique.

Il ne vaut que pour **m = 2**. Dès 3 candidats, la majorité par paires peut cycler (paradoxe de Condorcet) et il faut choisir une autre règle.

</details>

<details class="corr"><summary>Correction 2 : Arrow</summary>

**Théorème d'Arrow (1951)** : **aucune** fonction de bien-être social (qui produit un ordre social à partir d'un profil) avec **|X| > 2** ne satisfait à la fois :

- **Universalité** : elle donne un résultat pour tout profil ;
- **Unanimité** (Pareto) : si tous préfèrent a à b, la société préfère a à b ;
- **Indépendance des alternatives non pertinentes** : l'ordre social entre a et b ne dépend que des ordres individuels entre a et b ;
- **Absence de dictateur** : il n'existe pas de votant i dont la préférence stricte est toujours celle de la société.

Autrement dit, toute règle « raisonnable » avec au moins 3 candidats viole au moins une de ces propriétés : il n'y a **pas de règle parfaite**, il faut analyser celle qu'on choisit.

</details>

<details class="corr"><summary>Correction 3 : échapper à Arrow</summary>

En affaiblissant une hypothèse (diapo 56) :

- **Universalité** : restreindre les profils, par exemple aux **préférences à pic simple** ; l'électeur médian donne alors le gagnant de Condorcet et vérifie unanimité, IIA et absence de dictateur ;
- **Transitivité** : ne demander que la transitivité de la partie stricte, ou seulement l'absence de cycle (oligarchies, droit de veto) ;
- **IIA** : prendre en compte l'**intensité** des préférences ou comparer les utilités entre individus (méthodes par score, jugement majoritaire).

</details>

<details class="corr"><summary>Correction 4 : jury de Condorcet</summary>

**Théorème (1785)** : n jurés **indépendants**, chacun se trompe avec la **même** probabilité p ; si **p < 1/2**, la probabilité que la majorité donne la bonne réponse tend vers **1** quand n → ∞.

Avec n = 3, p = 0,4 (chaque juré a raison avec q = 0,6), la majorité a tort si au moins 2 jurés ont tort :

P(erreur) = 3 p² (1 − p) + p³ = 3 × 0,16 × 0,6 + 0,064 = 0,288 + 0,064 = **0,352**.

Elle est déjà plus petite que l'erreur d'un juré seul (0,4) : la majorité « agrège » l'information. Si p > 1/2, c'est l'inverse, la majorité se trompe presque sûrement quand n grandit.

</details>
