# Ex 6 : Coombs et vote stratégique (diapos 50-51 + final A21)

La méthode de Coombs élimine à chaque tour le candidat **le plus rejeté** (le plus souvent classé dernier), au lieu du moins soutenu comme le vote alternatif (IRV). Elle est tombée en A21 avec une question de manipulation : c'est l'exercice de vote le plus probable avec les duels de Condorcet.

## Rappel de la règle

À chaque tour, parmi les candidats encore en course :

1. si un candidat est **premier choix d'une majorité stricte**, il est élu ;
2. sinon, chaque votant « vote contre » son **dernier** choix ; le candidat qui a le plus de rejets est éliminé (règle de départage si égalité).

Attention à la variante de l'énoncé A21 : « à chaque étape, les électeurs votent contre leur pire choix. L'alternative ayant obtenu le plus de votes est retirée et on itère le processus jusqu'à obtenir le gagnant ». Il n'y a pas de test de majorité : on élimine jusqu'à ce qu'il en reste un. Lis toujours l'énoncé.

## Exercice 6.1 : l'exemple du cours (diapo 51)

| 5 | 4 | 3 |
| --- | --- | --- |
| a | b | d |
| b | c | c |
| c | d | b |
| d | a | a |

Applique la méthode de Coombs, puis le vote alternatif. Compare avec le gagnant de Condorcet.

<details class="corr"><summary>Voir la correction</summary>

**Coombs.**

- **Tour 1** : premiers choix a = 5, b = 4, d = 3, pas de majorité (il faut 7). Rejets (derniers) : d = 5, a = 4 + 3 = **7**. On élimine **a**.
- **Tour 2** : premiers choix parmi {b, c, d} : colonne 1 → b, colonne 2 → b, colonne 3 → d. b = 9 > 6 : **b est élu**.

**Vote alternatif (IRV).**

- Tour 1 : a = 5, b = 4, c = 0, d = 3. On élimine c (0).
- Tour 2 : a = 5, b = 4, d = 3. On élimine d ; la colonne 3 reporte sur b (c est déjà éliminé).
- Tour 3 : a = 5, b = 7. **b est élu.**

**Condorcet** : b bat a (7-5), c (9-3) et d (9-3). b est gagnant de Condorcet, et les deux méthodes l'élisent ici.

Différence entre les deux : IRV regarde **le haut** des bulletins (le moins de soutiens est éliminé), Coombs regarde **le bas** (le plus rejeté est éliminé). Coombs favorise donc les candidats de compromis, rarement classés derniers.

Comparer avec le profil de l'exercice 5 (dernière ligne c a b au lieu de b a) : Coombs élimine d (5 rejets), puis c, puis élit a contre b (8-4).

</details>

## Exercice 6.2 : vote stratégique (final A21, 5 points)

On considère la procédure de Coombs. À chaque étape, les électeurs votent contre leur pire choix. L'alternative ayant obtenu le plus de votes est retirée et on itère jusqu'à obtenir le gagnant. **Départage** : en cas d'égalité, on retire l'alternative représentée par le plus grand nombre (les petits numéros gagnent).

Préférences de 4 agents sur N = {1, 2, 3, 4} (du préféré, +, au moins aimé, −) :

| | ag1 | ag2 | ag3 | ag4 |
| --- | --- | --- | --- | --- |
| + | 1 | 1 | 4 | 3 |
| | 3 | 4 | 2 | 4 |
| | 2 | 3 | 3 | 1 |
| − | 4 | 2 | 1 | 2 |

1. Calculer le résultat de l'élection dans le cas de majorité simple.
2. Calculer le résultat avec la méthode de Coombs (détailler les étapes). Que penser du résultat par rapport au précédent ?
3. Qu'est-ce que la manipulation d'un vote (vote stratégique) ?
4. Comment l'agent 1 peut-il modifier son profil à son avantage pour la règle de Coombs ?
5. En 2 lignes : que penser de cette manipulation ?

<details class="corr"><summary>Correction Q1 : majorité simple</summary>

Premiers choix : 1 (ag1, ag2) = 2, 4 (ag3) = 1, 3 (ag4) = 1, 2 = 0. **1 est élu** avec 2 voix sur 4 : majorité **relative** seulement, pas absolue.

</details>

<details class="corr"><summary>Correction Q2 : Coombs</summary>

| Étape | Restants | Rejet de ag1 | ag2 | ag3 | ag4 | Rejets | Retiré |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 2, 3, 4 | 4 | 2 | 1 | 2 | 2 : **2**, 1 : 1, 4 : 1, 3 : 0 | **2** |
| 2 | 1, 3, 4 | 4 | 3 | 1 | 1 | 1 : **2**, 3 : 1, 4 : 1 | **1** |
| 3 | 3, 4 | 4 | 3 | 3 | 4 | 3 : 2, 4 : 2, égalité | **4** (départage) |

**3 est élu.**

Comparaison : la majorité simple élit 1, Coombs élit **3**. 3 n'est le premier choix que d'un agent, mais il n'est **le dernier de personne** (0 rejet au tour 1) : c'est un candidat de **compromis**. 1, au contraire, est le premier de deux agents mais le dernier de ag3 ; il est éliminé dès qu'il devient le plus rejeté. Les deux règles ne mesurent pas la même chose : soutien en tête contre rejet en queue. Le résultat de Coombs dépend aussi du départage (étape 3).

</details>

<details class="corr"><summary>Correction Q3 : définition</summary>

Un votant **manipule** (vote stratégique) quand il déclare un bulletin **différent de ses vraies préférences** pour obtenir un résultat qu'il préfère au résultat du vote sincère. Une règle est **manipulable** s'il existe un profil et un votant pour lesquels c'est possible.

Culture (théorème de Gibbard-Satterthwaite, hors diapos) : avec au moins 3 candidats, toute règle qui peut élire chaque candidat et qui n'est pas dictatoriale est manipulable. On ne peut pas l'éviter, seulement la rendre difficile.

</details>

<details class="corr"><summary>Correction Q4 : la manipulation de l'agent 1</summary>

Sincère, ag1 (1 > 3 > 2 > 4) obtient **3**, son 2e choix. Il voudrait **1**. Il doit faire en sorte que 3 soit éliminé avant 1.

Il déclare par exemple **1 > 4 > 3 > 2** (il fait descendre 3 sous 4 et 2 en dernier) :

| Étape | Restants | ag1 | ag2 | ag3 | ag4 | Rejets | Retiré |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 2, 3, 4 | 2 | 2 | 1 | 2 | 2 : **3** | **2** |
| 2 | 1, 3, 4 | **3** | 3 | 1 | 1 | 1 : 2, 3 : 2, égalité | **3** (plus grand) |
| 3 | 1, 4 | 4 | 4 | 1 | 1 | 1 : 2, 4 : 2, égalité | **4** (plus grand) |

**1 est élu** : la manipulation réussit. Le point clé est l'étape 2 : en rejetant 3 au lieu de 4, ag1 crée une égalité 1/3, que le départage tranche contre 3.

D'autres bulletins marchent aussi (1 > 2 > 4 > 3, 1 > 4 > 2 > 3, 2 > 1 > 4 > 3) : tous placent 3 **sous** 4. Vérifie-les dans le [calculateur](/ai30/vote/ateliers/calculateur-vote.html).

</details>

<details class="corr"><summary>Correction Q5 : discussion en 2 lignes</summary>

La manipulation suppose que ag1 **connaît les bulletins des autres** et repose sur le **départage** (deux égalités) : elle est fragile, mais elle montre que Coombs, comme toute règle raisonnable (Gibbard-Satterthwaite), est manipulable. Elle fait élire 1, dernier choix de ag3, à la place du compromis 3 : le résultat est moins consensuel.

</details>
