# Ex 4 : quatre règles, quatre gagnants (diapo 34)

L'exercice phare du CM04 : un seul profil, et chaque règle élit un candidat différent. C'est le format type d'un exercice de calcul à l'examen. Rédige chaque règle avec un tableau de scores ; c'est rapide et le correcteur voit tout.

## Énoncé

27 votants, 4 candidats :

| 5 | 4 | 2 | 6 | 8 | 2 |
| --- | --- | --- | --- | --- | --- |
| a | a | d | d | c | d |
| b | c | b | b | b | c |
| c | b | a | c | a | b |
| d | d | c | a | d | a |

Calcule le résultat :

1. du scrutin majoritaire simple ;
2. du scrutin majoritaire à deux tours ;
3. de la règle de Borda ;
4. de la règle de Condorcet.

<details class="corr"><summary>Indice : vérifier ses calculs</summary>

- Les effectifs font 5 + 4 + 2 + 6 + 8 + 2 = **27**.
- Avec Borda (3, 2, 1, 0 points), la somme des scores vaut toujours n × (0 + 1 + … + (m − 1)) = 27 × 6 = **162**.
- Dans chaque duel, N(x, y) + N(y, x) = 27.

</details>

## 1 · Majoritaire simple

<details class="corr"><summary>Voir la correction</summary>

Premiers choix : a = 5 + 4 = **9**, b = 0, c = **8**, d = 2 + 6 + 2 = **10**.

**d est élu** (10 voix sur 27).

</details>

## 2 · Majoritaire à deux tours

<details class="corr"><summary>Voir la correction</summary>

1er tour : d = 10, a = 9, c = 8, b = 0. Personne n'a plus de 13,5 voix : **d et a** au second tour.

2nd tour a/d : on cherche dans chaque colonne qui de a ou d est classé plus haut.

| Colonne | 5 | 4 | 2 | 6 | 8 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
| Préfère | a | a | d | d | a | d |

a = 5 + 4 + 8 = **17**, d = 2 + 6 + 2 = 10. **a est élu.**

</details>

## 3 · Borda

<details class="corr"><summary>Voir la correction</summary>

Avec m = 4 : 3 points au 1er, 2 au 2e, 1 au 3e, 0 au dernier.

| Candidat | 5 | 4 | 2 | 6 | 8 | 2 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a | 5×3 | 4×3 | 2×1 | 6×0 | 8×1 | 2×0 | **37** |
| b | 5×2 | 4×1 | 2×2 | 6×2 | 8×2 | 2×1 | **48** |
| c | 5×1 | 4×2 | 2×0 | 6×1 | 8×3 | 2×2 | **47** |
| d | 5×0 | 4×0 | 2×3 | 6×3 | 8×0 | 2×3 | **30** |

Contrôle : 37 + 48 + 47 + 30 = 162. **b est élu** (alors qu'il n'est le premier choix de personne).

</details>

## 4 · Condorcet

<details class="corr"><summary>Voir la correction</summary>

Les 6 duels (N(x, y) = votants qui classent x avant y) :

| Duel | Colonnes pour x | x | y | Vainqueur |
| --- | --- | --- | --- | --- |
| a / b | 5, 4 | 9 | 18 | b |
| a / c | 5, 4, 2 | 11 | 16 | c |
| a / d | 5, 4, 8 | 17 | 10 | a |
| b / c | 5, 2, 6 | 13 | 14 | c |
| b / d | 5, 4, 8 | 17 | 10 | b |
| c / d | 5, 4, 8 | 17 | 10 | c |

c bat a (16-11), b (14-13) et d (17-10) : **c est gagnant de Condorcet**.

Graphe de majorité : c → a, c → b, c → d, b → a, b → d, a → d. Il est transitif : c > b > a > d.

</details>

## Conclusion

<details class="corr"><summary>Ce qu'il faut écrire</summary>

| Règle | Élu |
| --- | --- |
| Majoritaire simple | d |
| Deux tours | a |
| Borda | b |
| Condorcet | c |

Avec les **mêmes préférences**, chaque candidat peut gagner selon la règle choisie : **celui qui choisit la méthode de vote peut décider du résultat** (diapo 34). D'où l'intérêt d'étudier les propriétés des règles (chapitre IV, Arrow) plutôt que de chercher « la » bonne règle.

Remarques bonus :

- d est élu au majoritaire simple alors qu'il est **perdant de Condorcet** (battu par a, b et c) : même défaut qu'à l'exercice 2.1.
- Borda élit b et non le gagnant de Condorcet c : c'est l'illustration de la propriété « aucune méthode par score n'est Condorcet cohérente » (m > 2).
- Les autres règles du cours donnent c : Copeland (c gagne ses 3 duels, score +3), Simpson (min de c = 14, le plus grand), Kemeny (ordre c > b > a > d), Coombs. Le vote alternatif (IRV) donne a. Vérifie-le avec le [calculateur](/ai30/vote/ateliers/calculateur-vote.html).

</details>
