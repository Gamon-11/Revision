# Ex 4 : les indices de pouvoir des annales (A22, A23, A24)

Les trois exercices d'annales sur les indices de pouvoir. Ils ont la même structure (coalitions gagnantes, treillis et Banzhaf, arbre et Shapley, discussion), et deux d'entre eux ont exactement les mêmes réponses : apprends la méthode une fois.

## Exercice 4.1 : triumvirat (final A23, 3,5 points)

Un triumvirat de trois personnes A, B, C décide à la **majorité simple**.

1. Quelles sont les coalitions gagnantes et les coalitions gagnantes minimales ?
2. Représente les coalitions sous forme de treillis. Calcule l'indice de Banzhaf.
3. Représente les coalitions sous forme d'arbre. Calcule l'indice de Shapley.
4. Discute la différence entre les indices obtenus.

<details class="corr"><summary>Voir la correction</summary>

**1.** Majorité simple de 3 : il faut **au moins 2 voix**. Gagnantes : {A, B}, {A, C}, {B, C}, {A, B, C}. Minimales : **{A, B}, {A, C}, {B, C}** ({A, B, C} contient {A, B}).

**2. Treillis** : ∅ en bas ; {A}, {B}, {C} ; {A, B}, {A, C}, {B, C} ; {A, B, C} en haut. v = 0 sur les deux premiers niveaux, 1 au-dessus. Une arête vaut 1 quand elle passe d'un singleton à une paire.

Pour A, ses 4 arêtes : ∅ → {A} (0), {B} → {A, B} (**1**), {C} → {A, C} (**1**), {B, C} → {A, B, C} (0). β_A = 2/4 = **1/2**. Par symétrie β_B = β_C = **1/2**.

**3. Arbre** : 3! = 6 ordres d'arrivée ; le pivot est toujours **le 2e arrivé**. Chaque joueur est 2e dans 2 ordres sur 6 : φ_A = φ_B = φ_C = **1/3**.

**4.** Les deux indices donnent le **même classement** (symétrie : les trois sont interchangeables). Mais Shapley somme à 1 (**efficace** : il partage tout le pouvoir), alors que Banzhaf somme à 3/2. Banzhaf mesure la probabilité d'être décisif si les autres votent au hasard ; Shapley la part du pouvoir total. Normalisé, Banzhaf vaut aussi 1/3.

</details>

## Exercice 4.2 : la SARL (final A24, 3,5 points)

Une décision est adoptée si les associés qui votent pour représentent **plus de la moitié** des 8 parts. Alice a 2 parts, Bob 2, Charlie 4.

1. Donne l'utilité de chaque coalition pour un vote ; un exemple de vote.
2. Treillis et Banzhaf ; en quoi le treillis aide-t-il ?
3. Arbre et Shapley ; en quoi l'arbre aide-t-il ?
4. Quelles remarques pertinentes sur ces indices ?

<details class="corr"><summary>Voir la correction</summary>

**1.** Plus de la moitié de 8, c'est **au moins 5 parts** (4 ne suffit pas).

| C | ∅ | {A} | {B} | {Ch} | {A, B} | {A, Ch} | {B, Ch} | {A, B, Ch} |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts | 0 | 2 | 2 | 4 | 4 | 6 | 6 | 8 |
| v(C) | 0 | 0 | 0 | 0 | **0** | 1 | 1 | 1 |

Exemple : Alice et Bob votent pour, Charlie contre : 4 parts sur 8, ce n'est pas plus de la moitié, la décision est **rejetée** même si 2 associés sur 3 sont pour.

**2. Treillis** : il permet de lire d'un coup les 2^(n−1) = 4 contributions marginales de chaque joueur (une par arête). Arêtes qui valent 1 : {Ch} → {A, Ch}, {Ch} → {B, Ch}, {A} → {A, Ch}, {B} → {B, Ch}, {A, B} → {A, B, Ch}.

- β_Alice = 1/4 (seulement {Ch} → {A, Ch}) ; β_Bob = **1/4** ;
- β_Charlie = 3/4 (arêtes depuis {A}, {B}, {A, B}).

Normalisé : 1/5, 1/5, **3/5**.

**3. Arbre** : il énumère les 3! = 6 ordres d'arrivée ; sur chaque chemin on repère le pivot. Charlie est pivot s'il arrive 2e ou 3e (4 ordres) ; Alice est pivot seulement dans (Ch, A, B), Bob dans (Ch, B, A).

φ_Charlie = 4/6 = **2/3**, φ_Alice = φ_Bob = **1/6**. Somme 1 ✓.

**4. Remarques** :

- Charlie a **50 % des parts** mais **2/3 du pouvoir** (Shapley) : poids ≠ pouvoir.
- Charlie a un **droit de veto** : il est dans toutes les coalitions gagnantes. Il n'est pas dictateur, car seul il n'a que 4 parts.
- Alice et Bob sont symétriques, ils ont la même valeur.
- Shapley est efficace (somme 1), Banzhaf non (somme 5/4).

</details>

## Exercice 4.3 : l'assemblée de copropriété (final A22)

Règle de **double majorité** : une décision passe si elle a la majorité des copropriétaires **et** au moins les 2/3 des voix. Copropriété : H (20 tantièmes), J (10), K (70), total 100.

1. Quelles sont les coalitions gagnantes et gagnantes minimales ?
2. Cette règle est-elle dictatoriale ?
3. Treillis et Banzhaf.
4. Arbre et Shapley.

<details class="corr"><summary>Voir la correction</summary>

**1.** Il faut **au moins 2 copropriétaires sur 3** et **au moins 67 tantièmes** (2/3 de 100 = 66,7).

| Coalition | Nombre | Tantièmes | Gagnante ? |
| --- | --- | --- | --- |
| {H, J} | 2 | 30 | non (voix) |
| {H, K} | 2 | 90 | **oui** |
| {J, K} | 2 | 80 | **oui** |
| {H, J, K} | 3 | 100 | oui |
| {K} | 1 | 70 | non (nombre) |

Gagnantes : {H, K}, {J, K}, {H, J, K}. Minimales : **{H, K} et {J, K}**.

**2. Non, pas dictatoriale** : K seul a 70 tantièmes mais ne fait pas la majorité des copropriétaires, donc {K} perd. En revanche K a un **droit de veto** : il est dans toutes les coalitions gagnantes. La double majorité empêche le gros propriétaire de décider seul, mais rien ne passe sans lui.

**3 et 4.** La structure est **exactement celle de la SARL** (K joue le rôle de Charlie) : β_K = 3/4, β_H = β_J = 1/4 ; φ_K = **2/3**, φ_H = φ_J = **1/6**. H a deux fois plus de tantièmes que J mais **le même pouvoir**.

</details>
