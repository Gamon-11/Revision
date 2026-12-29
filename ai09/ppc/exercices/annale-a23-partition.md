# Annale A23, exercice I : problème Partition

Final RO06-AI09, automne 2023, copie 1, 5 points. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction.

## Énoncé

On considère le problème Partition, dans lequel on dispose d'un ensemble d'objets A = {1, …, n} sachant qu'à chaque objet i ∈ A est associé un poids pi ∈ ℕ⁺.

On cherche un sous-ensemble A' ⊂ A tel que **Σ(i∈A') pi = Σ(i∈A\\A') pi**, c'est-à-dire à partitionner l'ensemble A en deux sous-ensembles A' et A\\A' tels que la somme des poids de l'un des sous-ensembles est égale à la somme des poids de l'autre.

Par exemple, on considère l'ensemble A = {0, 1, 2, 3, 4, 5} avec p0 = 3, p1 = p2 = p5 = 1, p3 = p4 = 2. Une solution de ce problème est A' = {1, 2, 4, 5} de poids 5, sachant que A\\A' = {0, 3} est aussi de poids 5.

1. Écrire un programme en GNU-Prolog d'en-tête « partition([P0, P1, P2, P3, P4, P5, P6, P7, P8, P9]) » permettant de résoudre le problème Partition, où P0, …, P9 représentent le poids de 10 objets {0, 1, …, 9}, et d'afficher les deux sous-ensembles A' et A\\A' et la somme de leurs poids.
2. Indiquer comment modifier le programme pour imposer que |A'| = |A\\A'|.
3. Indiquer comment modifier le programme pour trouver un ensemble A' de cardinal minimal.

## Question 1 : programme

<details class="corr"><summary>Indice</summary>

Une variable 0/1 par objet : est-il dans A' ? Si S est le poids de A', celui de l'autre ensemble est Total − S. L'égalité devient 2·S = Total.

Attention : dans l'en-tête, P0 à P9 sont des **données**. Les variables à chercher sont à l'intérieur du programme, et c'est pour ça qu'il faut un affichage.

</details>

<details class="corr"><summary>Voir la correction</summary>

**Variables** : Xi = 1 si l'objet i est dans A', 0 s'il est dans A\\A'.

**Domaines** : {0, 1}.

**Contrainte** : 2 · Σ pi·Xi = Σ pi.

Le fichier contient les trois questions. Pour la question 1, il faut `partition`, `afficher` et `ecrire`.

```prolog
% Annale A23 Ex I : partition en deux sous-ensembles de même poids
% Xi = 1 si l'objet i est dans A', 0 s'il est dans A\A'
% Requêtes : ?- partition([3,1,1,2,2,1,4,2,3,1]).          (question 1)
%            ?- partition_egale([3,1,1,2,2,1,4,2,3,1]).    (question 2)
%            ?- partition_min([3,1,1,2,2,1,4,2,3,1]).      (question 3)

% Question 1
partition([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,                      % poids(A') = poids(A\A')
    fd_labeling(L),
    afficher(L, S).

% Question 2 : on ajoute |A'| = |A\A'|, donc 5 objets de chaque côté
partition_egale([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,
    X0+X1+X2+X3+X4+X5+X6+X7+X8+X9 #= 5,
    fd_labeling(L),
    afficher(L, S).

% Question 3 : on minimise Card = |A'|
partition_min([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,
    Card #= X0+X1+X2+X3+X4+X5+X6+X7+X8+X9,
    fd_minimize(fd_labeling(L), Card),
    afficher(L, S).

% Affichage des deux sous-ensembles et de leur poids
afficher(L, S) :-
    write('A\'   = '), ecrire(L, 0, 1), write(' poids '), write(S), nl,
    write('A\\A\' = '), ecrire(L, 0, 0), write(' poids '), write(S), nl.

% ecrire(L, I, V) : écrit les indices (à partir de I) des variables égales à V
ecrire([], _, _).
ecrire([V|L], I, V) :- !, write(I), write(' '), I1 is I+1, ecrire(L, I1, V).
ecrire([_|L], I, V) :- I1 is I+1, ecrire(L, I1, V).
```

[Télécharger partition.pl](/ai09/ppc/prolog/partition.pl)

**Résultat** avec les poids `[3,1,1,2,2,1,4,2,3,1]` (total 20, exemple choisi pour ce corrigé) :

```
A'   = 6 7 8 9  poids 10
A\A' = 0 1 2 3 4 5  poids 10
```

**L'exemple du sujet** n'a que 6 objets : complète avec des poids nuls, `partition([3,1,1,2,2,1,0,0,0,0])`. Prolog trouve d'abord A' = {3, 4, 5} de poids 5. C'est une autre solution que celle du sujet, tout aussi valable.

**Si le total est impair**, `2*S #= Total` est impossible et Prolog répond `no`, ce qui est la bonne réponse.

</details>

## Question 2 : même cardinal

<details class="corr"><summary>Voir la correction</summary>

Il y a 10 objets, donc chaque côté en a 5. On ajoute **une seule contrainte** avant `fd_labeling` :

```prolog
    X0+X1+X2+X3+X4+X5+X6+X7+X8+X9 #= 5,
```

On peut aussi écrire `fd_exactly(5, L, 1)`.

**Résultat** sur le même exemple : A' = {4, 5, 6, 7, 9} et l'autre ensemble {0, 1, 2, 3, 8}, tous les deux de poids 10.

</details>

## Question 3 : cardinal minimal

<details class="corr"><summary>Voir la correction</summary>

On définit le cardinal de A' et on remplace `fd_labeling(L)` par une minimisation :

```prolog
    Card #= X0+X1+X2+X3+X4+X5+X6+X7+X8+X9,
    fd_minimize(fd_labeling(L), Card),
```

**Résultat** sur le même exemple : A' = {0, 6, 8}, de poids 3 + 4 + 3 = 10, donc 3 objets. Deux objets ne suffisent pas : les deux plus lourds font 4 + 3 = 7.

</details>

## À retenir

- `Total is P0+…+P9` marche parce que les poids sont connus à l'appel. Pour S, qui dépend des Xi, il faut `#=`.
- Les questions 2 et 3 demandent seulement la modification : donne la ligne à ajouter ou à remplacer, pas tout le programme.
- L'affichage est demandé dans l'énoncé, donc il rapporte des points. Un parcours récursif de la liste suffit.
