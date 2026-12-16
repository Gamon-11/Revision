# Mémo : jeux, négociation et enchères

Le TD9 et les exercices de théorie des jeux des annales, sur une page : forme normale et équilibres de Nash, jeux séquentiels et équilibre parfait, négociation alternée (Rubinstein), enchère de Vickrey. À recopier sur la feuille A4.

## Vocabulaire

| Terme | Définition à écrire |
| --- | --- |
| Jeu sous forme normale | Joueurs, ensemble de stratégies de chacun, gains pour chaque profil de stratégies. À 2 joueurs : une **bimatrice** (ligne = joueur 1, colonne = joueur 2, case = (gain 1, gain 2)). |
| Meilleure réponse BR_i(s₋ᵢ) | Ensemble des stratégies de i qui maximisent son gain quand les autres jouent s₋ᵢ. Peut contenir plusieurs stratégies (indifférence). |
| Équilibre de Nash | Profil où **chaque** joueur joue une meilleure réponse aux autres : personne ne gagne à dévier **seul**. |
| Stratégie dominante | Meilleure réponse à **toutes** les stratégies des autres (faiblement : jamais pire ; strictement : toujours mieux). |
| Stratégie mixte | Loi de probabilité sur les stratégies pures. Tout jeu fini a au moins un équilibre de Nash en mixte (Nash, 1950). |
| Jeu séquentiel | Arbre : chaque nœud est à un joueur, les feuilles portent les gains. **Stratégie pure** = un choix en **chaque** nœud du joueur, même ceux qui ne seront pas atteints. |
| Équilibre parfait en sous-jeu (SPE) | Profil qui induit un équilibre de Nash dans **chaque sous-jeu**. On le calcule par **induction arrière** (des feuilles vers la racine). Il élimine les **menaces non crédibles**. |
| Optimum de Pareto | Aucune autre issue n'améliore un joueur sans en dégrader un autre. |
| Optimum utilitariste | Issue qui maximise la **somme** des gains. |

## Méthodes

**Nash en pur sur une bimatrice** : souligner le meilleur gain du joueur 1 dans chaque **colonne** et le meilleur gain du joueur 2 dans chaque **ligne**. Les cases doublement soulignées sont les équilibres de Nash.

**Nash en mixte (2 × 2)** : le joueur 1 joue H avec probabilité p, le joueur 2 joue G avec probabilité q. À l'équilibre complètement mixte, **chacun rend l'autre indifférent** : p se calcule avec les gains du **joueur 2**, q avec ceux du **joueur 1**. Tracer les deux correspondances de meilleure réponse dans le carré [0, 1]² : les équilibres sont leurs intersections.

**Induction arrière** : au dernier nœud, le joueur choisit son meilleur gain ; on remplace le nœud par ce gain et on remonte. Écrire le SPE comme **un profil de stratégies complètes**, puis donner sa **valeur** (les gains obtenus).

## Négociation alternée (gâteau de taille 1)

A propose au tour 1, B au tour 2, etc. L'offre (x, 1 − x) donne x à A. En cas d'indifférence, on **accepte**.

| Modèle | Gains si accord au tour t | Résultat clé |
| --- | --- | --- |
| Coûts fixes | gA = x − (t − 1)cA, gB = 1 − x − (t − 1)cB | Le **plus patient** (plus petit coût) l'emporte. Horizon infini : si cA < cB, A prend tout ; si cA > cB, A n'obtient que cB. |
| Taux d'escompte δ | gA = δ^(t−1)·x, gB = δ^(t−1)·(1 − x) | N tours : A obtient x_N = (1 − (−δ)^N)/(1 + δ). Horizon infini : **1/(1 + δ)** pour A, δ/(1 + δ) pour B. |

Dans tous les cas, l'accord a lieu **dès le premier tour** : le proposant offre à l'autre exactement ce qu'il obtiendrait en refusant.

**Récurrence à retenir** : si s_{t+1} est la part du proposant au tour t + 1, au tour t le proposant laisse au répondant exactement s_{t+1} − c_répondant (coûts fixes, au moins 0) ou δ·s_{t+1} (escompte), et garde le reste.

## Enchères

| Enchère | Règle | Stratégie |
| --- | --- | --- |
| Anglaise | Prix montant public, le dernier enchérisseur paie son prix | Rester tant que prix < valeur |
| Hollandaise | Prix descendant, le premier qui accepte paie ce prix | Équivalente au premier prix sous pli |
| Premier prix sous pli scellé | Le plus offrant paie **son** offre | Il faut **sous-enchérir** (offrir moins que sa valeur) |
| **Vickrey** (second prix sous pli scellé) | Le plus offrant paie la **deuxième** offre | Offrir **sa vraie valeur** est faiblement dominant : mécanisme **sincère** |

## Pièges de rédaction

- Une stratégie pure dans un jeu séquentiel précise une action **à chaque nœud** du joueur : dans le TD9, le joueur I a 4 stratégies (AC, AD, BC, BD), pas 3.
- Un équilibre de Nash n'est pas forcément parfait : il peut reposer sur une **menace non crédible** dans un nœud jamais atteint.
- Ne pas confondre « équilibre de Nash » et « optimum » : le dilemme du prisonnier a un seul Nash, qui n'est pas Pareto-optimal.
- « Faiblement dominante » : jamais strictement pire, quel que soit ce que font les autres. Il faut traiter **tous les cas** (ici : gagner ou perdre l'enchère, en disant la vérité ou non).
