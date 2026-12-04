# Ex 2 : scrutin majoritaire à un tour et à deux tours

Les exemples des diapos 14 à 16 et 27-28 du CM04. Objectif : appliquer les deux règles sans erreur et savoir dire, preuve à l'appui, pourquoi elles sont critiquables.

## Rappel des deux règles

- **Majoritaire simple (plurality, un tour)** : chaque votant donne une voix à son premier choix ; le candidat qui a le plus de voix est élu. C'est la méthode par score avec le vecteur (0, …, 0, 1).
- **Majoritaire à deux tours** (France) : au 1er tour, un candidat avec **plus de la moitié** des voix est élu. Sinon, les **deux premiers** vont au second tour, où chaque votant vote pour celui des deux qu'il préfère.

## Exercice 2.1 : le perdant de Condorcet élu (diapo 14)

| 10 | 6 | 5 |
| --- | --- | --- |
| a | b | c |
| b | c | b |
| c | a | a |

1. Qui est élu au scrutin majoritaire simple ?
2. Calcule tous les duels. Que remarque-t-on sur le candidat élu ?

<details class="corr"><summary>Voir la correction</summary>

1. Premiers choix : a = 10, b = 6, c = 5. **a est élu** (majorité relative, 10/21 seulement).
2. Duels :
   - a / b : 10 contre 11 (6 + 5) → b ;
   - a / c : 10 contre 11 → c ;
   - b / c : 16 (10 + 6) contre 5 → b.

   a est battu par **tous** les autres : c'est le **perdant de Condorcet**. Une majorité (11 votants sur 21) préfère n'importe quel autre candidat à a, et c'est pourtant lui qui est élu.

   b bat a et c : b est le **gagnant de Condorcet**.

**Conclusion à écrire** : le scrutin majoritaire simple peut élire un perdant de Condorcet.

</details>

## Exercice 2.2 : le même profil à deux tours (diapo 15)

Applique le scrutin majoritaire à deux tours au profil précédent. Peut-il élire un perdant de Condorcet en général ? Justifie.

<details class="corr"><summary>Voir la correction</summary>

**1er tour** : a = 10, b = 6, c = 5. Personne n'a plus de 10,5 voix : a et b vont au second tour.

**2nd tour** (a contre b) : les 10 votants de la colonne 1 votent a ; les colonnes 2 et 3 préfèrent b à a. a = 10, b = 11. **b est élu.**

Ici, c'est le gagnant de Condorcet.

**En général** (diapo 16) : non, un perdant de Condorcet ne peut pas être élu. Pour être élu, il faut gagner le second tour, qui est un duel à la majorité ; or le perdant de Condorcet perd tous ses duels. Il peut être élu seulement au 1er tour avec plus de 50 % des voix, mais alors il bat tous les autres en duel, ce qui contredit le fait qu'il soit perdant de Condorcet.

**Mais** le deux-tours n'élit pas toujours le gagnant de Condorcet (il peut être éliminé au 1er tour, voir l'exercice 3 et l'exemple Bayrou 2007). Il n'est donc **pas Condorcet cohérent**.

</details>

## Exercice 2.3 : dictature de la majorité (diapos 27-28)

26 candidats a, b, …, z et 100 votants :

| 51 | 49 |
| --- | --- |
| a | z |
| b | b |
| c | c |
| … | … |
| y | y |
| z | a |

1. Qui est élu au scrutin à deux tours ?
2. Pourquoi ce résultat est-il discutable ? Quelle méthode du cours ferait mieux ?

<details class="corr"><summary>Voir la correction</summary>

1. a a 51 voix sur 100, plus de la moitié : **a est élu dès le 1er tour**.
2. a est **le pire candidat** pour 49 % de la population, alors que b est classé **2e par tout le monde**, donc un très bon compromis. Le scrutin permet à une majorité d'imposer son choix sans tenir compte de la minorité : c'est la « dictature de la majorité ».

   Avec **Borda** (m = 26, le 1er reçoit 25 points, le 2e 24, …, le dernier 0) :
   - a : 51 × 25 + 49 × 0 = 1 275 ;
   - z : 49 × 25 + 51 × 0 = 1 225 ;
   - b : 100 × 24 = **2 400**. b est élu.

   Remarque : a est aussi **gagnant de Condorcet** (51 contre 49 dans chaque duel). Une méthode Condorcet cohérente élirait donc aussi a. Seules les méthodes par score qui tiennent compte de tout le classement, comme Borda, récompensent le compromis.

</details>

## Bilan du chapitre (diapo 29)

<details class="corr"><summary>Ce qu'il faut savoir citer sur le deux-tours</summary>

Le scrutin majoritaire à deux tours :

- est (légèrement) meilleur que le majoritaire simple : il **ne peut pas élire un perdant de Condorcet** ;
- n'est **pas monotone** (ex 3.2) ;
- **n'incite pas à la participation** (ex 3.3) ;
- est **manipulable** (ex 3.1) ;
- n'est **pas séparable** (ex 3.4) ;
- permet la **dictature de la majorité** (ex 2.3).

</details>
