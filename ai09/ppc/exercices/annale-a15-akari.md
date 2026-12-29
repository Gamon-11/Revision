# Annale A15, exercice I : Akari

Final RO06, automne 2015, copie 1, 5 points. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction.

## Énoncé

On dispose d'une grille comprenant des cases noires et des cases blanches. Certaines cases noires contiennent un nombre compris entre 0 et 4.

<svg viewBox="0 0 204 204" role="img" aria-label="Grille Akari 5 sur 5 à résoudre" style="max-width:220px;width:100%;display:block;margin:1em auto;font-family:inherit">
<rect x="2" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="42" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="62" y="71" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">4</text><rect x="82" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="42" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="82" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="142" y="111" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">2</text><rect x="162" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="122" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="22" y="151" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">0</text><rect x="42" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="122" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>

Le but du jeu est d'éclairer chaque case blanche en plaçant des ampoules aux bons endroits :

- **Chaque case blanche doit être éclairée.** Chaque ampoule diffuse verticalement et horizontalement un rayon lumineux qui éclaire toutes les cases blanches de sa ligne et de sa colonne jusqu'à ce qu'il atteigne une case noire.
- **Certaines cases noires contiennent un nombre compris entre 0 et 4.** Il s'agit du nombre de cases adjacentes (horizontalement ou verticalement, mais pas en diagonale) qui doivent contenir une ampoule. Si une case noire ne contient pas de nombre, il n'y a aucune contrainte supplémentaire (cette case peut donc être adjacente à 0, 1, 2, 3 ou 4 ampoules).
- **Une ampoule ne peut pas en éclairer une autre** (le rayon lumineux diffusé par une ampoule ne peut pas atteindre une case occupée par une autre ampoule).

Solution attendue pour cette instance (donnée dans le sujet) :

<svg viewBox="0 0 204 204" role="img" aria-label="Solution : ampoules en (1,2), (2,1), (2,3), (3,2), (3,5), (4,4), (5,3)" style="max-width:220px;width:100%;display:block;margin:1em auto;font-family:inherit">
<rect x="2" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="62" cy="22" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="2" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="22" cy="62" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="42" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="62" y="71" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">4</text><rect x="82" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="102" cy="62" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="42" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="42" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="62" cy="102" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="82" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="142" y="111" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">2</text><rect x="162" y="82" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="182" cy="102" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="122" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><text x="22" y="151" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">0</text><rect x="42" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="122" width="40" height="40" fill="#111" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="142" cy="142" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="122" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="2" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="102" cy="182" r="12" fill="#f5c518" stroke="currentColor" stroke-width="1.5"/><rect x="122" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="162" y="162" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>

**Question 1.** Écrire un CSP permettant de résoudre l'instance illustrée ci-dessus :

1. Indiquer le nombre et la signification des variables.
2. Pour chaque famille de contraintes (chaque item de la liste ci-dessus), donner et expliquer au moins trois contraintes. Il y en a trop pour qu'elles soient toutes explicitées.

**Question 2.** Écrire le programme GNU-Prolog permettant de résoudre cette instance. Expliciter au moins trois contraintes par famille.

## Question 1 : CSP

<details class="corr"><summary>Indice</summary>

Une variable 0/1 par case blanche. Ensuite, découpe chaque ligne et chaque colonne en **segments** : des suites de cases blanches sans case noire au milieu. La lumière ne sort jamais d'un segment, donc toutes les contraintes sont des sommes sur des segments.

</details>

<details class="corr"><summary>Voir la correction</summary>

**Variables** : 20 variables, une par case blanche (25 cases moins 5 noires). **Xij = 1 s'il y a une ampoule en ligne i, colonne j, et 0 sinon.**

**Domaines** : D(Xij) = {0, 1}.

**Famille 1 : chaque case blanche est éclairée.** Une case est éclairée si elle contient une ampoule ou s'il y en a une dans son segment horizontal ou vertical. La somme sur ces cases vaut donc au moins 1.

- Case (2,1), seule dans son segment horizontal : X21 + X11 + X31 ≥ 1.
- Case (4,2) : X42 + X32 + X52 ≥ 1.
- Case (4,4) : X44 + X45 + X54 ≥ 1.

**Famille 2 : cases noires numérotées.** La somme des cases blanches voisines est égale au nombre. L'instance n'en a que trois :

- Case (2,2), numéro 4 : X12 + X21 + X23 + X32 = 4.
- Case (3,4), numéro 2 : X33 + X35 + X44 = 2. Sa voisine du haut (2,4) est noire, donc elle ne compte pas.
- Case (4,1), numéro 0 : X31 + X42 + X51 = 0.

**Famille 3 : une ampoule n'en éclaire pas une autre.** Il y a donc au plus une ampoule par segment.

- Ligne 1 : X11 + X12 + X13 + X14 + X15 ≤ 1.
- Ligne 3, à gauche de la case 2 : X31 + X32 + X33 ≤ 1.
- Colonne 3, au-dessus de la case noire : X13 + X23 + X33 ≤ 1.

</details>

## Question 2 : programme

<details class="corr"><summary>Voir la correction</summary>

Le sujet demande seulement trois contraintes par famille. Le programme ci-dessous les écrit toutes, pour qu'il tourne vraiment.

```prolog
% Annale A15 Ex I : Akari. Xij = 1 si une ampoule est en ligne i, colonne j, 0 sinon
% Cases noires : (2,2)=4, (2,4), (3,4)=2, (4,1)=0, (4,3). Les 20 autres sont blanches.
% Requête : ?- akari(L).
akari([X11,X12,X13,X14,X15,
       X21,    X23,    X25,
       X31,X32,X33,    X35,
           X42,    X44,X45,
       X51,X52,X53,X54,X55]) :-
    L = [X11,X12,X13,X14,X15, X21,X23,X25, X31,X32,X33,X35,
         X42,X44,X45, X51,X52,X53,X54,X55],
    fd_domain(L, 0, 1),
    % Famille 2 : cases noires numérotées
    X12 + X21 + X23 + X32 #= 4,          % case (2,2), numéro 4
    X33 + X35 + X44 #= 2,                % case (3,4), numéro 2
    X31 + X42 + X51 #= 0,                % case (4,1), numéro 0
    % Famille 3 : au plus une ampoule par segment horizontal...
    X11 + X12 + X13 + X14 + X15 #=< 1,   % ligne 1
    X31 + X32 + X33 #=< 1,               % ligne 3, à gauche de la case 2
    X44 + X45 #=< 1,                     % ligne 4, à droite de la case noire
    X51 + X52 + X53 + X54 + X55 #=< 1,   % ligne 5
    % ... et par segment vertical
    X11 + X21 + X31 #=< 1,               % colonne 1, au-dessus de la case 0
    X32 + X42 + X52 #=< 1,               % colonne 2, sous la case 4
    X13 + X23 + X33 #=< 1,               % colonne 3, au-dessus de la case noire
    X44 + X54 #=< 1,                     % colonne 4, sous la case 2
    X15 + X25 + X35 + X45 + X55 #=< 1,   % colonne 5
    % Famille 1 : chaque case blanche est éclairée
    % (somme de son segment horizontal et de son segment vertical, elle comprise)
    X11+X12+X13+X14+X15 + X21+X31 #>= 1,            % (1,1)
    X11+X12+X13+X14+X15 #>= 1,                      % (1,2) et (1,4)
    X11+X12+X13+X14+X15 + X23+X33 #>= 1,            % (1,3)
    X11+X12+X13+X14+X15 + X25+X35+X45+X55 #>= 1,    % (1,5)
    X21 + X11+X31 #>= 1,                            % (2,1)
    X23 + X13+X33 #>= 1,                            % (2,3)
    X25 + X15+X35+X45+X55 #>= 1,                    % (2,5) et (3,5)
    X31+X32+X33 + X11+X21 #>= 1,                    % (3,1)
    X31+X32+X33 + X42+X52 #>= 1,                    % (3,2)
    X31+X32+X33 + X13+X23 #>= 1,                    % (3,3)
    X42 + X32+X52 #>= 1,                            % (4,2)
    X44+X45 + X54 #>= 1,                            % (4,4)
    X44+X45 + X15+X25+X35+X55 #>= 1,                % (4,5)
    X51+X52+X53+X54+X55 #>= 1,                      % (5,1) et (5,3)
    X51+X52+X53+X54+X55 + X32+X42 #>= 1,            % (5,2)
    X51+X52+X53+X54+X55 + X44 #>= 1,                % (5,4)
    X51+X52+X53+X54+X55 + X15+X25+X35+X45 #>= 1,    % (5,5)
    fd_labeling(L).
```

[Télécharger akari.pl](/ai09/ppc/prolog/akari.pl)

**Résultat** : une seule solution, celle du sujet. Les ampoules sont en (1,2), (2,1), (2,3), (3,2), (3,5), (4,4) et (5,3).

**Pour vérifier à la main** : la case 4 impose X12 = X21 = X23 = X32 = 1. L'ampoule (3,2) interdit alors (3,3), donc la case 2 impose X35 = X44 = 1. Il reste à éclairer (5,1), et seule (5,3) est encore possible sur la ligne 5.

</details>

## À retenir

- Dans l'en-tête, seules les cases blanches sont des variables. Les cases noires n'ont pas de variable.
- Les trois familles deviennent trois formes de somme : `#>= 1` (éclairée), `#= n` (case numérotée), `#=< 1` (pas deux ampoules qui se voient).
- Le piège est d'écrire une contrainte sur la ligne entière alors qu'une case noire la coupe en deux.
