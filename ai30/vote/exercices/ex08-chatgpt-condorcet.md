# Ex 8 : ChatGPT et le vainqueur de Condorcet (A22 FISA, A23)

Un format qui revient : on te montre une réponse de ChatGPT (un raisonnement ou un programme Go) et tu dois **pointer les erreurs et corriger**. L'exercice 2b de A22 était réservé aux **apprentis (FISA)**. L'exercice 5 de A23 mélange vote et Go.

Méthode : refais toi-même le calcul **avant** de lire la réponse fournie, puis compare ligne par ligne.

## Exercice 8.1 : un vainqueur de Condorcet pour 4 votants (A22, exercice 2b FISA)

> Donne-moi un exemple détaillé d'un vainqueur de Condorcet pour 4 votants et 5 alternatives.
>
> Votant 1 : A > B > C > D > E
> Votant 2 : B > A > C > E > D
> Votant 3 : C > B > A > E > D
> Votant 4 : E > D > C > B > A
>
> En appliquant le principe de Condorcet, le vainqueur est le candidat qui gagne dans toutes les comparaisons binaires contre les autres candidats. Dans ce cas, le vainqueur est le candidat B. Nous obtenons :
> A vs B : 1 victoire, 3 défaites · A vs C : 1 victoire, 3 défaites · A vs D : 4 victoires, 0 défaite · A vs E : 3 victoires, 1 défaite · B vs C : 3 victoires, 1 défaite · B vs D : 4 victoires, 0 défaite · B vs E : 4 victoires, 0 défaite · C vs D : 3 victoires, 1 défaite · C vs E : 2 victoires, 2 défaites · D vs E : 1 victoire, 3 défaites
>
> Le candidat B remporte le plus grand nombre de victoires, ce qui en fait le vainqueur de la compétition.

Pointer les éventuelles erreurs. Proposer une correction le cas échéant.

<details class="corr"><summary>Voir la correction</summary>

**Les vrais duels** (votants qui classent x avant y) :

| Duel | ChatGPT | Réel | Erreur ? |
| --- | --- | --- | --- |
| A / B | 1-3 | 1-3 (V1) | ✓ |
| A / C | 1-3 | **2-2** (V1, V2) | ✗ |
| A / D | 4-0 | **3-1** (V4 met D avant A) | ✗ |
| A / E | 3-1 | 3-1 | ✓ |
| B / C | 3-1 | **2-2** (V3, V4 préfèrent C) | ✗ |
| B / D | 4-0 | **3-1** | ✗ |
| B / E | 4-0 | **3-1** | ✗ |
| C / D | 3-1 | 3-1 | ✓ |
| C / E | 2-2 | **3-1** (seul V4 préfère E) | ✗ |
| D / E | 1-3 | 1-3 | ✓ |

**Erreurs :**

1. Six décomptes sur dix sont faux.
2. **B n'est pas vainqueur de Condorcet** : il fait **égalité** avec C (2-2). Il faut une majorité **stricte** contre chaque autre candidat. Il n'y a d'ailleurs **aucun** vainqueur de Condorcet : C fait aussi 2-2 contre A et contre B. (Avec un nombre pair de votants, les égalités sont fréquentes.)
3. La conclusion « B remporte **le plus grand nombre de victoires** » n'est pas la définition de Condorcet, c'est la règle de **Copeland**. Avec les vrais chiffres, Copeland élit bien B (+3 : bat A, D, E, nul contre C), mais ce n'est pas ce qui était demandé.

**Correction** : il suffit que le votant 4 place B avant C, par exemple **E > D > B > C > A**. Alors B/C = 3-1, B/A = 3-1, B/D = 3-1, B/E = 3-1 : **B est vainqueur de Condorcet**.

</details>

## Exercice 8.2 : un programme Go pour Condorcet (A23, exercice 5)

ChatGPT propose ce programme pour calculer un vainqueur de Condorcet. Chaque bulletin liste les candidats du préféré au moins aimé.

```go
package main

import (
    "fmt"
)

func main() {
    // Créer un tableau qui représente les votes
    votes := [][]int{
        {1, 2, 3},
        {2, 1, 3},
        {3, 2, 1},
    }

    // Créer un tableau qui tiendra le compte des votes pour chaque candidat
    candidates := make([]int, len(votes[0]))

    // Parcourez chaque ligne du tableau de votes
    for _, vote := range votes {
        // Parcourez chaque candidat du vote
        for i, candidate := range vote {
            // Incrémentez le compte de chaque candidat
            candidates[candidate-1]++
            // Vérifiez si le candidat a le plus de votes
            if candidates[candidate-1] > len(votes)/2 {
                fmt.Printf("Le candidat %d est le gagnant de Condorcet.\n", i+1)
                return
            }
        }
    }
}
```

1. Décrire et commenter l'exécution du programme. D'après la théorie du choix social, quel résultat devrait-il donner ?
2. Appliquer le programme au profil `{1,2,3}, {3,1,2}, {2,3,1}`. Discuter.

<details class="corr"><summary>Correction Q1 : exécution</summary>

`len(votes)/2` est une **division entière** : 3/2 = **1**. Le test devient « compteur > 1 ».

| Bulletin | i | candidate | candidates après | Test |
| --- | --- | --- | --- | --- |
| {1,2,3} | 0 | 1 | [1 0 0] | 1 > 1 non |
| | 1 | 2 | [1 1 0] | non |
| | 2 | 3 | [1 1 1] | non |
| {2,1,3} | 0 | 2 | [1 **2** 1] | 2 > 1 **oui** |

Il affiche « **Le candidat 1 est le gagnant de Condorcet.** » et s'arrête.

**Commentaires** :

- Le programme compte combien de fois chaque candidat **apparaît** dans les bulletins, sans tenir compte du **rang**. Or chaque candidat apparaît dans chaque bulletin : le compteur ne mesure rien.
- Il affiche `i+1`, la **position** dans le bulletin, et non `candidate` : même le candidat « trouvé » (2) n'est pas celui affiché (1).
- Il ne fait **aucun duel** : la définition de Condorcet n'est pas implémentée.

**Ce qu'il fallait trouver** : 1/2 : 1 (bulletin 1) contre 2 → **2** gagne ; 2/3 : 2 contre 1 → **2** gagne ; 1/3 : 2 contre 1 → 1 gagne. **2 est vainqueur de Condorcet**, le programme affiche 1 : faux.

</details>

<details class="corr"><summary>Correction Q2 : profil cyclique</summary>

Exécution : bulletin {1,2,3} → [1 1 1] ; bulletin {3,1,2} : i = 0, candidate = 3 → [1 1 **2**], 2 > 1 : il affiche « Le candidat **1** est le gagnant de Condorcet. »

Théorie : 1 bat 2 (2-1), 2 bat 3 (2-1), 3 bat 1 (2-1). C'est le **paradoxe de Condorcet** : il n'y a **pas** de vainqueur. Le programme annonce un gagnant quel que soit le profil (le premier candidat vu deux fois, affiché avec un mauvais numéro) ; il ne peut pas répondre « aucun ».

</details>

<details class="corr"><summary>Bonus : un programme correct</summary>

```go
// rang[c] = position du candidat c dans le bulletin (0 = préféré)
func rang(vote []int) map[int]int {
    r := make(map[int]int, len(vote))
    for pos, c := range vote {
        r[c] = pos
    }
    return r
}

// CondorcetWinner renvoie le vainqueur de Condorcet, ou false s'il n'existe pas.
func CondorcetWinner(votes [][]int) (int, bool) {
    rangs := make([]map[int]int, len(votes))
    for i, v := range votes {
        rangs[i] = rang(v)
    }
    for _, a := range votes[0] {
        gagne := true
        for _, b := range votes[0] {
            if a == b {
                continue
            }
            pour := 0 // votants qui préfèrent a à b
            for _, r := range rangs {
                if r[a] < r[b] {
                    pour++
                }
            }
            if 2*pour <= len(votes) { // pas de majorité stricte
                gagne = false
                break
            }
        }
        if gagne {
            return a, true
        }
    }
    return 0, false
}
```

Testé avec Go : `CondorcetWinner` renvoie `2 true` sur le premier profil et `0 false` sur le second. Les points à mettre en avant sur la copie : on compare des **rangs**, on fait **tous les duels**, on exige `2*pour > n` (majorité stricte, sans piège de division entière) et on prévoit le cas **sans gagnant**.

</details>
