# Mémo : jeux coopératifs et indices de pouvoir

Le cours sur les jeux coopératifs (contribution marginale, Banzhaf, Shapley) et la première partie du TD10, sur une page. À recopier sur la feuille A4.

## Vocabulaire

| Terme | Définition à écrire |
| --- | --- |
| Jeu coopératif (N, v) | N ensemble de n joueurs, v : 2^N → ℝ la **fonction caractéristique** (utilité de chaque coalition), avec v(∅) = 0. |
| Jeu simple | v(C) ∈ {0, 1} : 1 si la coalition est **gagnante** (assez de voix), 0 sinon. Monotone : si C gagne, toute coalition qui contient C gagne. |
| Jeu de vote pondéré [q ; w₁, …, wₙ] | C gagne ⟺ Σ_{i∈C} wᵢ ≥ q (q = quota). Exemple : traité de Rome [12 ; 4, 4, 4, 2, 2, 1]. |
| Coalition gagnante minimale | Gagnante, mais plus aucune de ses sous-coalitions ne gagne. |
| Contribution marginale | v(C ∪ {i}) − v(C) : ce que i apporte en rejoignant C. Dans un jeu simple, vaut 1 si i est **pivot** (C perd, C ∪ {i} gagne). |
| Dictateur | {i} gagne et toute coalition gagnante contient i. |
| Joueur avec veto | Appartient à **toutes** les coalitions gagnantes (sans être forcément dictateur). |
| Joueur nul | v(C ∪ {i}) = v(C) pour toute C : il n'est jamais pivot. |

## Les deux indices

| Indice | Formule | Idée |
| --- | --- | --- |
| **Banzhaf** (1965) | β_i = 1/2^(n−1) · Σ_{C ⊆ N∖{i}} (v(C ∪ {i}) − v(C)) | Les 2^(n−1) coalitions sans i sont **équiprobables**. Dans un jeu simple : nombre de coalitions où i est pivot, divisé par 2^(n−1). |
| **Shapley** (1953) | φ_i = 1/n! · Σ_{C ⊆ N∖{i}} \|C\|! · (n − \|C\| − 1)! · (v(C ∪ {i}) − v(C)) | Les n! **ordres d'arrivée** sont équiprobables ; \|C\|!·(n−\|C\|−1)! = nombre d'ordres où exactement C arrive avant i. Dans un jeu simple : proportion des ordres où i est pivot (Shapley-Shubik). |

**Outils graphiques (demandés en A22, A23, A24)** :

- **Treillis** des coalitions (∅ en bas, N en haut, 2^n nœuds) pour **Banzhaf** : on étiquette chaque arête C → C ∪ {i} par la contribution marginale de i et on fait la moyenne, pour chaque i, sur ses 2^(n−1) arêtes.
- **Arbre** des ordres d'arrivée (n! feuilles) pour **Shapley** : chaque chemin racine → feuille est un ordre ; on note qui est pivot et on fait la moyenne sur les n! chemins.

## Propriétés à démontrer

| Propriété | Shapley | Banzhaf |
| --- | --- | --- |
| **Efficacité** : Σ_i valeur_i = v(N) | **Oui** (sur chaque ordre, les contributions s'additionnent en v(N)) | **Non** en général (Rome : 21/16 ≠ 1) |
| **Symétrie** : i et j interchangeables ⇒ même valeur | Oui | Oui |
| **Joueur nul** : valeur 0 | Oui | Oui |
| **Additivité** : φ(v₁ + v₂) = φ(v₁) + φ(v₂) | Oui | Oui |

Shapley est l'**unique** valeur qui vérifie efficacité, symétrie, joueur nul et additivité. On peut normaliser Banzhaf (diviser par la somme) pour qu'il somme à 1, mais ce n'est plus la formule du cours.

## Pièges de rédaction

- **Poids ≠ pouvoir** : Rome donne 1 voix au Luxembourg mais 0 pouvoir ; à l'Assemblée, trois blocs de 19, 16 et 14 sièges ont exactement le même pouvoir.
- Vérifier la **somme** : Shapley doit sommer à v(N) (1 dans un jeu simple). Pour Banzhaf, annoncer si l'indice est brut ou normalisé.
- Le quota : « plus de la moitié » de 8 parts, c'est **≥ 5** ; « au moins 12 voix », c'est ≥ 12.
- Dans la formule de Shapley, n − \|C\| − 1 compte les joueurs qui arrivent **après** i.

## Questions de cours

<details class="corr"><summary>1. Que mesure un indice de pouvoir ?</summary>

La capacité d'un joueur à **faire basculer** une décision : être celui dont l'arrivée transforme une coalition perdante en coalition gagnante. Il ne mesure pas son poids (nombre de voix). Banzhaf et Shapley répartissent le « mérite » de la coalition selon les contributions marginales, avec deux hypothèses différentes sur la façon dont les coalitions se forment (coalitions équiprobables ou ordres d'arrivée équiprobables).

</details>

<details class="corr"><summary>2. Pourquoi Banzhaf et Shapley diffèrent-ils ?</summary>

Ils pondèrent différemment les coalitions : Banzhaf donne le même poids 1/2^(n−1) à toutes les coalitions sans i, Shapley donne plus de poids aux coalitions très petites et très grandes (le coefficient \|C\|!(n−\|C\|−1)!/n! vaut 1/n pour C = ∅). Conséquences : Shapley est efficace (somme = v(N)), Banzhaf non. Dans les jeux simples, ils classent souvent les joueurs dans le même ordre, mais pas avec les mêmes valeurs.

</details>

<details class="corr"><summary>3. Démontrer que Shapley est efficace</summary>

Pour un ordre d'arrivée fixé π = (i₁, …, iₙ), les contributions marginales s'additionnent en télescopant : [v({i₁}) − v(∅)] + [v({i₁, i₂}) − v({i₁})] + … + [v(N) − v(N ∖ {iₙ})] = v(N) − v(∅) = v(N). φ_i est la moyenne sur les n! ordres de la contribution de i ; en sommant sur i puis en échangeant les sommes, Σ_i φ_i = moyenne sur les ordres de v(N) = v(N).

</details>
