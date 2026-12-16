# Ex 1 : paires critiques et dynamique libre

L'exemple de la diapo 4 du chapitre 8, que tu as annoté en cours, puis un contre-exemple qui montre que la dynamique libre peut tourner en rond (diapo 5 : « malheureusement, il ne termine pas toujours »).

## Énoncé

Trois agents A, B, C et trois agents 1, 2, 3. Préférences (de la plus à la moins préférée) :

| ≻A | ≻B | ≻C | | ≻1 | ≻2 | ≻3 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | | C | A | C |
| 3 | 2 | 1 | | A | B | B |
| 2 | 3 | 3 | | B | C | A |

Appariement de départ (les flèches de la diapo) : C₀ = {(A, 3), (B, 1), (C, 2)}.

1. C₀ est-il un appariement parfait ? Est-il stable ?
2. Applique la dynamique libre à partir de C₀ en détaillant chaque paire critique.
3. Vérifie que l'appariement final est stable.

## 1 · C₀ est-il stable ?

<details class="corr"><summary>Voir la correction</summary>

C₀ est **parfait** : chaque agent apparaît dans exactement un couple.

On cherche une paire critique en parcourant, pour chaque lettre, les chiffres qu'elle préfère à son partenaire :

- A est avec 3 et préfère 1 : **1 ≻A 3**. 1 est avec B, et **A ≻1 B**. **(A, 1) est critique.**
- B est avec 1, son premier choix : rien à chercher.
- C est avec 2, son premier choix : rien à chercher.

**C₀ est instable** : (A, 1) est la seule paire critique.

</details>

## 2 · Dynamique libre

<details class="corr"><summary>Voir la correction</summary>

Règle : pour une paire critique (a, b), on forme (a, b) et on apparie les deux ex-partenaires entre eux.

| Étape | Appariement | Paire critique | Justification |
| --- | --- | --- | --- |
| 0 | (A, 3) (B, 1) (C, 2) | **(A, 1)** | 1 ≻A 3 et A ≻1 B |
| 1 | (A, 1) (B, 3) (C, 2) | **(B, 2)** | 2 ≻B 3 et B ≻2 C |
| 2 | (A, 1) (B, 2) (C, 3) | **(C, 1)** | 1 ≻C 3 et C ≻1 A |
| 3 | (A, 3) (B, 2) (C, 1) | aucune | voir question 3 |

À chaque étape il n'y avait qu'une seule paire critique, donc la dynamique est ici entièrement déterminée et **termine en 3 échanges**.

</details>

## 3 · Stabilité du résultat

<details class="corr"><summary>Voir la correction</summary>

C = {(A, 3), (B, 2), (C, 1)}. On teste toutes les paires possibles :

- A préfère 1 à 3, mais 1 est avec C et **C ≻1 A** : pas critique.
- B préfère 1 à 2, mais 1 est avec C et **C ≻1 B** : pas critique.
- C est avec 1 et préfère 2, mais 2 est avec B et **B ≻2 C** : pas critique.

Aucune paire critique : **C est stable**. C'est d'ailleurs l'appariement que donne l'acceptation différée quand les lettres proposent ([Ex 2](/fiche.html?src=%2Fai30%2Fappariements%2Fexercices%2Fap02-gale-shapley-cours.md)).

</details>

## 4 · Pour aller plus loin : la dynamique peut boucler

Autres préférences :

| ≻A | ≻B | ≻C | | ≻1 | ≻2 | ≻3 |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 1 | 3 | | C | A | B |
| 3 | 3 | 1 | | B | B | C |
| 1 | 2 | 2 | | A | C | A |

Partant de {(A, 1), (B, 2), (C, 3)}, montre qu'un choix malheureux des paires critiques ramène à l'appariement de départ.

<details class="corr"><summary>Voir la correction</summary>

| Étape | Appariement | Paire critique choisie | Justification |
| --- | --- | --- | --- |
| 0 | (A, 1) (B, 2) (C, 3) | (B, 3) | 3 ≻B 2 et B ≻3 C |
| 1 | (A, 1) (B, 3) (C, 2) | (B, 1) | 1 ≻B 3 et B ≻1 A |
| 2 | (A, 3) (B, 1) (C, 2) | (C, 1) | 1 ≻C 2 et C ≻1 B |
| 3 | (A, 3) (B, 2) (C, 1) | (C, 3) | 3 ≻C 1 et C ≻3 A |
| 4 | (A, 1) (B, 2) (C, 3) | … | on est revenu au départ |

Chaque échange est légitime, mais on tourne en rond indéfiniment. Il existe pourtant deux appariements stables ({(A, 2), (B, 1), (C, 3)} et {(A, 2), (B, 3), (C, 1)}) : à l'étape 0, choisir la paire critique (A, 2) y menait directement.

**Conclusion** : la dynamique libre n'est pas un algorithme, car le choix de la paire critique n'est pas spécifié et la terminaison n'est pas garantie. D'où l'acceptation différée.

</details>
