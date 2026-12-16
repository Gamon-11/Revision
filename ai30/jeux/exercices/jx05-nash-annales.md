# Ex 5 : équilibres de Nash, les annales (A22, A23, A24)

Les exercices « forme normale » des finals A22, A23 et A24, plus le problème des marchands de glace (A22). Ce sont des points faciles si la méthode est propre : meilleures réponses, cases doublement soulignées, indifférence pour le mixte.

## Exercice 5.1 : bimatrice sans équilibre pur (final A22, ex. 4A)

| A \ B | G | D |
| --- | --- | --- |
| **H** | (3, 2) | (−1, 3) |
| **B** | (−1, 1) | (0, 0) |

1. Donne les meilleures réponses en stratégies pures, les équilibres de Nash purs et la dynamique de meilleure réponse.
2. Même chose en stratégies mixtes, avec un diagramme.

<details class="corr"><summary>Voir la correction</summary>

**1. Pur.**

- BR_A(G) = H (3 > −1) ; BR_A(D) = B (0 > −1).
- BR_B(H) = D (3 > 2) ; BR_B(B) = G (1 > 0).

Aucune case n'est doublement soulignée : **pas d'équilibre de Nash pur**.

**Dynamique de meilleure réponse** : chacun répond à tour de rôle à l'autre. (H, G) → B passe à D → (H, D) → A passe à B → (B, D) → B passe à G → (B, G) → A passe à H → (H, G). **Elle tourne en rond** sans converger.

**2. Mixte.** A joue H avec probabilité p, B joue G avec probabilité q.

- Gains espérés de A : H → 3q − (1 − q) = 4q − 1 ; B → −q. A préfère H ⟺ 4q − 1 > −q ⟺ **q > 1/5**.
- Gains espérés de B : G → 2p + (1 − p) = p + 1 ; D → 3p. B préfère G ⟺ p + 1 > 3p ⟺ **p < 1/2**.

Correspondances de meilleure réponse :

- BR_A(q) : p = 1 si q > 1/5, p = 0 si q < 1/5, p ∈ [0, 1] si q = 1/5 ;
- BR_B(p) : q = 1 si p < 1/2, q = 0 si p > 1/2, q ∈ [0, 1] si p = 1/2.

Diagramme : dans le carré (p en abscisse, q en ordonnée), BR_A est une marche horizontale à q = 1/5, BR_B une marche verticale à p = 1/2 ; elles se coupent en un seul point.

**Unique équilibre de Nash : (p, q) = (1/2, 1/5).** Gains espérés : A = −q = **−1/5**, B = 3p = **3/2**.

À retenir : la probabilité de A se calcule avec les gains de **B**, et inversement.

</details>

## Exercice 5.2 : la fureur de vivre (final A23)

Deux conducteurs foncent l'un vers l'autre. Celui qui ralentit (R) alors que l'autre maintient (M) perd la face : 0 pour lui, 4 pour l'autre. Les deux ralentissent : 2 chacun. Aucun ne ralentit : −2 chacun.

Joueurs, stratégies, forme normale, Nash purs et mixtes avec les meilleures réponses.

<details class="corr"><summary>Voir la correction</summary>

Joueurs {A, B} ; stratégies {R, M} pour chacun.

| A \ B | R | M |
| --- | --- | --- |
| **R** | (2, 2) | (0, 4) |
| **M** | (4, 0) | (−2, −2) |

**Pur** : BR(R) = M (4 > 2), BR(M) = R (0 > −2), pour chacun des deux. Équilibres : **(R, M) et (M, R)**. Chacun veut faire l'inverse de l'autre (jeu de la poule mouillée).

**Mixte** : l'adversaire ralentit avec probabilité q. R rapporte 2q ; M rapporte 4q − 2(1 − q) = 6q − 2. Indifférence : 2q = 6q − 2 ⟺ **q = 1/2**. BR : M si q > 1/2, R si q < 1/2, tout si q = 1/2.

Équilibres : (R, M), (M, R) et **le mixte où chacun ralentit avec probabilité 1/2**, de gain espéré 2 × 1/2 = **1** chacun. Dans le mixte, l'accident (M, M) arrive avec probabilité 1/4.

</details>

## Exercice 5.3 : fidélité conjugale (final A24)

| 1 \ 2 | Fidèle (F) | Infidèle (I) |
| --- | --- | --- |
| **F** | (3, 3) | (0, 3) |
| **I** | (4, 1) | (1, 1) |

1. et 2. Meilleures réponses de chaque agent.
3. Équilibres de Nash en stratégies pures.
4. Conclure.

<details class="corr"><summary>Voir la correction</summary>

**1.** Agent 1 : BR₁(F) = **I** (4 > 3) ; BR₁(I) = **I** (1 > 0). I est **strictement dominante** pour l'agent 1.

**2.** Agent 2 : BR₂(F) = **{F, I}** (3 = 3) ; BR₂(I) = **{F, I}** (1 = 1). L'agent 2 est **indifférent** : son gain ne dépend que de ce que fait l'agent 1.

**3.** Cases où chacun est en meilleure réponse : **(I, F) et (I, I)**, de gains (4, 1) et (1, 1).

**4. Conclusion** : (F, F) donne (3, 3), la meilleure somme (6), mais l'agent 1 a toujours intérêt à être infidèle : (F, F) n'est **pas un équilibre**. Comme dans le dilemme du prisonnier, l'intérêt individuel s'oppose à l'optimum collectif. (I, I) est même **Pareto-dominé** par (F, F). La fidélité n'est stable que si les gains changent, par exemple si l'infidélité est punie (jeu répété, engagement).

</details>

## Exercice 5.4 : les marchands de glace (final A22)

n marchands sur une plage de 1 km. Prix et qualité fixes, clients uniformément répartis, chacun achète au plus proche ; s'ils sont au même endroit, les ventes sont partagées.

1. Montre que pour n = 2, le seul équilibre de Nash place les deux marchands au milieu.
2. Pourquoi n'est-ce pas collectivement optimal pour les clients ?
3. *(Bonus)* Montre que pour n = 3, il n'y a pas d'équilibre de Nash.

<details class="corr"><summary>Voir la correction</summary>

**1.** Positions x ≤ y.

- **Si x < y** : le marchand de gauche vend x + (y − x)/2 = (x + y)/2, qui **augmente** quand x se rapproche de y. Il a intérêt à se rapprocher : pas d'équilibre.
- **Si x = y ≠ 1/2**, par exemple x = y < 1/2 : chacun vend 1/2. En se plaçant juste à droite, un marchand récupère presque 1 − x > 1/2 : pas d'équilibre.
- **Si x = y = 1/2** : chacun vend 1/2. En allant en z < 1/2, un marchand vend (z + 1/2)/2 < 1/2 ; idem à droite. Personne ne gagne à dévier : **équilibre**, et c'est le seul.

**2.** Au milieu, un client marche en moyenne **1/4 km**. Avec les marchands en 1/4 et 3/4, chacun vend toujours 1/2, mais la distance moyenne tombe à **1/8 km**. L'équilibre n'est donc pas optimal pour les clients. En politique, c'est la convergence des candidats vers l'électeur médian.

**3.** Le marchand **le plus à gauche** ne peut pas être seul : s'il l'était, ses ventes (x + y)/2 augmenteraient en se rapprochant de son voisin. Donc la position la plus à gauche est occupée par au moins 2 marchands, et de même la plus à droite. Avec 3 marchands, cela force les **trois au même point** a. Chacun vend alors 1/3, mais en se plaçant juste à côté, du côté le plus long, un marchand obtient presque max(a, 1 − a) ≥ 1/2 > 1/3. **Aucune configuration n'est un équilibre.**

</details>
