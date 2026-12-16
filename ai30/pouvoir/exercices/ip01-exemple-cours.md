# Ex 1 : Banzhaf et Shapley sur l'exemple du cours

L'exemple à trois joueurs du cours, que tu as recopié avec le treillis et l'arbre. On le refait proprement, avec les contrôles. C'est la méthode exacte demandée aux finals A22, A23 et A24.

## Énoncé

Trois joueurs A, B, C. Utilité des coalitions :

| C | ∅ | {A} | {B} | {C} | {A, B} | {A, C} | {B, C} | {A, B, C} |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v(C) | 0 | 0 | 0 | 0 | 7 | 6 | 5 | 10 |

1. Dessine le treillis des coalitions et calcule les valeurs de Banzhaf.
2. Dessine l'arbre des ordres d'arrivée et calcule les valeurs de Shapley.
3. Compare, et vérifie l'efficacité.

## 1 · Treillis et Banzhaf

<details class="corr"><summary>Voir la correction</summary>

Le treillis a 2³ = 8 nœuds, de ∅ (en bas) à {A, B, C} (en haut). Chaque arête C → C ∪ {i} porte la contribution marginale de i :

| Arête | Joueur qui arrive | Contribution |
| --- | --- | --- |
| ∅ → {A}, ∅ → {B}, ∅ → {C} | A, B, C | 0, 0, 0 |
| {B} → {A, B} | A | 7 |
| {C} → {A, C} | A | 6 |
| {A} → {A, B} | B | 7 |
| {C} → {B, C} | B | 5 |
| {A} → {A, C} | C | 6 |
| {B} → {B, C} | C | 5 |
| {B, C} → {A, B, C} | A | 10 − 5 = 5 |
| {A, C} → {A, B, C} | B | 10 − 6 = 4 |
| {A, B} → {A, B, C} | C | 10 − 7 = 3 |

Chaque joueur a 2^(n−1) = 4 arêtes ; Banzhaf est leur moyenne :

- β_A = (0 + 7 + 6 + 5) / 4 = 18/4 = **4,5**
- β_B = (0 + 7 + 5 + 4) / 4 = 16/4 = **4**
- β_C = (0 + 6 + 5 + 3) / 4 = 14/4 = **3,5**

β_A > β_B > β_C.

</details>

## 2 · Arbre et Shapley

<details class="corr"><summary>Voir la correction</summary>

L'arbre a 3! = **6 feuilles**, une par ordre d'arrivée. Sur chaque chemin, on note la contribution de chaque joueur à son arrivée :

| Ordre | A | B | C | Total |
| --- | --- | --- | --- | --- |
| A, B, C | 0 | 7 | 3 | 10 |
| A, C, B | 0 | 4 | 6 | 10 |
| B, A, C | 7 | 0 | 3 | 10 |
| B, C, A | 5 | 0 | 5 | 10 |
| C, A, B | 6 | 4 | 0 | 10 |
| C, B, A | 5 | 5 | 0 | 10 |
| **Somme** | **23** | **20** | **17** | **60** |

φ_A = 23/6 ≈ **3,83**, φ_B = 20/6 ≈ **3,33**, φ_C = 17/6 ≈ **2,83**.

Avec la formule (comme dans tes notes) : φ_A = 1/6 · [0!·2!·0 + 1!·1!·7 + 1!·1!·6 + 2!·0!·5] = (7 + 6 + 10)/6 = **23/6**. Le coefficient 2 devant 5 vient des deux ordres (B, C, A) et (C, B, A) où {B, C} arrive avant A.

</details>

## 3 · Comparaison et efficacité

<details class="corr"><summary>Voir la correction</summary>

| Joueur | Banzhaf | Shapley |
| --- | --- | --- |
| A | 4,5 | 3,83 |
| B | 4 | 3,33 |
| C | 3,5 | 2,83 |
| **Somme** | **12** | **10** |

- **Shapley est efficace** : 23/6 + 20/6 + 17/6 = 60/6 = 10 = v(N). Chaque ligne de l'arbre somme déjà à 10.
- **Banzhaf ne l'est pas** : la somme vaut 12 ≠ 10. Si on veut l'utiliser pour partager les 10, il faut le normaliser (×10/12 : 3,75 ; 3,33 ; 2,92).
- Les deux indices classent les joueurs dans le même ordre A > B > C. C'est logique : A forme les meilleures paires (7 avec B, 6 avec C).

**Additivité** (dernière ligne de tes notes) : φ_i(N, v₁ + v₂) = φ_i(N, v₁) + φ_i(N, v₂), car la formule est linéaire en v. Banzhaf est additif pour la même raison.

</details>
