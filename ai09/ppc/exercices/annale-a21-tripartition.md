# Annale A21, exercice II : tripartition

Final RO06-AI09, automne 2021, 6 points. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction. Dans ce sujet, l'exercice Prolog était sur la **copie 2**.

## Énoncé

On veut résoudre le problème de tripartition suivant. Soit un ensemble I = {1, …, n} de n items. À chaque item i sont associés deux couples (ai, αi) et (bi, βi). On considère aussi un couple (α, β).

Il faut trouver une **tripartition {A, B, C}** qui maximise **Σ(i∈A) ai + Σ(i∈B) bi** et telle que **Σ(i∈A) αi ≤ α** et **Σ(i∈B) βi ≤ β**.

**Rappel** : une partition d'un ensemble S d'éléments est un ensemble {S1, S2, …, Sk} de sous-ensembles **non vides** de S, disjoints deux à deux et dont l'union est égale à S (tout élément de S est exactement dans un seul des sous-ensembles).

Exemple d'instance : n = 6, I = {1, 2, 3, 4, 5, 6}, α = 2, β = 3.

| i | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| ai | 5 | 3 | 4 | 2 | 8 | 7 |
| αi | 1 | 2 | 1 | 2 | 2 | 2 |
| bi | 5 | 6 | 5 | 6 | 5 | 5 |
| βi | 2 | 1 | 3 | 3 | 2 | 2 |

1. Trouver une solution de l'instance ci-dessus.
2. Expliquer en quelques lignes comment modéliser ce problème sous forme d'un CSP.
3. Proposer un programme en GNU-Prolog qui permet de résoudre l'instance ci-dessus.

## Question 1 : une solution

<details class="corr"><summary>Indice</summary>

Vois ça comme deux sacs à dos : A de capacité 2, B de capacité 3. C reçoit ce qui reste et ne rapporte rien. Remplis d'abord chaque sac au mieux, séparément.

</details>

<details class="corr"><summary>Voir la correction</summary>

**A = {1, 3}, B = {2, 6}, C = {4, 5}**, de valeur **20**.

- A : poids 1 + 1 = 2 ≤ 2, gain 5 + 4 = 9.
- B : poids 1 + 2 = 3 ≤ 3, gain 6 + 5 = 11.

**Elle est même optimale.** Avec une capacité de 2, A rapporte au mieux 9 : soit les items 1 et 3 (gain 9), soit un seul item (gain 8 au plus). Avec une capacité de 3, B rapporte au mieux 11 : l'item 2 et un item de poids 2 (gain 6 + 5). On ne peut donc pas dépasser 9 + 11 = 20.

</details>

## Question 2 : CSP

<details class="corr"><summary>Voir la correction</summary>

**Variables** : deux par item. **Ai = 1 si l'item i est dans A**, **Bi = 1 si l'item i est dans B**, 0 sinon. Si Ai = Bi = 0, l'item est dans C.

**Domaines** : {0, 1}.

**Contraintes** :

- un item est dans un seul sous-ensemble : **Ai + Bi ≤ 1** pour tout i ;
- capacité de A : Σ αi·Ai ≤ α, soit A1 + 2A2 + A3 + 2A4 + 2A5 + 2A6 ≤ 2 ;
- capacité de B : Σ βi·Bi ≤ β, soit 2B1 + B2 + 3B3 + 3B4 + 2B5 + 2B6 ≤ 3 ;
- sous-ensembles non vides : Σ Ai ≥ 1, Σ Bi ≥ 1, et Σ Ai + Σ Bi ≤ n − 1 pour qu'il reste un item dans C.

**Objectif** : maximiser Σ ai·Ai + Σ bi·Bi.

</details>

## Question 3 : programme

<details class="corr"><summary>Voir la correction</summary>

```prolog
% Annale A21 Ex II : tripartition {A, B, C}
% Ai = 1 si l'item i est dans A, Bi = 1 s'il est dans B ; sinon il est dans C
% Requête : ?- tripartition(LA, LB, Z).
tripartition([A1,A2,A3,A4,A5,A6], [B1,B2,B3,B4,B5,B6], Z) :-
    LA = [A1,A2,A3,A4,A5,A6],
    LB = [B1,B2,B3,B4,B5,B6],
    fd_domain(LA, 0, 1),
    fd_domain(LB, 0, 1),
    % chaque item est dans un seul sous-ensemble : pas à la fois dans A et dans B
    A1 + B1 #=< 1, A2 + B2 #=< 1, A3 + B3 #=< 1,
    A4 + B4 #=< 1, A5 + B5 #=< 1, A6 + B6 #=< 1,
    % capacités : alpha = 2 pour A, beta = 3 pour B
    A1 + 2*A2 + A3 + 2*A4 + 2*A5 + 2*A6 #=< 2,
    2*B1 + B2 + 3*B3 + 3*B4 + 2*B5 + 2*B6 #=< 3,
    % A, B et C non vides (définition d'une partition)
    A1 + A2 + A3 + A4 + A5 + A6 #>= 1,
    B1 + B2 + B3 + B4 + B5 + B6 #>= 1,
    A1+A2+A3+A4+A5+A6 + B1+B2+B3+B4+B5+B6 #=< 5,
    % objectif
    Z #= 5*A1 + 3*A2 + 4*A3 + 2*A4 + 8*A5 + 7*A6
       + 5*B1 + 6*B2 + 5*B3 + 6*B4 + 5*B5 + 5*B6,
    append(LA, LB, L),
    fd_maximize(fd_labeling(L), Z).
```

[Télécharger tripartition.pl](/ai09/ppc/prolog/tripartition.pl)

**Résultat** : `Z = 20`, avec deux solutions optimales :

| A | B | C | Valeur |
| --- | --- | --- | --- |
| {1, 3} | {2, 6} | {4, 5} | 9 + 11 = 20 |
| {1, 3} | {2, 5} | {4, 6} | 9 + 11 = 20 |

La requête affiche la première, puis la seconde si tu tapes `;`.

</details>

## À retenir

- Pour k sous-ensembles, k − 1 familles de variables 0/1 suffisent : le dernier est « tout le reste ».
- Le rappel de l'énoncé dit « non vides ». Écris ces contraintes, même si elles ne changent rien ici.
- On maximise : `fd_maximize`, pas `fd_minimize`.
