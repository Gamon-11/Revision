# Ex 10 : Borda, scoring et STV (TD04 v2.1.2, exercice 1)

L'exercice 1 de la version actuelle du TD04 (v2.1.2), que tu as traité en TD. Le profil a changé par rapport aux anciennes versions. Les deux questions de propriétés (final A21) sont corrigées dans l'[Ex 7](/fiche.html?src=%2Fai30%2Fvote%2Fexercices%2Fex07-proprietes-median-arrow.md).

## Énoncé

| 2 | 1 | 1 | 2 |
| --- | --- | --- | --- |
| c | c | d | a |
| a | d | c | d |
| b | b | b | c |
| d | a | a | b |

Calcule le résultat de :

1. la méthode de Borda ;
2. la méthode par scoring avec le vecteur ⟨20, 21, 22, 23⟩, puis ⟨1, 2, 4, 8⟩ ;
3. STV (*Single Transferable Vote*).

Départage : ordre alphabétique (a avant b avant c avant d).

## 1 · Borda

<details class="corr"><summary>Voir la correction</summary>

4 candidats : 3 points pour le 1er, 2 pour le 2e, 1 pour le 3e, 0 pour le dernier. On multiplie par l'effectif de chaque colonne.

| Candidat | Col. 1 (×2) | Col. 2 (×1) | Col. 3 (×1) | Col. 4 (×2) | Total |
| --- | --- | --- | --- | --- | --- |
| a | 2×2 | 1×0 | 1×0 | 2×3 | **10** |
| b | 2×1 | 1×1 | 1×1 | 2×0 | **4** |
| c | 2×3 | 1×3 | 1×2 | 2×1 | **13** |
| d | 2×0 | 1×2 | 1×3 | 2×2 | **9** |

**Contrôle** : total = n·m(m − 1)/2 = 6 × 4 × 3/2 = 36, et 10 + 4 + 13 + 9 = 36 ✓.

**c est élu** ; ordre social c > a > d > b.

**Attention à ton calcul de TD** : tu avais trouvé c = 17. Le bon total est 2×3 + 1×3 + 1×2 + 2×1 = 6 + 3 + 2 + 2 = **13**. Le contrôle de la somme (36) détecte ce genre d'erreur en dix secondes : avec 17, la somme ferait 40.

</details>

## 2 · Scoring

<details class="corr"><summary>Voir la correction</summary>

**Sens du vecteur.** Comme dans le cours (s₀ ≤ s₁ ≤ … ≤ s_{m−1}), le vecteur est écrit **du dernier au premier** rang : le 1er reçoit la plus grande valeur. Pour ⟨1, 2, 4, 8⟩, le 1er reçoit 8, le 2e 4, le 3e 2, le dernier 1.

**Vecteur ⟨20, 21, 22, 23⟩** (1er : 23, 2e : 22, 3e : 21, dernier : 20) :

- a : 2×22 + 1×20 + 1×20 + 2×23 = **130**
- b : 2×21 + 1×21 + 1×21 + 2×20 = **124**
- c : 2×23 + 1×23 + 1×22 + 2×21 = **133**
- d : 2×20 + 1×22 + 1×23 + 2×22 = **129**

**c est élu**, avec le même ordre que Borda. C'est normal : ⟨20, 21, 22, 23⟩ = 20 + ⟨0, 1, 2, 3⟩, donc score = 20 × 6 + Borda (130 = 120 + 10, etc.). **Ajouter une constante ou multiplier par un nombre positif ne change jamais le résultat** d'une méthode par score.

**Vecteur ⟨1, 2, 4, 8⟩** (1er : 8, 2e : 4, 3e : 2, dernier : 1) :

- a : 2×4 + 1×1 + 1×1 + 2×8 = **26**
- b : 2×2 + 1×2 + 1×2 + 2×1 = **10**
- c : 2×8 + 1×8 + 1×4 + 2×2 = **32**
- d : 2×1 + 1×4 + 1×8 + 2×4 = **22**

**c est élu** ; ordre c > a > d > b, encore le même.

Ce vecteur n'est **pas** une transformation affine de Borda : il donne beaucoup plus de poids aux premières places (8 contre 4, l'écart double à chaque rang). Sur un autre profil, il peut changer le résultat. Comme tu l'as noté en TD : **les poids peuvent changer l'ordre**. Ce n'est pas le cas ici.

Remarque : ⟨20, 21, 22, 23⟩ est probablement ⟨2⁰, 2¹, 2², 2³⟩ = ⟨1, 2, 4, 8⟩ dont les exposants ont été perdus à l'affichage du sujet. Traite les deux, comme ici.

</details>

## 3 · STV

<details class="corr"><summary>Voir la correction</summary>

**Règle** (une seule place à pourvoir, c'est le vote alternatif / IRV) : on compte les premières places parmi les candidats restants ; si quelqu'un a la majorité absolue (plus de 3 voix sur 6), il est élu ; sinon on élimine le candidat qui a **le moins** de premières places et on reporte ses bulletins. Au plus m − 1 tours.

- **Tour 1** : a = 2, b = 0, c = 1 + 2 = 3, d = 1. Personne n'a plus de 3 voix. **b** (0 voix) est éliminé ; il n'était le premier de personne, rien ne change.
- **Tour 2** : a = 2, c = 3, d = 1. **d** est éliminé ; son votant (d c b a) reporte sur **c**.
- **Tour 3** : a = 2, c = **4** > 3. **c est élu.**

C'est exactement ton déroulé de TD (tour 1 : b part, tour 2 : d part, tour 3 : c gagne).

</details>

## Bilan

<details class="corr"><summary>Tableau récapitulatif et remarque sur Condorcet</summary>

| Méthode | Élu |
| --- | --- |
| Borda | c (13) |
| Scoring ⟨20, 21, 22, 23⟩ | c (133) |
| Scoring ⟨1, 2, 4, 8⟩ | c (32) |
| STV | c |
| Majoritaire simple | c (3 voix) |

Tout le monde élit c. Pourtant **c n'est pas gagnant de Condorcet** : c bat a (4-2) et b (6-0), mais c / d donne **3-3** (colonnes 1 et 2 contre colonnes 3 et 4). Il n'y a pas de gagnant de Condorcet au sens strict ; c est seulement gagnant de Condorcet **faible** (il ne perd aucun duel). Bon réflexe : vérifier les duels avant d'écrire « c est gagnant de Condorcet ».

</details>
