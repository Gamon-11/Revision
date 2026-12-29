# Annales P18 et A18 : couverture de sommets

Final AI09 de juin 2018 (exercice 1) et final RO06 d'automne 2018 (exercice I), 5 points. **L'énoncé est identique dans les deux sujets.** Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction.

## Énoncé

**Définition** : soit G = (X, E) un graphe quelconque non orienté. On dit qu'un sous-ensemble S de sommets de X **couvre une arête** [u, v] si u ∈ S ou v ∈ S (ou les deux). L'ensemble S est une **couverture de G** si chaque arête de G est couverte par S. Une couverture est dite de **cardinal minimal** s'il n'existe pas de couverture de plus petit cardinal.

On veut trouver une couverture de cardinal minimal pour le graphe suivant : X = {1, 2, 3, 4, 5} et E = {(1,2), (1,4), (2,3), (2,4), (2,5), (3,4), (4,5)}.

<svg viewBox="0 0 260 160" role="img" aria-label="Graphe à 5 sommets et 7 arêtes" style="max-width:300px;width:100%;display:block;margin:1em auto;font-family:inherit">
<g stroke="currentColor" stroke-width="2"><line x1="30" y1="30" x2="130" y2="30"/><line x1="30" y1="30" x2="130" y2="130"/><line x1="130" y1="30" x2="30" y2="130"/><line x1="130" y1="30" x2="130" y2="130"/><line x1="130" y1="30" x2="230" y2="130"/><line x1="30" y1="130" x2="130" y2="130"/><line x1="130" y1="130" x2="230" y2="130"/></g>
<circle cx="30" cy="30" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="30" y="36" fill="#111" font-size="18" text-anchor="middle">1</text>
<circle cx="130" cy="30" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="130" y="36" fill="#111" font-size="18" text-anchor="middle">2</text>
<circle cx="30" cy="130" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="30" y="136" fill="#111" font-size="18" text-anchor="middle">3</text>
<circle cx="130" cy="130" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="130" y="136" fill="#111" font-size="18" text-anchor="middle">4</text>
<circle cx="230" cy="130" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="230" y="136" fill="#111" font-size="18" text-anchor="middle">5</text>
</svg>

1. Trouver une solution optimale de l'instance ci-dessus.
2. Expliquer en quelques lignes comment modéliser ce problème sous forme d'un CSP.
3. Proposer un programme en GNU-Prolog qui permet de résoudre l'instance ci-dessus.

## Question 1 : solution optimale

<details class="corr"><summary>Indice</summary>

Regarde les sommets de plus grand degré. Pour prouver l'optimalité, cherche un triangle.

</details>

<details class="corr"><summary>Voir la correction</summary>

**S = {2, 4}**, de cardinal 2.

<svg viewBox="0 0 260 160" role="img" aria-label="Couverture optimale : sommets 2 et 4" style="max-width:300px;width:100%;display:block;margin:1em auto;font-family:inherit">
<g stroke="currentColor" stroke-width="2"><line x1="30" y1="30" x2="130" y2="30"/><line x1="30" y1="30" x2="130" y2="130"/><line x1="130" y1="30" x2="30" y2="130"/><line x1="130" y1="30" x2="130" y2="130"/><line x1="130" y1="30" x2="230" y2="130"/><line x1="30" y1="130" x2="130" y2="130"/><line x1="130" y1="130" x2="230" y2="130"/></g>
<circle cx="30" cy="30" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="30" y="36" fill="#111" font-size="18" text-anchor="middle">1</text>
<circle cx="130" cy="30" r="20" fill="#1f5fd1" stroke="#1f5fd1" stroke-width="2"/><text x="130" y="36" fill="#fff" font-size="18" text-anchor="middle">2</text>
<circle cx="30" cy="130" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="30" y="136" fill="#111" font-size="18" text-anchor="middle">3</text>
<circle cx="130" cy="130" r="20" fill="#1f5fd1" stroke="#1f5fd1" stroke-width="2"/><text x="130" y="136" fill="#fff" font-size="18" text-anchor="middle">4</text>
<circle cx="230" cy="130" r="20" fill="#fff" stroke="#444" stroke-width="2"/><text x="230" y="136" fill="#111" font-size="18" text-anchor="middle">5</text>
</svg>

**C'est une couverture** : chacune des 7 arêtes touche 2 ou 4.

**Elle est minimale** : les sommets 1, 2 et 4 forment un triangle. Un seul sommet ne couvre que deux des trois arêtes d'un triangle, donc il en faut au moins 2.

</details>

## Question 2 : CSP

<details class="corr"><summary>Voir la correction</summary>

**Variables** : une par sommet. **Xi = 1 si le sommet i est dans S, 0 sinon.**

**Domaines** : D(Xi) = {0, 1}.

**Contraintes** : une par arête (u, v) : **Xu + Xv ≥ 1**, c'est-à-dire au moins une des deux extrémités est dans S. Il y en a 7.

**Objectif** : minimiser le cardinal de S, soit X1 + X2 + X3 + X4 + X5.

</details>

## Question 3 : programme

<details class="corr"><summary>Voir la correction</summary>

```prolog
% Annales P18 Ex 1 et A18 Ex I : couverture de sommets de cardinal minimal
% Xi = 1 si le sommet i est dans S, 0 sinon. Requête : ?- couverture(L, Card).
couverture([X1,X2,X3,X4,X5], Card) :-
    L = [X1,X2,X3,X4,X5],
    fd_domain(L, 0, 1),
    % une contrainte par arête : au moins une des deux extrémités est dans S
    X1 + X2 #>= 1,
    X1 + X4 #>= 1,
    X2 + X3 #>= 1,
    X2 + X4 #>= 1,
    X2 + X5 #>= 1,
    X3 + X4 #>= 1,
    X4 + X5 #>= 1,
    % objectif : le nombre de sommets choisis
    Card #= X1 + X2 + X3 + X4 + X5,
    fd_minimize(fd_labeling(L), Card).
```

[Télécharger couverture_sommets.pl](/ai09/ppc/prolog/couverture_sommets.pl)

**Résultat** : `L = [0,1,0,1,0]` et `Card = 2`, donc S = {2, 4}. C'est la seule couverture de cardinal 2.

</details>

## À retenir

- « Choisir un sous-ensemble » se modélise toujours par une variable 0/1 par élément.
- « u ou v (ou les deux) » s'écrit `Xu + Xv #>= 1`. Tu peux aussi écrire `Xu #\/ Xv`.
- « De cardinal minimal » impose `fd_minimize` : un simple `fd_labeling` donnerait une couverture quelconque.
