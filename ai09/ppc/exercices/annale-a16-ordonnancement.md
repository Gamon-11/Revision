# Annale A16, exercice I : ordonnancement sur 2 machines

Final RO06, automne 2016, copie 1, 5 points. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction. C'est la même instance que l'[exercice 11 du TD](/fiche.html?src=%2Fai09%2Fppc%2Fexercices%2Fex11-ordonnancement.md), avec deux machines au lieu d'une.

## Énoncé

Un problème d'ordonnancement consiste à déterminer les dates d'exécution d'activités qui utilisent une ou des quantités connues d'un ensemble donné de ressources dont les capacités sont limitées.

Soit un problème où l'on dispose de **m machines identiques**. Soient **n tâches** qui doivent être ordonnancées sur une des machines.

- Une machine ne peut exécuter qu'une seule tâche à la fois.
- Toutes les machines sont disponibles à partir de la date 0.
- Une tâche ne peut être exécutée que par une seule machine.
- Pour chaque tâche Ji, on connaît sa date de disponibilité Ri, sa durée Pi et sa date échue Di.
- Une tâche ne peut pas commencer avant sa date de disponibilité et doit avoir terminé avant sa date échue.

Écrire un programme en GNU-Prolog qui permet de trouver un ordonnancement valide qui **minimise la somme des dates de fin** du problème suivant à 5 tâches et **m = 2 machines** :

| Tâche | R | P | D |
| --- | --- | --- | --- |
| J1 | 3 | 5 | 18 |
| J2 | 1 | 6 | 10 |
| J3 | 5 | 2 | 14 |
| J4 | 4 | 1 | 12 |
| J5 | 0 | 4 | 22 |

## CSP

<details class="corr"><summary>Indice</summary>

Il faut décider deux choses par tâche : **quand** elle commence et **sur quelle machine**. Deux tâches peuvent se chevaucher si elles sont sur des machines différentes.

</details>

<details class="corr"><summary>Voir la correction</summary>

**Variables** : pour chaque tâche i, **Si** = sa date de début et **Mi** = sa machine.

**Domaines** : Si ∈ {0, …, 100} (un horizon assez grand), Mi ∈ {1, 2}.

**Contraintes** :

- disponibilité : Si ≥ Ri ;
- date échue : Si + Pi ≤ Di ;
- une machine fait une seule tâche à la fois, pour toute paire i < j : **Mi ≠ Mj ou Si + Pi ≤ Sj ou Sj + Pj ≤ Si**.

« Une tâche sur une seule machine » n'a pas besoin de contrainte : Mi prend une seule valeur.

**Objectif** : minimiser Σ (Si + Pi).

</details>

## Programme

<details class="corr"><summary>Voir la correction</summary>

```prolog
% Annale A16 Ex I : mêmes 5 tâches, m = 2 machines identiques.
% Mi = machine de la tâche i. Requête : ?- ordo2(S, M, SommeC).
ordo2([S1,S2,S3,S4,S5], [M1,M2,M3,M4,M5], SommeC) :-
    fd_domain([S1,S2,S3,S4,S5], 0, 100),
    fd_domain([M1,M2,M3,M4,M5], 1, 2),
    S1 #>= 3, S1 + 5 #=< 18,
    S2 #>= 1, S2 + 6 #=< 10,
    S3 #>= 5, S3 + 2 #=< 14,
    S4 #>= 4, S4 + 1 #=< 12,
    S5 #>= 0, S5 + 4 #=< 22,
    % deux tâches ne se chevauchent que si elles sont sur des machines différentes
    disj(S1,5,M1, S2,6,M2), disj(S1,5,M1, S3,2,M3), disj(S1,5,M1, S4,1,M4),
    disj(S1,5,M1, S5,4,M5), disj(S2,6,M2, S3,2,M3), disj(S2,6,M2, S4,1,M4),
    disj(S2,6,M2, S5,4,M5), disj(S3,2,M3, S4,1,M4), disj(S3,2,M3, S5,4,M5),
    disj(S4,1,M4, S5,4,M5),
    SommeC #= (S1+5) + (S2+6) + (S3+2) + (S4+1) + (S5+4),
    fd_minimize(fd_labeling([M1,M2,M3,M4,M5,S1,S2,S3,S4,S5]), SommeC).

disj(Si,Pi,Mi, Sj,Pj,Mj) :-
    (Mi #\= Mj) #\/ (Si + Pi #=< Sj) #\/ (Sj + Pj #=< Si).
```

[Télécharger ordonnancement_2machines.pl](/ai09/ppc/prolog/ordonnancement_2machines.pl)

**Résultat** : **somme des fins = 35**.

| Machine | Tâches |
| --- | --- |
| 1 | J2 [1, 7], puis J1 [7, 12] |
| 2 | J5 [0, 4], puis J4 [4, 5], puis J3 [5, 7] |

**Contrôle** : 7 + 12 + 4 + 5 + 7 = 35. Sans aucun conflit de machine, chaque tâche finirait au plus tôt à Ri + Pi, soit 8 + 7 + 7 + 5 + 4 = 31. On ne peut donc pas descendre sous 31, et `fd_minimize` prouve que 35 est le minimum.

</details>

## À retenir

- Passer de 1 à m machines, c'est ajouter une variable Mi par tâche et un terme `Mi #\= Mj` dans la disjonction.
- Écris un petit prédicat `disj` : les 10 paires tiennent alors en quelques lignes.
