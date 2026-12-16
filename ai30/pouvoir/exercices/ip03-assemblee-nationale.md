# Ex 3 : qui a le pouvoir dans l'assemblée ?

L'exemple du cours que tu as annoté (« ici pour gagner il faut la majorité, donc 0 : coalition insuffisante, 1 : coalition suffisante »), traité jusqu'au bout. Le résultat est le meilleur argument pour la phrase « le poids n'est pas le pouvoir ».

## Énoncé

| Coalition de départ | Taille |
| --- | --- |
| NFP | 19 |
| SC | 16 |
| RN + UDR | 14 |
| LR | 5 |
| OM | 2 |
| NI | 1 |
| **Majorité** | **29** |

1. Modélise la situation comme un jeu coopératif simple.
2. Donne les coalitions gagnantes minimales.
3. Calcule les indices de Shapley et de Banzhaf. Commente.

## Correction

<details class="corr"><summary>1. Modélisation</summary>

N = {NFP, SC, RN, LR, OM, NI}, total 57 sièges. Jeu de vote pondéré **[29 ; 19, 16, 14, 5, 2, 1]** :

v(C) = 1 si la coalition a au moins 29 sièges (coalition suffisante), 0 sinon (insuffisante).

</details>

<details class="corr"><summary>2. Coalitions gagnantes minimales</summary>

- Deux grands blocs suffisent : NFP + SC = 35, NFP + RN = 33, SC + RN = 30. Ce sont **3 coalitions gagnantes minimales**.
- Un grand bloc avec tous les petits ne suffit jamais : 19 + 5 + 2 + 1 = **27 < 29**.

Donc une coalition gagne **si et seulement si elle contient au moins deux des trois grands blocs**. Les sièges de LR, OM et NI ne changent jamais le résultat.

</details>

<details class="corr"><summary>3. Shapley, Banzhaf et commentaire</summary>

LR, OM et NI sont des **joueurs nuls** : ajouter l'un d'eux ne change jamais le nombre de grands blocs. Leur valeur est **0** pour les deux indices.

Les trois grands blocs sont **symétriques** (le jeu ne dépend que du nombre de grands blocs présents). Shapley est efficace, donc φ = **1/3** chacun.

Banzhaf : NFP est pivot quand exactement un des deux autres grands est présent (2 choix), quels que soient les petits (2³ = 8 choix) : 16 coalitions sur 2⁵ = 32, β = **1/2** pour chaque grand bloc. Normalisé : 1/3.

| Groupe | Sièges | Part des sièges | Shapley | Banzhaf |
| --- | --- | --- | --- | --- |
| NFP | 19 | 33 % | 1/3 | 1/2 |
| SC | 16 | 28 % | 1/3 | 1/2 |
| RN + UDR | 14 | 25 % | 1/3 | 1/2 |
| LR, OM, NI | 5, 2, 1 | 14 % | 0 | 0 |

**Commentaire** : avec 14 sièges, RN + UDR a **exactement le même pouvoir** que le NFP et ses 19 sièges. LR, avec 5 sièges, n'en a aucun. Le pouvoir dépend des coalitions qu'on peut faire basculer, pas du nombre de sièges.

</details>
