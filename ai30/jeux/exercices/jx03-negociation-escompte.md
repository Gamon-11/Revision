# Ex 3 : négociation avec taux d'escompte (TD9)

Exercice 2, parties B et C, du TD9 : le même partage du gâteau, mais le temps fait fondre le gâteau au lieu de coûter un montant fixe. On termine par la démonstration par récurrence demandée en C, qui donne le célèbre partage de Rubinstein 1/(1 + δ).

## Énoncé

Mêmes règles qu'à l'[Ex 2](/fiche.html?src=%2Fai30%2Fjeux%2Fexercices%2Fjx02-negociation-couts-fixes.md) (A propose aux tours impairs, B aux tours pairs, indifférent ⇒ accepte). Si l'offre o_t = (x, 1 − x) est acceptée :

gA = x·δ^(t−1), gB = (1 − x)·δ^(t−1), avec δ ∈ ]0, 1[ commun aux deux joueurs.

Cela revient à multiplier la taille du gâteau par δ à chaque tour.

1. Analyse les jeux en 1, 2 et 3 tours en précisant les équilibres parfaits.
2. Conjecture les équilibres parfaits et leur valeur pour N tours. Prouve la conjecture par récurrence.

## 1 tour

<details class="corr"><summary>Voir la correction</summary>

Ultimatum : B a 0 s'il refuse, donc il accepte tout. A propose **(1, 0)**. Gains **(1, 0)**.

</details>

## 2 tours

<details class="corr"><summary>Voir la correction</summary>

**Tour 2** (B, ultimatum) : B propose (0, 1), A accepte. Gains (0, δ).

**Tour 1** (A) : B accepte si 1 − x ≥ δ. A propose le minimum : 1 − x = δ, soit **(1 − δ, δ)**. Gains **(1 − δ, δ)**.

</details>

## 3 tours

<details class="corr"><summary>Voir la correction</summary>

**Tour 3** (A, ultimatum) : A propose (1, 0). Gains (δ², 0).

**Tour 2** (B) : A accepte si δ·x ≥ δ², soit x ≥ δ. B propose **(δ, 1 − δ)**. Gains (δ², δ − δ²).

**Tour 1** (A) : B accepte si 1 − x ≥ δ − δ², soit x ≤ 1 − δ + δ². A propose **(1 − δ + δ², δ − δ²)**, accepté. Gains **(1 − δ + δ², δ − δ²)**.

C'est exactement le résultat de tes notes. Exemple : δ = 0,9 donne (0,91 ; 0,09) en 3 tours, contre (0,1 ; 0,9) en 2 tours. Celui qui a le dernier mot est avantagé, mais de moins en moins quand le nombre de tours augmente.

</details>

## N tours : conjecture et preuve

<details class="corr"><summary>Voir la correction</summary>

**Observation** : part de A au tour 1 : 1, puis 1 − δ, puis 1 − δ + δ². On conjecture :

x_N = 1 − δ + δ² − … + (−δ)^(N−1) = **(1 − (−δ)^N) / (1 + δ)**.

**Lemme (structure du jeu)** : un jeu à N + 1 tours commençant par A est, à partir du tour 2, un jeu à N tours commençant par **B**, avec un gâteau de taille δ. Par symétrie, au tour 2, B garderait la part x_N d'un gâteau de taille δ, et A recevrait δ·(1 − x_N).

**Preuve par récurrence sur N** de : « dans le jeu à N tours, l'unique équilibre parfait donne la part x_N au premier proposant, et l'accord a lieu au tour 1 ».

- **Initialisation** (N = 1) : ultimatum, x₁ = 1 = (1 + δ)/(1 + δ). ✓
- **Hérédité** : supposons le résultat vrai pour N. Dans le jeu à N + 1 tours, si B refuse au tour 1, le sous-jeu qui commence au tour 2 est un jeu à N tours où B propose, sur un gâteau de taille δ. Par hypothèse de récurrence, B y obtient δ·x_N. Au tour 1, B accepte si et seulement si 1 − x ≥ δ·x_N. A offre le minimum, donc :

x_{N+1} = 1 − δ·x_N = 1 − δ·(1 − (−δ)^N)/(1 + δ) = (1 + δ − δ + δ·(−δ)^N)/(1 + δ) = **(1 − (−δ)^(N+1))/(1 + δ)**. ✓

**Équilibre parfait** : au tour t, le proposant offre au répondant exactement δ fois ce que le répondant garderait au tour suivant ; le répondant accepte toute offre au moins égale. L'accord a lieu au tour 1, avec la valeur (x_N, 1 − x_N).

**Limite (horizon infini)** : (−δ)^N → 0 car δ < 1, donc :

x_∞ = **1/(1 + δ)** pour A et **δ/(1 + δ)** pour B.

**Commentaire** :

- A, qui propose en premier, a un **avantage** : 1/(1 + δ) > 1/2.
- Plus les joueurs sont **patients** (δ → 1), plus le partage tend vers **(1/2, 1/2)**.
- Plus ils sont impatients (δ → 0), plus A prend tout (ultimatum).
- L'accord est **immédiat** : il n'y a pas de gaspillage à l'équilibre.

</details>
