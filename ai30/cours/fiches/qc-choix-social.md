# Questions de cours : choix social et vote

Les définitions et théorèmes du CM04 à réciter. Les calculs sont dans la section [Vote](/ai30/vote) ; ici on ne garde que ce qu'on peut te demander « en 5 lignes ». Résumé complet : [Mémo vote](/fiche.html?src=%2Fai30%2Fvote%2Fexercices%2Fmemo-vote.md).

## 1 · Définitions

### Q1. Quelle est la question centrale de la théorie du choix social ? Quelles hypothèses fait le cours ?

<details class="corr"><summary>Voir la réponse</summary>

**Comment définir les préférences collectives d'un groupe à partir des préférences individuelles** de ses membres (Borda 1781, Condorcet 1785, Arrow 1951, Sen).

Hypothèses : agents **collaboratifs et honnêtes**, **aucun prioritaire**, **un choix à la fois**, préférences **strictes et totalement ordonnées** (on peut toujours départager deux candidats).

</details>

### Q2. Différence entre SWF et SCF ?

<details class="corr"><summary>Voir la réponse</summary>

- **Fonction de bien-être social (SWF)** : associe à un profil P = (≥1, …, ≥n) une **relation de préférence globale** ≥P (un ordre sur tous les candidats).
- **Fonction de choix social (SCF)** : associe à un profil le ou les **candidats choisis** C(X). Si elle en renvoie plusieurs, on utilise une **fonction de départage** (tie-break).

Arrow porte sur les SWF.

</details>

### Q3. Définir ordre, ordre strict, préordre, relation d'équivalence.

<details class="corr"><summary>Voir la réponse</summary>

| Relation | Propriétés |
| --- | --- |
| Ordre | réflexive, **antisymétrique**, transitive |
| Ordre strict | **irréflexive**, transitive |
| Préordre | réflexive, transitive (on autorise les ex æquo) |
| Équivalence | réflexive, **symétrique**, transitive |
| Totale | pour tous a, b : aRb ou bRa (sinon **partielle**) |

La majorité entre 2 candidats (a ≥ b ssi |{i : a >i b}| ≥ |{i : b >i a}|) est un **préordre total**.

</details>

### Q4. Définir gagnant de Condorcet, méthode Condorcet cohérente, paradoxe de Condorcet.

<details class="corr"><summary>Voir la réponse</summary>

- **Gagnant de Condorcet** : candidat a qui, pour **tout autre** candidat b, est préféré à b par une **majorité stricte** quand on restreint le profil à {a, b}. Il est unique s'il existe, mais peut ne pas exister.
- **Condorcet cohérente** : méthode qui élit le gagnant de Condorcet **quand il existe** (Copeland, Simpson, Young, Dodgson, Kemeny, tournoi).
- **Paradoxe de Condorcet** : avec des préférences individuelles transitives, la préférence majoritaire peut former un **cycle** (a > b, b > c, c > a), donc pas de gagnant. Exemple : 1 abc, 1 bca, 1 cab.

</details>

## 2 · Règles de vote

### Q5. Pourquoi le scrutin majoritaire simple est-il critiqué ? Et le deux-tours ?

<details class="corr"><summary>Voir la réponse</summary>

- **Simple** : il peut élire un **perdant de Condorcet** (10 abc, 6 bca, 5 cba : a élu alors que 11 votants sur 21 lui préfèrent chacun des autres).
- **Deux tours** : il ne peut pas élire un perdant de Condorcet, mais il est **non monotone**, **n'incite pas à la participation**, est **manipulable**, **non séparable**, permet la **dictature de la majorité** et n'est **pas Condorcet cohérent** (le gagnant de Condorcet peut être éliminé au 1er tour, Bayrou 2007).

</details>

### Q6. Qu'est-ce qu'une méthode par score ? Quelles propriétés vérifie-t-elle toujours ?

<details class="corr"><summary>Voir la réponse</summary>

Une suite s0 ≤ s1 ≤ … ≤ sm−1 avec s0 < sm−1 : chaque votant donne s0 au dernier, s1 à l'avant-dernier, etc. ; le plus haut total gagne. Cas particuliers : (0, …, 0, 1) = majoritaire simple, (0, 1, …, m − 1) = **Borda**.

Toute méthode par score est **monotone**, **séparable**, **continue** et vérifie la **participation**. Mais **aucune n'est Condorcet cohérente** dès que m > 2 (exemple : diapo 34, Borda élit b alors que c est gagnant de Condorcet).

</details>

### Q7. Définir les méthodes sans classement et le vote par assentiment.

<details class="corr"><summary>Voir la réponse</summary>

Une méthode **sans classement** est un sous-ensemble non vide de {1, …, m} : le nombre de candidats pour lesquels un votant peut voter ; le plus de voix gagne. {1} = uninominal, {2} = deux candidats, {m − 1} = **veto** (voter contre un seul), {1, m − 1} = pour un ou contre un, {1, …, m} = **assentiment** (approval voting : autant qu'on veut). L'assentiment est la méthode non rangée **la moins manipulable** (Fishburn 1981).

</details>

## 3 · Théorèmes

### Q8. Énoncer May, Arrow, l'électeur médian et le jury de Condorcet.

<details class="corr"><summary>Voir la réponse</summary>

- **May** : m = 2, n impair : la majorité est l'unique règle universelle, anonyme, neutre, monotone, à gagnant unique.
- **Arrow** : pour |X| > 2, aucune SWF n'est à la fois universelle, unanime, IIA et sans dictateur.
- **Électeur médian** : si les préférences sont **à pic simple**, le candidat préféré de l'électeur médian est **gagnant de Condorcet** ; la méthode vérifie alors unanimité, IIA et absence de dictateur (on échappe à Arrow en restreignant l'universalité).
- **Jury de Condorcet** : jurés indépendants de même probabilité d'erreur p < 1/2 : la probabilité que la majorité ait raison tend vers 1 quand n → ∞.

Détails et applications : [Ex 7](/fiche.html?src=%2Fai30%2Fvote%2Fexercices%2Fex07-proprietes-median-arrow.md).

</details>

### Q9. Qu'est-ce qu'une préférence à pic simple ?

<details class="corr"><summary>Voir la réponse</summary>

Les candidats sont rangés sur un **axe** A1 < A2 < … < Am (gauche-droite par exemple). Le votant i a un candidat préféré top(i) = Ak et ses préférences **décroissent en s'éloignant** de Ak de chaque côté : pour k < x < y, Ak >i Ax >i Ay, et pour k > x > y, Ak >i Ax >i Ay.

Test pratique : pour tout k, les k premiers candidats du bulletin forment un **intervalle** de l'axe. Conséquence : le dernier de chaque votant est une **extrémité** de l'axe.

</details>

### Q10. Pourquoi dit-on que « celui qui choisit la règle choisit le résultat » ?

<details class="corr"><summary>Voir la réponse</summary>

Parce qu'avec le **même profil**, des règles différentes élisent des candidats différents : sur le profil de la diapo 34, le majoritaire simple élit d, le deux-tours a, Borda b et Condorcet c. De même, dans la méthode par tournoi, l'**ordre des duels** peut faire gagner n'importe quel candidat quand il n'y a pas de gagnant de Condorcet. Arrow montre qu'aucune règle n'est parfaite : il faut **analyser** les propriétés de celle qu'on choisit.

</details>
