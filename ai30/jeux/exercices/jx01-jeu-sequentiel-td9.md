# Ex 1 : jeu séquentiel, équilibres de Nash et équilibre parfait (TD9)

Exercice 1 du TD9, puis le jeu séquentiel du final A22, construit sur le même modèle. On passe d'un arbre à sa forme normale, on cherche tous les équilibres de Nash, et on voit pourquoi un seul est « parfait ».

## Énoncé (TD9)

Deux joueurs I et II.

- I choisit **A** ou **B**.
- Après A, II choisit **a** ou **b**. Après b, le jeu s'arrête : gains **(5, 5)**. Après a, I choisit **C** (gains **(1, 0)**) ou **D** (gains **(2, 10)**).
- Après B, II choisit **c** (gains **(8, 3)**) ou **d** (gains **(3, 8)**).

Les gains sont notés (gain de I, gain de II).

```
                    I
            A /           \ B
            II              II
         a /  \ b        c /  \ d
          I   (5,5)    (8,3)  (3,8)
       C / \ D
    (1,0)  (2,10)
```

1. Énumère toutes les stratégies pures de chaque joueur.
2. Représente le jeu sous forme normale (bimatrice).
3. Donne les meilleures réponses de chaque joueur, puis tous les équilibres de Nash en stratégies pures et leur valeur.
4. Donne tous les équilibres parfaits en sous-jeu en stratégies pures et leur valeur. Commente.

## 1 · Stratégies pures

<details class="corr"><summary>Voir la correction</summary>

Une stratégie pure donne un choix à **chaque nœud** du joueur.

- **I** a deux nœuds (la racine, et le nœud après (A, a)) : 2 × 2 = **4 stratégies** : AC, AD, BC, BD. Dans BC et BD, le second choix ne sera jamais utilisé, mais il fait partie de la stratégie.
- **II** a deux nœuds (après A, après B) : **4 stratégies** : ac, ad, bc, bd (la 1re lettre est le choix après A, la 2e après B).

</details>

## 2 · Forme normale

<details class="corr"><summary>Voir la correction</summary>

Pour chaque couple de stratégies, on suit le chemin dans l'arbre :

| I \ II | ac | ad | bc | bd |
| --- | --- | --- | --- | --- |
| **AC** | (1, 0) | (1, 0) | (5, 5) | (5, 5) |
| **AD** | (2, 10) | (2, 10) | (5, 5) | (5, 5) |
| **BC** | (8, 3) | (3, 8) | (8, 3) | (3, 8) |
| **BD** | (8, 3) | (3, 8) | (8, 3) | (3, 8) |

Les lignes BC et BD sont identiques : après B, le choix C/D n'est jamais atteint.

</details>

## 3 · Meilleures réponses et équilibres de Nash

<details class="corr"><summary>Voir la correction</summary>

**Meilleures réponses de I** (meilleur gain de I dans chaque colonne) :

| II joue | ac | ad | bc | bd |
| --- | --- | --- | --- | --- |
| BR_I | BC, BD (8) | BC, BD (3) | BC, BD (8) | **AC, AD** (5) |

**Meilleures réponses de II** (meilleur gain de II dans chaque ligne) :

| I joue | AC | AD | BC | BD |
| --- | --- | --- | --- | --- |
| BR_II | bc, bd (5) | ac, ad (10) | ad, bd (8) | ad, bd (8) |

Un équilibre de Nash est une case où chacun est en meilleure réponse :

| Équilibre | Chemin joué | Valeur |
| --- | --- | --- |
| **(AC, bd)** | A puis b | **(5, 5)** |
| **(BC, ad)** | B puis d | **(3, 8)** |
| **(BD, ad)** | B puis d | **(3, 8)** |

Vérification de (AC, bd) : contre bd, I gagne 5 avec A (b) et 3 avec B (d), donc A est optimal ; contre AC, II gagne 0 avec a (I jouerait C) et 5 avec b, donc b est optimal.

</details>

## 4 · Équilibre parfait en sous-jeu

<details class="corr"><summary>Voir la correction</summary>

**Induction arrière** :

1. Nœud de I après (A, a) : C donne 1, D donne **2** → I joue **D**. Le nœud vaut (2, 10).
2. Nœud de II après A : a mène à (2, 10), b à (5, 5) → II joue **a** (10 > 5). Le nœud vaut (2, 10).
3. Nœud de II après B : c donne 3, d donne **8** → II joue **d**. Le nœud vaut (3, 8).
4. Racine : A donne 2, B donne **3** → I joue **B**.

**Unique SPE : (BD, ad), de valeur (3, 8).**

**Commentaire** :

- **(AC, bd)** est un Nash mais **pas parfait** : II joue b parce que I « menace » de jouer C. Or si le nœud était atteint, I jouerait D (2 > 1). La menace n'est **pas crédible**. C'est pourtant l'équilibre que I préfère (5 au lieu de 3) : I aimerait pouvoir s'engager à jouer C.
- **(BC, ad)** donne le même chemin que le SPE, mais prévoit C dans le sous-jeu après (A, a), où ce n'est pas optimal : il n'induit pas un Nash dans ce sous-jeu.
- Sommes des gains : (2, 10) donne 12, (3, 8) et (8, 3) donnent 11, (5, 5) donne 10. L'optimum utilitariste est (2, 10), que le SPE n'atteint pas : I préfère dévier vers B (3 > 2). Le SPE (3, 8) reste Pareto-optimal (aucune issue n'améliore les deux joueurs à la fois).

</details>

## Pour aller plus loin : le jeu séquentiel du final A22

Joueurs 1 et 2. Le joueur 1 choisit **A** ou **B**. Après A, le joueur 2 choisit **C** (gains (3, 8)) ou **D** (gains (8, 3)). Après B, le joueur 2 choisit **E** (gains (5, 5)) ou **F** ; après F, le joueur 1 choisit **G** (gains (2, 10)) ou **H** (gains (1, 0)).

1. Calcule un équilibre parfait en sous-jeu et les gains obtenus.
2. Quelle est la meilleure réponse du joueur 2 à la stratégie (B, H) du joueur 1 ? Montre qu'on aboutit à un équilibre de Nash. Précise les gains.
3. Discute.

<details class="corr"><summary>Voir la correction</summary>

**1. Induction arrière.** Après F, le joueur 1 choisit G (2 > 1). Après B, le joueur 2 compare E (5) et F → G (10) : il joue **F**. Après A, le joueur 2 joue **C** (8 > 3). À la racine, le joueur 1 compare A → (3, 8) et B → (2, 10) : il joue **A**.

SPE : **1 joue (A, G), 2 joue (C, F)**. Gains **(3, 8)**.

**2.** Si le joueur 1 joue (B, H), après B le joueur 2 compare E (5) et F → H (0) : il joue **E**. Après A (nœud non atteint), il est indifférent. Ses meilleures réponses sont **(C, E) et (D, E)**.

- Avec (C, E) : le joueur 1 compare A → (3, 8) et B → E → (5, 5). B est optimal, et H n'est jamais atteint. **((B, H), (C, E)) est un équilibre de Nash**, de gains **(5, 5)**.
- Avec (D, E), le joueur 1 dévierait vers A (8 > 5) : ce n'est pas un équilibre.

**3. Discussion.** Le Nash ((B, H), (C, E)) rapporte plus au joueur 1 (5 contre 3), mais il repose sur la **menace non crédible** H : si F était joué, le joueur 1 aurait intérêt à jouer G (2 > 1). Le joueur 2, s'il est rationnel et sait que 1 l'est, ne croit pas à la menace. L'équilibre parfait élimine ces équilibres. C'est le même phénomène que (AC, bd) dans le TD9.

</details>
