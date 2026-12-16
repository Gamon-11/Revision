# Mémo : appariements et allocation

Le chapitre 8 (mariages stables et acceptation différée) et la partie Top Trading Cycles du TD10, sur une page. À recopier sur la feuille A4 ; les exercices de la section appliquent chaque ligne.

## Vocabulaire

| Terme | Définition à écrire |
| --- | --- |
| Marché double | Deux groupes A et B de taille n ; chaque a ∈ A a un ordre total ≻a sur B, chaque b ∈ B un ordre total ≻b sur A (mariages, étudiants et formations, enseignants et UV). |
| Marché simple | Un seul groupe d'agents qui possèdent chacun un bien et ont des préférences sur les biens (desserts du TD10, logements). |
| Appariement | Ensemble de couples C ⊂ A × B où chaque agent apparaît **au plus une fois** : ∀(a, b), (a′, b′) ∈ C, a = a′ ⟺ b = b′. |
| Appariement parfait | Chaque agent apparaît **exactement une fois** : \|C\| = \|A\| = \|B\| = n. Impossible si \|A\| ≠ \|B\|. |
| Paire critique (*blocking pair*) | (a, b) avec (a, b′) ∈ C et (a′, b) ∈ C, telle que **b ≻a b′ et a ≻b a′** : a et b préfèrent tous les deux se mettre ensemble. Un agent seul préfère tout partenaire acceptable à rien. |
| Appariement stable | Parfait et **sans paire critique**. |
| Allocation efficace (Pareto) | Aucune autre allocation n'améliore un agent sans en dégrader un autre. |

**Méthode pour tester la stabilité** : pour chaque agent a de A, parcourir les b qu'il préfère strictement à son partenaire actuel ; (a, b) est critique si b préfère a à son propre partenaire. Écrire les deux préférences : « 1 ≻A 3 et A ≻1 B ».

## Les algorithmes

| Algorithme | Principe | À retenir |
| --- | --- | --- |
| Dynamique libre | Partir d'un appariement parfait quelconque ; tant qu'il existe une paire critique (a, b), apparier a avec b et leurs ex-partenaires a′ et b′ entre eux. | Si elle termine, le résultat est stable, mais elle **peut boucler** ([Ex 1](/fiche.html?src=%2Fai30%2Fappariements%2Fexercices%2Fap01-dynamique-libre.md)). |
| Acceptation différée (AD, Gale-Shapley 1962) | Un groupe **propose**, l'autre **dispose**. Tant qu'un proposant est libre, il propose au préféré de ceux qu'il n'a pas encore sollicités ; le disposant répond « non » ou « peut-être », en lâchant éventuellement son partenaire courant. À la fin, les « peut-être » deviennent des « oui ». | Termine en au plus **n²** propositions ; le résultat est un appariement **parfait et stable**, le **meilleur pour les proposants** et le **pire pour les disposants** parmi les stables. |
| Top Trading Cycles (Gale, Shapley-Scarf 1974) | Marché simple. Chaque agent restant **pointe vers le propriétaire** de son bien préféré parmi les biens restants. Il existe au moins un cycle : chaque agent du cycle reçoit le bien qu'il pointe, et le cycle sort. On recommence. | Résultat **efficace** (Pareto), **individuellement rationnel** (personne ne perd), dans le cœur et **non manipulable**. |
| TTC pour marchés doubles (Abdulkadiroglu-Sönmez 2003) | Chaque a ∈ A pointe vers son b libre préféré ; chaque b qui a reçu une offre pointe vers son a libre préféré ; on apparie les b d'un cycle avec l'agent qu'ils pointent. | Efficace pour A, mais pas forcément stable. |

## Propriétés de l'acceptation différée (à démontrer)

1. **Terminaison en O(n²)** : à chaque tour un proposant propose à un disposant qu'il n'a jamais sollicité ; un même couple n'est jamais considéré deux fois, donc au plus \|A × B\| = n² tours.
2. **C est toujours un appariement** (récurrence) : vrai pour C = ∅ ; un proposant ajouté était libre ; quand un disposant déjà pris accepte, son ancien couple est retiré.
3. **Parfait** : c'est la condition de sortie de la boucle (n proposants, n disposants, un proposant n'est jamais rejeté par tout le monde car un disposant qui a reçu une offre reste pris).
4. **Le sort des proposants ne fait qu'empirer** (ils descendent leur liste), **celui des disposants ne fait que s'améliorer** (ils n'échangent que pour mieux : « les disposants sont rationnels »).
5. **Stable** : supposons (p*, d*) critique. p* préfère d* à son partenaire final, donc il lui a proposé **avant**. d* l'a refusé ou lâché pour quelqu'un de mieux, et son sort ne fait que s'améliorer : d* finit avec un partenaire qu'il préfère à p*. Contradiction.
6. **Optimalité** : quel que soit l'ordre des propositions, AD renvoie C* = {(p, best(p))}, où best(p) est le meilleur partenaire possible de p dans **un** appariement stable. On a aussi C* = {(worst(d), d)} : chaque disposant a son pire partenaire stable. Le choix des proposants **n'est donc pas neutre**.

## Pièges de rédaction

- Une réponse « peut-être » n'est **pas** définitive : écrire chaque proposition sur une ligne, « A propose à 1, qui répond peut-être ; C propose à 1, qui répond peut-être et lâche A ».
- Le théorème d'optimalité dit « le meilleur partenaire **stable** », pas « son premier choix ».
- Avec des listes incomplètes ou \|A\| ≠ \|B\|, il n'y a pas d'appariement parfait : dire « parfait : non » puis étudier la stabilité quand même.
- TTC : on pointe vers l'**agent** qui possède le bien, pas vers le bien ; un agent qui garde son propre bien forme un **cycle de longueur 1**.
- AD est non manipulable **pour les proposants**, mais un disposant peut parfois gagner à mentir.

## Questions de cours

Réponds en 5 lignes max, puis compare.

<details class="corr"><summary>1. Pourquoi la dynamique libre ne suffit-elle pas ?</summary>

Si elle termine, l'appariement obtenu est stable (plus de paire critique). Mais l'ordre dans lequel on traite les paires critiques n'est pas fixé et la dynamique peut **cycler** : en corrigeant une paire critique on en crée une autre, et on revient à l'appariement de départ. AD garantit au contraire la terminaison en au plus n² propositions.

</details>

<details class="corr"><summary>2. L'ordre des proposants dans AD a-t-il une importance ?</summary>

Non pour le résultat : quel que soit l'ordre, AD renvoie {(p, best(p))}, l'appariement stable optimal pour les proposants. L'ordre change seulement la suite des étapes. En revanche, **qui propose** change le résultat : inverser les rôles donne l'appariement stable optimal pour l'autre groupe.

</details>

<details class="corr"><summary>3. Parcoursup : qui propose, et qu'est-ce que ça change ?</summary>

Les **établissements** proposent, les **candidats** disposent. Le résultat est donc le meilleur appariement stable pour les établissements et le pire pour les candidats. Les candidats répondent « oui définitivement », « oui pour le moment » (le « peut-être » d'AD) ou « non ». Les critères d'équité (quotas de boursiers, vœux intra-académiques) modifient le comportement de l'algorithme.

</details>

<details class="corr"><summary>4. Comparer TTC et acceptation différée</summary>

| | AD (Gale-Shapley) | TTC |
| --- | --- | --- |
| Marché | Double (deux groupes avec préférences) | Simple (chacun possède un bien) ou double |
| Garantit | La **stabilité** | L'**efficacité** (Pareto) et la rationalité individuelle |
| Non manipulable | Pour les proposants | Pour tous les agents (marché simple) |
| Ne garantit pas | L'efficacité pour les proposants | La stabilité (en marché double) |

</details>
