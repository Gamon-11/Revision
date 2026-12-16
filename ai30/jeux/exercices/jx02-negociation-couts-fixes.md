# Ex 2 : négociation alternée à coûts fixes (TD9, final A23)

Exercice 2, partie A, du TD9, que tu as traité en cours, puis l'exercice « négociation et primes » du final A23, qui applique la même induction arrière avec des euros.

## Énoncé (TD9)

A et B se partagent un gâteau de taille 1. A propose au tour 1, B au tour 2, A au tour 3, etc. L'offre o_t = (x, 1 − x) donne x à A. Le répondant accepte (fin du jeu) ou refuse et propose au tour suivant. En cas d'indifférence, il **accepte**.

Si o_t est acceptée : gA = x − (t − 1)·cA et gB = 1 − x − (t − 1)·cB, avec cA, cB > 0 et cA + cB < 1. Après le dernier tour, sans accord, personne ne reçoit le gâteau.

1. Analyse les jeux en 1, 2 et 3 tours en précisant les équilibres parfaits.
2. *(Pour aller plus loin)* Conjecture le résultat pour N tours.

## 1 tour

<details class="corr"><summary>Voir la correction</summary>

C'est un **ultimatum**. Si B refuse, il gagne 0. B accepte donc toute offre qui lui donne au moins 0 (indifférent, il accepte).

A propose **(1, 0)**, B accepte. Gains **(1, 0)**.

Dans tes notes : « 0 ≈ ε, c'est presque rien mais pas rien, donc B rationnel préfère presque rien à 0 ». Avec la règle de l'énoncé (indifférent ⇒ accepte), pas besoin de ε : A propose exactement 0.

</details>

## 2 tours

<details class="corr"><summary>Voir la correction</summary>

**Tour 2** (B propose, dernier tour) : ultimatum de B. B propose (0, 1), A accepte. Gains : gA = 0 − cA = −cA, gB = 1 − cB.

**Tour 1** (A propose) : B refusera si on lui offre moins que ce qu'il aura au tour 2, c'est-à-dire 1 − cB. A doit offrir 1 − x ≥ 1 − cB, soit x ≤ cB. A a intérêt à offrir le minimum : **x = cB**.

A propose **(cB, 1 − cB)**, B accepte. Gains **(cB, 1 − cB)**.

Interprétation : A ne garde que ce que coûterait à B un tour de plus. Si B est impatient (cB grand), A garde davantage.

</details>

## 3 tours

<details class="corr"><summary>Voir la correction</summary>

**Tour 3** (A, ultimatum) : A propose (1, 0), B accepte. Gains (1 − 2cA, −2cB).

**Tour 2** (B propose) : A accepte si x − cA ≥ 1 − 2cA, soit x ≥ 1 − cA. B offre le minimum : **(1 − cA, cA)**. Gains (1 − 2cA, cA − cB).

**Tour 1** (A propose) : B accepte si 1 − x ≥ ce qu'il aurait au tour 2, soit cA − cB. Deux cas :

- **cA < cB** (A plus patient) : cA − cB < 0, donc B accepte même 0. A propose **(1, 0)**. Gains **(1, 0)**.
- **cA ≥ cB** : il faut 1 − x ≥ cA − cB, soit x = 1 − (cA − cB). A propose **(1 + cB − cA, cA − cB)**. Gains **(1 + cB − cA, cA − cB)**.

Exemple numérique : cA = 0,4 et cB = 0,2 donne (0,8 ; 0,2) ; si au contraire cB > cA, A prend tout (tes notes : « si cB > cA, A est plus patient que B, A propose (1, 0) »).

**Équilibre parfait** : il est décrit par les offres et les seuils d'acceptation à **chaque** tour (pas seulement le tour 1) : « A propose (1 + cB − cA, cA − cB) au tour 1 et accepte au tour 2 toute offre x ≥ 1 − cA ; B accepte au tour 1 si 1 − x ≥ cA − cB, et propose (1 − cA, cA) au tour 2 ; au tour 3, A propose (1, 0) et B accepte tout ».

</details>

## N tours : conjecture

<details class="corr"><summary>Voir la correction</summary>

**Récurrence** : soit s_t la part que garde le proposant du tour t. s_N = 1 (ultimatum). Au tour t, le répondant R doit recevoir au moins ce qu'il aurait en proposant au tour t + 1, moins le coût d'un tour : max(0, s_{t+1} − c_R). Donc :

s_t = 1 − max(0, s_{t+1} − c_R).

Part de A au tour 1 (vérifié par calcul exact pour N jusqu'à 14 et des milliers de couples (cA, cB)) :

| | N impair (A a le dernier mot) | N = 2k pair (B a le dernier mot) |
| --- | --- | --- |
| cA < cB | **1** | min(1, k·cB − (k − 1)·cA) |
| cA > cB | max(cB, 1 − k·(cA − cB)) avec N = 2k + 1 | **cB** |
| cA = cB = c | 1 | c |

**Conclusion** : le **plus patient** (plus petit coût) gagne. Quand N grandit, A obtient tout le gâteau si cA < cB, et seulement cB si cA > cB : c'est le résultat de Rubinstein en horizon infini. L'accord a toujours lieu **au tour 1**, il n'y a jamais de perte de temps à l'équilibre.

</details>

## Annale A23 : négociation et primes

Hénoïk (H) et Sylvain (S) se partagent une prime de 100 €. H propose de garder s₁ et de laisser 100 − s₁ à S. Si S refuse, il propose à son tour de garder s₂ et de laisser 100 − s₂ à H, mais cette offre lui coûte 10 € : il ne touche que s₂ − 10. Si H refuse, il fait une dernière offre s₃ après avoir payé un coût c (il touche s₃ − c). Si aucune offre n'est acceptée, la prime va à Khaled. Les agents sont rationnels et acceptent s'ils sont indifférents.

Quel est le partage à l'équilibre si c = 0 ? c = 90 ? c = 10 ?

<details class="corr"><summary>Voir la correction</summary>

**Induction arrière, cas général.**

- **Tour 3** (H propose, dernier tour) : si S refuse, Khaled prend tout et S a 0. S accepte toute offre ≥ 0, donc H garde s₃ = 100 et touche **100 − c** ; S a 0.
- **Tour 2** (S propose) : H accepte si 100 − s₂ ≥ 100 − c, soit s₂ ≤ c. S propose s₂ = c et touche **c − 10**. Si c − 10 < 0, S n'a pas intérêt à faire une offre acceptée : il obtient au mieux 0 (en laissant aller au tour 3). Valeur de S au tour 2 : **max(0, c − 10)**. (Que S paie ou non les 10 € quand son offre est refusée ne change aucun des trois résultats ci-dessous.)
- **Tour 1** (H propose) : S accepte si 100 − s₁ ≥ max(0, c − 10). H propose s₁ = 100 − max(0, c − 10).

| c | Valeur de S s'il refuse | Partage au tour 1 (H, S) |
| --- | --- | --- |
| **0** | max(0, −10) = 0 | **(100, 0)** |
| **90** | 90 − 10 = 80 | **(20, 80)** |
| **10** | max(0, 0) = 0 | **(100, 0)** |

**Lecture** : c est le coût de patience de H. Avec c = 0 ou c = 10, la menace de S de faire une contre-offre ne vaut rien, et H prend tout. Avec c = 90, H perdrait presque tout s'il devait aller au tour 3, ce qui donne à S un fort pouvoir de négociation : S obtient 80. Dans tous les cas, l'accord est immédiat.

</details>
