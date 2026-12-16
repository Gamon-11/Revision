# Ex 6 : allocation de ressources et graphe d'envie (final A22)

Exercice 6 du final A22. Il ajoute à TTC une notion très utile pour la rédaction : le graphe d'amélioration E_σ, qui permet de prouver qu'une allocation est ou n'est pas efficace.

## Énoncé

Six agents A, B, C, D, E, F ; chacun possède une ressource (A possède a, B possède b, etc.). Préférences :

| Choix | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1er | c | c | c | b | a | b |
| 2e | b | e | a | e | c | d |
| 3e | d | f | e | f | b | e |
| 4e | a | d | f | d | d | f |
| 5e | e | b | b | c | f | a |
| 6e | f | a | d | a | e | c |

1. a) L'allocation σ₀ = {(A, a), (B, b), (C, c), (D, d), (E, e), (F, f)} est-elle efficace ?
   b) Pour une allocation σ, on définit (i, j) ∈ E_σ ⟺ σ(j) ≻i σ(i). Représente le graphe de E_σ₀ et interprète-le.
   c) Exécute Top Trading Cycles pas à pas. Donne l'allocation finale σ*.
2. *(Bonus)* À quel point ce profil est-il consensuel ? Comment le mesurer ? Serait-ce intéressant dans un contexte de vote ? D'allocation ?

## 1a · σ₀ est-elle efficace ?

<details class="corr"><summary>Voir la correction</summary>

Rangs de chacun pour son propre bien : A 4e, B 5e, C **1er**, D 4e, E **6e**, F 4e.

**Non, σ₀ n'est pas efficace (au sens de Pareto)**. Il suffit d'un contre-exemple : E et F échangent leurs ressources.

- E reçoit f (5e choix) au lieu de e (6e) : **mieux**.
- F reçoit e (3e choix) au lieu de f (4e) : **mieux**.
- Les autres ne changent pas.

Cette allocation domine σ₀ au sens de Pareto.

</details>

## 1b · Le graphe E_σ₀

<details class="corr"><summary>Voir la correction</summary>

Arc i → j si **i préfère la ressource de j à la sienne** : c'est un graphe d'**envie**. Pour chaque agent, on prend les biens classés au-dessus du sien :

| Agent | Biens préférés au sien | Arcs |
| --- | --- | --- |
| A (a, 4e) | c, b, d | A → C, A → B, A → D |
| B (b, 5e) | c, e, f, d | B → C, B → E, B → F, B → D |
| C (c, 1er) | aucun | aucun |
| D (d, 4e) | b, e, f | D → B, D → E, D → F |
| E (e, 6e) | a, c, b, d, f | E → A, E → C, E → B, E → D, E → F |
| F (f, 4e) | b, d, e | F → B, F → D, F → E |

18 arcs. C n'a aucun arc sortant : il a déjà son premier choix.

**Interprétation** : un **cycle** de E_σ est un échange qui améliore **strictement** tous ses participants (chacun prend le bien de son successeur). Par exemple E → F → E, ou B → D → B, ou A → B → E → A.

**Propriété** : σ est efficace **si et seulement si** E_σ n'a **aucun cycle**. Une amélioration de Pareto est une permutation des biens ; on la découpe en cycles, et chaque agent qui change de bien doit le préférer strictement, donc chaque cycle de la permutation est un cycle de E_σ. E_σ₀ a des cycles, ce qui confirme que σ₀ n'est pas efficace.

</details>

## 1c · Top Trading Cycles

<details class="corr"><summary>Voir la correction</summary>

**Étape 1** : A → C (veut c), B → C (c), **C → C** (c), D → B (b), E → A (a), F → B (b). Cycle : **C → C**. C garde c.

**Étape 2** (restent a, b, d, e, f) : A → B (b), B → E (e), D → B (b), E → A (a), F → B (b). Cycle : **A → B → E → A**. A reçoit b, B reçoit e, E reçoit a.

**Étape 3** (restent d, f) : D → F (f), F → D (d). Cycle **D → F → D** : D reçoit f, F reçoit d.

**σ* = {(A, b), (B, e), (C, c), (D, f), (E, a), (F, d)}**

| Agent | Rang dans σ₀ | Rang dans σ* |
| --- | --- | --- |
| A | 4 | 2 |
| B | 5 | 2 |
| C | 1 | 1 |
| D | 4 | 3 |
| E | 6 | 1 |
| F | 4 | 2 |

Tout le monde est au moins aussi bien qu'avec σ₀. σ* est **efficace** : E_σ* n'a pas de cycle (vérifié en énumérant les 720 allocations : aucune ne domine σ*).

</details>

## 2 · Bonus : idiosyncrasie des préférences

<details class="corr"><summary>Voir la correction</summary>

Le profil est **assez consensuel en tête** : trois agents sur six (A, B, C) placent c en premier, deux (D, F) placent b. Il n'y a que 3 premiers choix différents pour 6 agents.

**Mesures possibles** : nombre de premiers choix distincts ; distance de Kendall moyenne entre les ordres des agents (0 = tous identiques) ; écart des rangs de chaque bien.

- **En vote**, le consensus est une **bonne** nouvelle : un candidat apprécié de tous (ici c) s'impose et les paradoxes sont moins probables.
- **En allocation**, c'est l'**inverse** : si tout le monde veut le même bien, un seul l'obtient et les autres sont déçus. Des préférences **idiosyncratiques** (chacun aime des choses différentes) permettent de satisfaire tout le monde.

Remarque à faire : la même diversité est un problème pour le vote et une chance pour le partage de ressources.

</details>
