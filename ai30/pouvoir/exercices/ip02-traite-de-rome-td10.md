# Ex 2 : le traité de Rome (TD10)

Première partie du TD10. Six pays, un vote pondéré, et un résultat qui surprend : le Luxembourg a une voix mais aucun pouvoir.

## Énoncé

Allemagne (4 voix), France (4), Italie (4), Belgique (2), Pays-Bas (2), Luxembourg (1). Une proposition est acceptée si et seulement si elle obtient **au moins 12 voix** (sur 17).

1. Donne une modélisation du jeu et explicite la fonction d'utilité u.
2. Calcule les valeurs de Shapley et de Banzhaf de chaque pays.
3. Ces valeurs sont-elles efficaces pour ce jeu ?
4. Montre que les deux valeurs vérifient la propriété de joueur nul.

## 1 · Modélisation

<details class="corr"><summary>Voir la correction</summary>

Jeu coopératif **simple** (N, u) avec N = {DE, FR, IT, BE, NL, LU}, n = 6, et des poids w = (4, 4, 4, 2, 2, 1) :

u(C) = 1 si Σ_{i ∈ C} wᵢ ≥ 12, et u(C) = 0 sinon.

C'est le jeu de vote pondéré **[12 ; 4, 4, 4, 2, 2, 1]**. Il est monotone (ajouter un pays ne fait jamais perdre) et u(N) = 1.

**Coalitions gagnantes minimales** (utile pour la suite) :

- {DE, FR, IT} : 12 voix ;
- {deux grands, BE, NL} : 4 + 4 + 2 + 2 = 12, soit 3 coalitions.

Le Luxembourg n'apparaît dans **aucune** coalition gagnante minimale.

</details>

## 2 · Banzhaf

<details class="corr"><summary>Voir la correction</summary>

Dans un jeu simple, i est **pivot** pour C (C ne contient pas i) si C perd et C ∪ {i} gagne. β_i = (nombre de coalitions où i est pivot) / 2⁵ = …/32.

**Allemagne** : il faut w(C) ∈ [8, 11] (C perd, C + 4 gagne), C ⊆ {FR, IT, BE, NL, LU}.

- FR et IT dans C (8), plus une partie de {BE, NL, LU} sans dépasser 11 : rien, LU, BE, NL, BE + LU, NL + LU, soit **6** (BE + NL ferait 12, déjà gagnant).
- Un seul de FR ou IT (4), il faut encore 4 ou 5 : BE + NL ou BE + NL + LU, soit 2 × 2 = **4**.
- Ni FR ni IT : au plus 5 voix, impossible.

**10 coalitions** : β_DE = 10/32 = **5/16**. Même chose pour FR et IT.

**Belgique** : il faut w(C) ∈ [10, 11] dans {DE, FR, IT, NL, LU}. Deux grands + NL (10) ou deux grands + NL + LU (11), avec 3 choix de paires : **6 coalitions**. (Deux grands + LU = 9 ne suffit pas ; trois grands gagnent déjà.) β_BE = 6/32 = **3/16**. Même chose pour NL.

**Luxembourg** : **0 coalition** (voir question 4). β_LU = 0.

| Pays | Coalitions pivot | Banzhaf | Banzhaf normalisé |
| --- | --- | --- | --- |
| DE, FR, IT | 10 | 5/16 ≈ 0,313 | 10/42 ≈ 0,238 |
| BE, NL | 6 | 3/16 ≈ 0,188 | 6/42 ≈ 0,143 |
| LU | 0 | 0 | 0 |

</details>

## 2 · Shapley

<details class="corr"><summary>Voir la correction</summary>

φ_i = (nombre d'ordres d'arrivée où i est pivot) / 6! = …/720. Une coalition C de taille k arrivée juste avant i correspond à k!·(5 − k)! ordres.

**Belgique** (pivot si les pays arrivés avant pèsent 10 ou 11) :

- deux grands + NL (k = 3) : 3 coalitions × 3!·2! = 3 × 12 = 36 ordres ;
- deux grands + NL + LU (k = 4) : 3 × 4!·1! = 3 × 24 = 72 ordres.

108 ordres : φ_BE = 108/720 = **3/20 = 0,15**. Même chose pour NL.

**Allemagne** (mêmes coalitions que pour Banzhaf, rangées par taille) :

| Coalition avant DE | k | Nombre | Ordres |
| --- | --- | --- | --- |
| {FR, IT} | 2 | 1 | 1 × 2!·3! = 12 |
| {FR, IT} + un parmi BE, NL, LU | 3 | 3 | 3 × 12 = 36 |
| {FR, IT, BE, LU}, {FR, IT, NL, LU} | 4 | 2 | 2 × 24 = 48 |
| un grand + BE + NL | 3 | 2 | 2 × 12 = 24 |
| un grand + BE + NL + LU | 4 | 2 | 2 × 24 = 48 |

168 ordres : φ_DE = 168/720 = **7/30 ≈ 0,233**. Même chose pour FR et IT.

**Luxembourg** : φ_LU = **0**.

**Contrôle** : 3 × 168 + 2 × 108 + 0 = 720 ✓.

| Pays | Voix | Part des voix | Shapley | Banzhaf |
| --- | --- | --- | --- | --- |
| DE, FR, IT | 4 | 23,5 % | 7/30 ≈ 23,3 % | 5/16 |
| BE, NL | 2 | 11,8 % | 3/20 = 15 % | 3/16 |
| LU | 1 | 5,9 % | **0** | **0** |

La Belgique et les Pays-Bas ont plus de pouvoir que de voix ; le Luxembourg n'en a aucun.

</details>

## 3 · Efficacité

<details class="corr"><summary>Voir la correction</summary>

Une valeur est **efficace** si la somme des valeurs vaut u(N) = 1.

- **Shapley** : 3 × 7/30 + 2 × 3/20 + 0 = 21/30 + 9/30 = **1** ✓. C'est toujours le cas : sur chaque ordre d'arrivée il y a exactement un pivot.
- **Banzhaf** : 3 × 5/16 + 2 × 3/16 + 0 = 21/16 ≈ **1,31 ≠ 1** ✗. La valeur de Banzhaf n'est pas efficace. On peut la normaliser (diviser par 21/16), mais ce n'est plus la formule de Banzhaf.

</details>

## 4 · Joueur nul

<details class="corr"><summary>Voir la correction</summary>

**Le Luxembourg est un joueur nul.** Les poids des cinq autres pays (4, 4, 4, 2, 2) sont tous **pairs**, donc toute coalition C sans LU a un poids pair. Si C perd, w(C) ≤ 11, donc w(C) ≤ 10 (pair) et w(C ∪ {LU}) ≤ 11 : C ∪ {LU} perd aussi. Si C gagne, C ∪ {LU} gagne. Donc u(C ∪ {LU}) = u(C) pour toute C.

**Propriété du joueur nul** : si i est nul, toutes ses contributions marginales u(C ∪ {i}) − u(C) valent 0. Les deux formules sont des sommes pondérées de ces contributions :

- β_i = 1/2^(n−1) · Σ_C 0 = 0 ;
- φ_i = 1/n! · Σ_C \|C\|!·(n − \|C\| − 1)!·0 = 0.

Donc β_LU = φ_LU = 0. Le Luxembourg vote, mais son vote ne change jamais le résultat.

</details>
