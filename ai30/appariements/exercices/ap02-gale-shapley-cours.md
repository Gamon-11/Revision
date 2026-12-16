# Ex 2 : acceptation différée dans les deux sens

Les diapos 8 et 16 du chapitre 8, avec tes deux déroulés de cours : on applique Gale-Shapley au même marché, d'abord avec les lettres qui proposent, puis avec les chiffres. Le but est de comprendre pourquoi le choix des proposants n'est pas neutre.

## Énoncé

Même marché que dans l'[Ex 1](/fiche.html?src=%2Fai30%2Fappariements%2Fexercices%2Fap01-dynamique-libre.md) :

| ≻A | ≻B | ≻C | | ≻1 | ≻2 | ≻3 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | | C | A | C |
| 3 | 2 | 1 | | A | B | B |
| 2 | 3 | 3 | | B | C | A |

1. Applique l'acceptation différée, les lettres proposant (ordre A, B, C).
2. Même question, les chiffres proposant (ordre 1, 2, 3).
3. Compare les deux résultats. Combien y a-t-il d'appariements stables ?

## 1 · Les lettres proposent

<details class="corr"><summary>Voir la correction</summary>

| # | Proposition | Réponse | Engagements après l'étape |
| --- | --- | --- | --- |
| 1 | A → 1 | peut-être (1 était libre) | (A, 1) |
| 2 | B → 1 | **non** : A ≻1 B | (A, 1) |
| 3 | B → 2 | peut-être | (A, 1) (B, 2) |
| 4 | C → 2 | **non** : B ≻2 C | (A, 1) (B, 2) |
| 5 | C → 1 | peut-être, **lâche A** : C ≻1 A | (C, 1) (B, 2) |
| 6 | A → 3 | peut-être | (C, 1) (B, 2) (A, 3) |

Plus personne n'est libre : les « peut-être » deviennent des « oui ».

**Résultat : {(A, 3), (B, 2), (C, 1)}**, le même que celui de la dynamique libre de l'Ex 1. 6 propositions, bien moins que la borne n² = 9.

</details>

## 2 · Les chiffres proposent (diapo 16)

<details class="corr"><summary>Voir la correction</summary>

| # | Proposition | Réponse | Engagements après l'étape |
| --- | --- | --- | --- |
| 1 | 1 → C | peut-être | (1, C) |
| 2 | 2 → A | peut-être | (1, C) (2, A) |
| 3 | 3 → C | **non** : 1 ≻C 3 | (1, C) (2, A) |
| 4 | 3 → B | peut-être | (1, C) (2, A) (3, B) |

**Résultat : {(A, 2), (B, 3), (C, 1)}**, en 4 propositions.

</details>

## 3 · Comparaison

<details class="corr"><summary>Voir la correction</summary>

| Agent | Lettres proposent | Chiffres proposent | Qui y gagne ? |
| --- | --- | --- | --- |
| A | 3 (2e choix) | 2 (3e choix) | lettres proposantes |
| B | 2 (2e choix) | 3 (3e choix) | lettres proposantes |
| C | 1 (2e choix) | 1 (2e choix) | identique |
| 1 | C (1er choix) | C (1er choix) | identique |
| 2 | B (2e choix) | A (1er choix) | chiffres proposants |
| 3 | A (3e choix) | B (2e choix) | chiffres proposants |

En énumérant les 3! = 6 appariements parfaits, on trouve **exactement deux appariements stables** : ce sont les deux résultats ci-dessus.

- Quand les lettres proposent, **chaque lettre** a son meilleur partenaire stable et **chaque chiffre** son pire : c'est le théorème C* = {(p, best(p))} = {(worst(d), d)}.
- Quand on inverse les rôles, c'est l'inverse.
- Aucun agent n'est strictement mieux comme disposant que comme proposant : le groupe qui propose est **avantagé**. Ta note de cours le dit ainsi : « les proposants sont assurés d'avoir au moins aussi bien que les disposants ». Pour le rédiger proprement, dis plutôt que chaque proposant obtient le meilleur partenaire qu'il puisse avoir dans un appariement stable.

**Réponse à la diapo 6 (« l'ordre des proposants est-il important ? »)** : non. Si on fait proposer C avant A et B, les étapes changent mais le résultat final est le même, car il est caractérisé par best(p). Ce qui compte, c'est **quel groupe** propose.

</details>
