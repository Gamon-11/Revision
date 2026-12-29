# Annale A25, exercice I : sel et moutarde

Final RO06-AI09, automne 2025, copie 1, 5 points. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction.

## Énoncé

On s'intéresse au problème suivant, posé initialement par Lewis Carroll :

> Cinq amis, Barnabé, Casimir, Désiré, Ludovic et Martial, se retrouvent chaque jour au restaurant. Ils ont à leur disposition du sel et de la moutarde. Ils ont établi les règles suivantes, qu'ils appliquent chaque fois qu'on leur sert du bœuf :
>
> - **Barnabé** prend du sel si et seulement si Casimir ne prend que du sel ou que de la moutarde. Il prend de la moutarde si et seulement si, ou bien Désiré ne prend ni sel ni moutarde, ou bien Martial prend les deux.
> - **Casimir** prend du sel si et seulement si, ou bien Barnabé ne prend qu'un des deux condiments, ou bien Martial n'en prend aucun. Il prend de la moutarde si et seulement si Désiré ou Ludovic prennent les deux condiments.
> - **Désiré** prend du sel si et seulement si, ou bien Barnabé ne prend aucun condiment, ou bien Casimir prend les deux. Il prend de la moutarde si et seulement si Ludovic ou Martial ne prennent ni sel ni moutarde.
> - **Ludovic** prend du sel si et seulement si Barnabé ou Désiré ne prennent ni sel ni moutarde. Il prend de la moutarde si et seulement si Casimir ou Martial ne prennent ni sel ni moutarde.
> - **Martial** prend du sel si et seulement si Barnabé ou Ludovic prennent des deux condiments. Il prend de la moutarde si et seulement si Casimir ou Désiré ne prennent qu'un seul condiment.
>
> En fin de compte, que vont-ils mettre sur leurs steaks ?

**Question** : écrire une fonction GNU-Prolog `sel_et_moutarde`, sans argument, qui résout ce problème.

Le sujet donne ensuite un **rappel Prolog** : `fd_domain`, `fd_all_different`, les comparaisons `#=`, `#\=`, `#<`, `#=<`, `#>`, `#>=`, les connecteurs `#<=>`, `#\<=>`, `#==>`, `#\`, `#\/`, `##`, `#/\`, puis `fd_element`, `fd_element_var`, `fd_atmost`, `fd_atleast` et `fd_exactly`. Tout est dans le [mémo GNU-Prolog](/fiche.html?src=%2Fai09%2Fppc%2Ffiches%2Fmemo-gnu-prolog.md).

## Modélisation

<details class="corr"><summary>Indice</summary>

Deux variables 0/1 par personne : sel et moutarde. Regarde ensuite la **somme** des deux : 0 = aucun condiment, 1 = un seul, 2 = les deux. Chaque règle devient un « si et seulement si ».

</details>

<details class="corr"><summary>Voir la correction</summary>

**Variables** : 10, deux par personne. BS = 1 si Barnabé prend du sel, BM = 1 s'il prend de la moutarde, et de même CS, CM, DS, DM, LS, LM, MS, MM.

**Domaines** : {0, 1}.

**Traduire les expressions du texte** :

| Texte | Contrainte |
| --- | --- |
| X ne prend ni sel ni moutarde, aucun condiment | `XS + XM #= 0` |
| X ne prend que du sel ou que de la moutarde, un seul condiment | `XS + XM #= 1` |
| X prend les deux | `XS + XM #= 2` |
| si et seulement si | `#<=>` |
| ou bien …, ou bien … | `##` (ou exclusif) |
| … ou … | `#\/` (ou inclusif) |

**Contraintes** : 10 équivalences, deux par personne.

</details>

## Programme

<details class="corr"><summary>Voir la correction</summary>

```prolog
% Annale A25 Ex I : sel et moutarde (Lewis Carroll)
% XS = 1 si X prend du sel, XM = 1 si X prend de la moutarde
% B = Barnabé, C = Casimir, D = Désiré, L = Ludovic, M = Martial
% Requête : ?- sel_et_moutarde.
sel_et_moutarde :-
    Vars = [BS,BM, CS,CM, DS,DM, LS,LM, MS,MM],
    fd_domain(Vars, 0, 1),
    % Barnabé
    BS #<=> (CS + CM #= 1),
    BM #<=> ((DS + DM #= 0) ## (MS + MM #= 2)),
    % Casimir
    CS #<=> ((BS + BM #= 1) ## (MS + MM #= 0)),
    CM #<=> ((DS + DM #= 2) #\/ (LS + LM #= 2)),
    % Désiré
    DS #<=> ((BS + BM #= 0) ## (CS + CM #= 2)),
    DM #<=> ((LS + LM #= 0) #\/ (MS + MM #= 0)),
    % Ludovic
    LS #<=> ((BS + BM #= 0) #\/ (DS + DM #= 0)),
    LM #<=> ((CS + CM #= 0) #\/ (MS + MM #= 0)),
    % Martial
    MS #<=> ((BS + BM #= 2) #\/ (LS + LM #= 2)),
    MM #<=> ((CS + CM #= 1) #\/ (DS + DM #= 1)),
    fd_labeling(Vars),
    afficher('Barnabé', BS, BM),
    afficher('Casimir', CS, CM),
    afficher('Désiré',  DS, DM),
    afficher('Ludovic', LS, LM),
    afficher('Martial', MS, MM).

afficher(Nom, Sel, Moutarde) :-
    write(Nom), write(' : sel = '), write(Sel),
    write(', moutarde = '), write(Moutarde), nl.
```

[Télécharger sel_et_moutarde.pl](/ai09/ppc/prolog/sel_et_moutarde.pl)

**Résultat** : une seule solution.

| | Sel | Moutarde |
| --- | --- | --- |
| Barnabé | oui | non |
| Casimir | oui | non |
| Désiré | non | oui |
| Ludovic | non | non |
| Martial | non | oui |

**Vérification à la main** (deux règles) : Casimir ne prend que du sel, donc Barnabé prend du sel ✓. Désiré prend de la moutarde et Martial n'a pas les deux, donc Barnabé ne prend pas de moutarde ✓.

**« Ou bien » exclusif ou inclusif ?** Le texte se lit comme un ou exclusif. Avec des ou inclusifs partout, on trouve ici la même solution unique. Indique ton choix sur la copie : le sujet demande de signaler comment tu lèves une imprécision.

</details>

## À retenir

- La somme `XS + XM` comparée à 0, 1 ou 2 évite d'écrire de longues formules avec des et, des ou et des non.
- Mets des parenthèses autour de chaque contrainte réifiée : `BS #<=> (CS + CM #= 1)`.
- La fonction est **sans argument** : sans affichage avec `write`, Prolog répondrait seulement `yes`.
