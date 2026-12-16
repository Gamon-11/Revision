# Ex 11 : représenter les préférences des agents (TD04 exercice 4, final A21)

L'exercice 4 du TD04 v2.1.2 : passer d'un score à une relation, d'une relation à un score, puis démontrer que l'ordre lexicographique est un préordre total représentable par un score. Ce sont des démonstrations courtes à rédiger proprement.

## Énoncé

Soit ≿ une relation **réflexive, transitive et totale** (un préordre total) sur un ensemble fini E. On admet qu'elle peut être représentée par une fonction de valeur V≿ : E → ℕ telle que a ≿ b ⟺ V≿(a) ≥ V≿(b).

1. Donne le graphe complet de la relation représentée par les scores :

| a | b | c | d | e | f | g |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | 9 | 23 | 4 | 9 | 12 | 4 |

2. Propose une représentation de la relation :

R = {(a, a), (a, d), (a, f), (b, a), (b, b), (b, c), (b, d), (b, f), (c, a), (c, b), (c, c), (c, d), (c, f), (d, d), (d, f), (e, a), (e, b), (e, c), (e, d), (e, e), (f, f), (e, f)}

**La relation inconnue.** Soient ≿₁ et ≿₂ deux préordres totaux sur E, et R définie par :

a R b ⟺ (a ≿₁ b et non(b ≿₁ a)) ou (a ≿₁ b et b ≿₁ a et a ≿₂ b).

3. Montre que R est réflexive et transitive.
4. Montre que R est totale.
5. Montre que, pour N assez grand, U := N·V≿₁ + V≿₂ représente R.
6. Quel type de relation est R ?

## 1 · Du score à la relation

<details class="corr"><summary>Voir la correction</summary>

On range les éléments par score décroissant ; deux éléments de même score sont **indifférents** :

**c (23) ≻ f (12) ≻ b ~ e (9) ≻ a (5) ≻ d ~ g (4)**

Le graphe complet contient un arc x → y dès que V(x) ≥ V(y) :

- une **boucle** sur chaque élément (réflexivité) : 7 arcs ;
- un arc de chaque élément vers chaque élément de score strictement plus petit : c → 6 éléments, f → 5, b et e → 3 chacun (a, d, g), a → 2 (d, g), soit 6 + 5 + 3 + 3 + 2 = 19 arcs ;
- deux arcs **dans les deux sens** pour chaque paire indifférente : b ↔ e et d ↔ g, soit 4 arcs.

Total : 7 + 19 + 4 = **30 arcs**. Sur la copie, dessine les 5 classes de haut en bas, les doubles flèches b ↔ e et d ↔ g, et indique que les arcs « vers le bas » sont implicites par transitivité.

</details>

## 2 · De la relation au score

<details class="corr"><summary>Voir la correction</summary>

**Méthode** : pour chaque x, compter les y tels que x R y (le nombre d'éléments que x « domine ou égale »). Pour un préordre total, ce nombre représente la relation.

| x | y tels que x R y | V(x) |
| --- | --- | --- |
| e | a, b, c, d, e, f | **6** |
| b | a, b, c, d, f | **5** |
| c | a, b, c, d, f | **5** |
| a | a, d, f | **3** |
| d | d, f | **2** |
| f | f | **1** |

**Ordre : e ≻ b ~ c ≻ a ≻ d ≻ f.** b et c sont indifférents : (b, c) et (c, b) sont tous deux dans R.

Représentation possible : V(e) = 6, V(b) = V(c) = 5, V(a) = 3, V(d) = 2, V(f) = 1 (ou toute fonction strictement croissante de ces valeurs, par exemple 4, 3, 3, 2, 1, 0 en tassant). On vérifie que R est totale et transitive, et que x R y ⟺ V(x) ≥ V(y) pour les 36 couples ✓.

</details>

## 3 · R est réflexive et transitive

<details class="corr"><summary>Voir la correction</summary>

Notons a ≻₁ b pour « a ≿₁ b et non(b ≿₁ a) » (préférence stricte) et a ~₁ b pour « a ≿₁ b et b ≿₁ a » (indifférence). Alors a R b ⟺ a ≻₁ b ou (a ~₁ b et a ≿₂ b).

**Réflexivité** : a ≿₁ a (≿₁ réflexive), donc a ~₁ a ; et a ≿₂ a (≿₂ réflexive). Le second cas s'applique : **a R a**.

**Transitivité** : supposons a R b et b R c. Quatre cas :

- a ≻₁ b et b ≻₁ c : alors a ≻₁ c (transitivité de la partie stricte d'un préordre), donc a R c.
- a ≻₁ b et b ~₁ c : alors a ≻₁ c. En effet a ≿₁ c par transitivité ; et si c ≿₁ a, alors b ≿₁ c ≿₁ a donnerait b ≿₁ a, contradiction. Donc a R c.
- a ~₁ b et b ≻₁ c : symétrique du cas précédent, a ≻₁ c, donc a R c.
- a ~₁ b et b ~₁ c : alors a ~₁ c, et a ≿₂ b ≿₂ c donne a ≿₂ c. Donc a R c.

Dans tous les cas **a R c** : R est transitive.

</details>

## 4 · R est totale

<details class="corr"><summary>Voir la correction</summary>

Soient a, b ∈ E. Comme ≿₁ est totale, on a a ≻₁ b, ou b ≻₁ a, ou a ~₁ b.

- Si a ≻₁ b : a R b. Si b ≻₁ a : b R a.
- Si a ~₁ b : ≿₂ est totale, donc a ≿₂ b (et alors a R b) ou b ≿₂ a (et alors b R a).

Dans tous les cas, a R b ou b R a : **R est totale**.

</details>

## 5 · U = N·V₁ + V₂ représente R

<details class="corr"><summary>Voir la correction</summary>

Notons V₁ = V≿₁ et V₂ = V≿₂, à valeurs dans ℕ. E est fini, donc V₂ est bornée : soit D = max V₂ − min V₂. On prend **N > D** (par exemple N = max V₂ + 1).

Montrons a R b ⟺ U(a) ≥ U(b).

- **Si a ≻₁ b** : V₁(a) > V₁(b), donc V₁(a) − V₁(b) ≥ 1 (entiers). Alors U(a) − U(b) = N·(V₁(a) − V₁(b)) + (V₂(a) − V₂(b)) ≥ N − D > 0. Donc U(a) > U(b).
- **Si b ≻₁ a** : symétriquement, U(b) > U(a), donc non(U(a) ≥ U(b)). Et non(a R b) : cohérent.
- **Si a ~₁ b** : V₁(a) = V₁(b), donc U(a) − U(b) = V₂(a) − V₂(b), et U(a) ≥ U(b) ⟺ a ≿₂ b ⟺ a R b.

Donc **U représente R** dès que N > max V₂ − min V₂. Il faut un N grand pour que la moindre différence sur ≿₁ l'emporte sur **toute** différence sur ≿₂.

</details>

## 6 · Nature de R

<details class="corr"><summary>Voir la correction</summary>

R est un **préordre total** (réflexive, transitive, totale) : c'est le **préordre lexicographique** de ≿₁ puis ≿₂. On compare d'abord selon ≿₁ ; on ne regarde ≿₂ que pour départager les ex æquo de ≿₁, comme l'ordre alphabétique compare la deuxième lettre seulement si les premières sont égales. R raffine ≿₁.

Lien avec le vote : c'est exactement ce que fait une **règle de départage** (tie-break) appliquée après un score. Si ≿₂ est un ordre strict (antisymétrique), R l'est aussi.

</details>
