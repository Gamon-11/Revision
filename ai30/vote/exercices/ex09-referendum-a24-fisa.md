# Ex 9 : gouvernance par référendum (final A24, problème FISA)

Le problème de 5,5 points réservé aux **FISA** en A24. Il réutilise les idées du CM04 : majorité, abstention (participation), dictature de la majorité et pouvoir de celui qui fixe l'agenda. Pas de calcul difficile : il faut surtout **construire** une suite de référendums et **argumenter**.

## Énoncé

Le président propose des lois par référendum. Chaque citoyen vote pour ou contre ; si la **majorité stricte des participants** (ceux qui ne s'abstiennent pas) vote oui, la loi est adoptée. Les lois redistribuent les richesses.

9 agents, l'agent 1 est le président, l'agent 2 son meilleur ami :

R = ⟨30, 50, 20, 20, 10, 10, 10, 10, 5⟩

Les agents sont **rationnels** : ils votent **pour** si la nouvelle répartition leur est favorable, **contre** si elle leur est défavorable, et **s'abstiennent** s'ils sont neutres.

Exemple (1) : on prélève 10 à ceux qui ont plus de 35 et on répartit entre ceux qui ont moins de 15. Résultat : 5 pour, 1 contre, 3 abstentions, R′ = ⟨30, 40, 20, 20, 12, 12, 12, 12, 7⟩.

1. Montrer que ne pas participer au vote (abstention) revient à voter comme la majorité des participants.
2. Le président peut-il proposer un référendum **unique** pour s'accaparer toutes les richesses ?
3. Donner une suite de référendums permettant au président et à l'agent 2 de se partager toutes les richesses.
4. Comment faire, dans une dernière étape, pour que le président ruine l'agent 2 et garde la plus grande part pour lui ?
5. Discuter et conclure.

## Corrections

<details class="corr"><summary>Correction Q1 : abstention</summary>

Soit p votes pour et q votes contre parmi les participants. La loi passe ssi **p > q**.

- Si p > q (la majorité dit oui) : un vote supplémentaire pour donne p + 1 > q, la loi passe aussi. S'abstenir ou voter oui donne **le même résultat**.
- Si p ≤ q (la majorité, ou l'égalité, dit non) : un vote contre donne p < q + 1, la loi est rejetée aussi. S'abstenir ou voter non donne le même résultat.

Dans les deux cas, le résultat avec abstention est celui qu'on aurait obtenu en votant **comme la majorité des participants** (en cas d'égalité p = q, la « majorité » est le rejet). L'abstentionniste laisse les autres décider à sa place : sa voix n'est jamais décisive.

</details>

<details class="corr"><summary>Correction Q2 : un seul référendum ?</summary>

**Non.** Si le président prend tout, les 8 autres agents passent à 0 ; ils ont tous une richesse > 0, donc ils **perdent** et votent **contre**. Seul le président vote pour : 1 pour, 8 contre, la loi est rejetée.

Plus généralement, une loi passe seulement si les gagnants sont **plus nombreux** que les perdants (les neutres s'abstiennent). Il faut donc procéder par étapes, en ne faisant perdre qu'une **minorité** à chaque fois.

</details>

<details class="corr"><summary>Correction Q3 : la suite de référendums</summary>

Idée : à chaque référendum, on ne fait qu'**une seule victime** et **deux bénéficiaires** (1 et 2) ; les autres, non concernés, s'abstiennent.

Référendum k (pour k = 3, …, 9) : « on prélève toute la richesse de l'agent k et on la partage entre les agents 1 et 2 ».

- Pour : agents 1 et 2 (ils gagnent) → **2**
- Contre : agent k → **1**
- Abstention : les 6 autres (neutres)

2 > 1 : **adopté**. Après 7 référendums (agents 3 à 9), les agents 3 à 9 ont 0 et les agents 1 et 2 se partagent la richesse totale **165** (par exemple en parts égales à chaque étape : 1 → 30 + 42,5 = 72,5 ; 2 → 50 + 42,5 = 92,5).

| Étape | Victime | Prélevé | Vote |
| --- | --- | --- | --- |
| 1 | agent 3 | 20 | 2 pour, 1 contre |
| 2 | agent 4 | 20 | 2 pour, 1 contre |
| 3 à 6 | agents 5 à 8 | 10 chacun | 2 pour, 1 contre |
| 7 | agent 9 | 5 | 2 pour, 1 contre |

On peut aller plus vite en prenant 2 victimes avec 3 bénéficiaires, etc., mais la version à une victime est la plus simple à justifier.

</details>

<details class="corr"><summary>Correction Q4 : ruiner l'agent 2</summary>

Prendre directement tout à l'agent 2 pour le donner au président donne 1 pour, 1 contre : **égalité, rejeté** (majorité stricte). Il faut des **alliés**, et les agents 3 à 9, ruinés, sont des alliés bon marché : la moindre miette les rend favorables.

Dernier référendum : « on prélève toute la richesse de l'agent 2 ; on donne une petite somme ε à chacun des agents 3 à 9 (ou au moins à deux d'entre eux) et le reste au président ».

- Pour : agent 1 et les agents 3 à 9 → **8** (ou au moins 3)
- Contre : agent 2 → **1**

**Adopté.** Le président garde presque tout (total − 7ε), l'agent 2 est ruiné.

</details>

<details class="corr"><summary>Correction Q5 : discussion</summary>

- **Pouvoir de l'agenda** : celui qui choisit les questions et leur ordre contrôle le résultat, comme dans la méthode par tournoi (ex 5.4). Chaque vote est « démocratique », la suite ne l'est pas.
- **Dictature de la majorité** et **diviser pour régner** : à chaque étape une majorité (parfois de 2 contre 1) dépouille une minorité, et les autres, neutres, laissent faire.
- **Abstention** (Q1) : les neutres laissent une toute petite coalition décider, jusqu'à 2 personnes.
- **Rationalité myope** : les agents votent étape par étape sans anticiper la suite ; l'agent 2 vote pour les premières lois qui finiront par le ruiner.
- Garde-fous possibles : **quorum** de participation, **majorité qualifiée** (2/3), protection constitutionnelle des minorités, interdiction des lois ciblant nommément des individus, votants qui anticipent (raisonnement par récurrence arrière, théorie des jeux).

Conclusion : la majorité simple, même avec des votants rationnels et sincères, ne protège pas contre un président qui contrôle l'agenda.

</details>
