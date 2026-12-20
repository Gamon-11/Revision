# Chapitre 1 : forme standard et premiers modèles

Les exercices du §1.4 du poly. Lis l'énoncé, écris ta réponse sur papier, puis ouvre la correction. Chaque modèle suit les 4 étapes du prof :

<div class="legende"><span class="par">Paramètres</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine</span></div>

## §1.4.1 Problème de production simplifié

Deux produits A et B passent par la découpe puis l'emballage. Une unité de A demande 2 h de découpe et 3 h d'emballage ; une unité de B, 2 h de découpe et 1 h d'emballage. On dispose de 200 h de découpe et 100 h d'emballage. Les profits unitaires sont 20 € pour A et 10 € pour B. Quelles quantités produire pour maximiser le profit ?

<details class="corr"><summary>Voir la correction</summary>

C'est le problème d'**allocation de ressources** du §1.1 avec 2 produits et 2 ressources.

<div class="plm var">

**1 · Variables de décision**

- x<sub>A</sub> = nombre d'unités de A fabriquées
- x<sub>B</sub> = nombre d'unités de B fabriquées

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens max">MAX</span>

```latex
\max\ 20\,x_A + 10\,x_B
```

> **Pourquoi max ?** L'énoncé parle de **profit** : on en veut le plus possible.

</div>

<div class="plm ctr">

**3 · Contraintes** (capacité de chaque atelier)

```latex
\begin{aligned}
2x_A + 2x_B &\le 200 &&\text{(découpe)}\\
3x_A + x_B &\le 100 &&\text{(emballage)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

x<sub>A</sub>, x<sub>B</sub> ≥ 0.

</div>

**Résolution (graphique, 2 variables).** Les sommets du domaine sont (0, 0), (33,3 ; 0) et (0, 100). Le point (0, 100) vérifie les deux contraintes à égalité (2·100 = 200 et 100 = 100). Profit : 20·33,3 = 667 € contre 10·100 = **1 000 €**. L'optimum est donc **x<sub>A</sub> = 0, x<sub>B</sub> = 100**, profit 1 000 €. A rapporte plus par unité mais consomme 3 h d'emballage, la ressource la plus rare : par heure d'emballage, B rapporte 10 € et A seulement 6,7 €.

</details>

## Ex 1 : forme standard

Mettre sous forme standard :

```latex
\max\ x + 2y + 3z \quad \text{s.c.}\quad 6 \le x + y + z \le 15,\quad x \ge 2,\ y \ge 0,\ z \ge 0
```

<details class="corr"><summary>Indice</summary>

Forme standard du cours : max, contraintes d'égalité, toutes les variables ≥ 0. Il y a ici trois choses à régler : la borne x ≥ 2, la contrainte double et les inégalités.

</details>

<details class="corr"><summary>Voir la correction</summary>

1. **x ≥ 2** : on pose x' = x − 2, donc x' ≥ 0 et x = x' + 2.
2. **Contrainte double** : 6 ≤ x' + 2 + y + z ≤ 15, soit 4 ≤ x' + y + z ≤ 13. On la coupe en deux.
3. **≤ 13** : on **ajoute** une variable d'écart s₁ ≥ 0. **≥ 4** : on **retranche** une variable de surplus s₂ ≥ 0.
4. **Objectif** : x + 2y + 3z = x' + 2y + 3z + 2. La constante 2 ne change pas la solution optimale : on la garde à part (on l'ajoutera à la valeur finale).

```latex
\begin{aligned}
\max\ & x' + 2y + 3z\ (+2)\\
\text{s.c. } & x' + y + z + s_1 = 13\\
& x' + y + z - s_2 = 4\\
& x',\, y,\, z,\, s_1,\, s_2 \ge 0
\end{aligned}
```

</details>

## Ex 2 : forme standard puis résolution

```latex
\max\ x_1 + 4x_2 + x_3 \quad\text{s.c.}\quad 2x_1 - 2x_2 + x_3 = 4,\quad x_1 - x_3 = 1,\quad x_2 \ge 0,\ x_3 \ge 0
```

<details class="corr"><summary>Indice</summary>

x₁ n'a pas de contrainte de signe. Le cours donne deux méthodes : x₁ = u − v, ou éliminer x₁ avec une égalité (comme dans l'exemple 1.6 → 1.7 du poly).

</details>

<details class="corr"><summary>Voir la correction</summary>

**Forme standard.** x₁ est libre : on écrit x₁ = u − v avec u, v ≥ 0.

```latex
\max\ u - v + 4x_2 + x_3 \quad\text{s.c.}\quad 2u - 2v - 2x_2 + x_3 = 4,\quad u - v - x_3 = 1,\quad u, v, x_2, x_3 \ge 0
```

**Résolution par élimination** (méthode de l'exemple 1.6). La 2ᵉ contrainte donne **x₁ = 1 + x₃**. On remplace dans la 1ʳᵉ :

```latex
2(1+x_3) - 2x_2 + x_3 = 4 \;\Longrightarrow\; 3x_3 - 2x_2 = 2 \;\Longrightarrow\; x_2 = \tfrac{3x_3 - 2}{2}
```

x₂ ≥ 0 impose x₃ ≥ 2/3. L'objectif devient :

```latex
x_1 + 4x_2 + x_3 = (1 + x_3) + 2(3x_3 - 2) + x_3 = 8x_3 - 3
```

Rien n'empêche x₃ de grandir : l'objectif tend vers +∞. **Le problème est non borné** (pas d'optimum fini). Exemple : x₃ = 2 donne x₂ = 2, x₁ = 3 et une valeur 13 ; x₃ = 10 donne 77, etc.

> **À retenir.** Un PL peut avoir une solution optimale, être **non borné** (comme ici) ou **infaisable** (aucun point ne vérifie les contraintes). Dire « non borné » avec la direction qui le montre est la réponse attendue.

</details>

## Ex 3 : linéariser une valeur absolue

```latex
\min\ |x| + y + z \quad\text{s.c.}\quad x + y \le 1,\quad 2x + z = 3,\quad y, z \ge 0
```

<details class="corr"><summary>Indice</summary>

|x| n'est pas linéaire, et x n'a pas de signe. Une seule substitution règle les deux problèmes.

</details>

<details class="corr"><summary>Voir la correction</summary>

On pose **x = u − v** avec u, v ≥ 0 et on remplace **|x| par u + v**. Comme on minimise, l'optimum met l'une des deux à 0 (sinon on diminuerait les deux de la même quantité et l'objectif baisserait), donc u + v vaut bien |x|.

Ensuite : min → max (−f), variable d'écart s pour la contrainte ≤.

```latex
\begin{aligned}
\max\ & -u - v - y - z\\
\text{s.c. } & u - v + y + s = 1\\
& 2u - 2v + z = 3\\
& u, v, y, z, s \ge 0
\end{aligned}
```

**Pour vérifier (non demandé).** z = 3 − 2x ≥ 0 impose x ≤ 1,5 et y ≤ 1 − x avec y ≥ 0 impose x ≤ 1. Pour 0 ≤ x ≤ 1, avec y = 0 : f = x + 3 − 2x = 3 − x, minimal en x = 1. Pour x < 0, f = 3 − 3x + y > 3. L'optimum est **x = 1, y = 0, z = 1, valeur 2** (u = 1, v = 0).

</details>

## Ex 4 : minimiser une fonction linéaire par morceaux

f(x) = max(c₁ᵀx + d₁, c₂ᵀx + d₂, …, cₚᵀx + dₚ). Transformer « min f(x) s.c. Ax = b, x ≥ 0 » en programme linéaire.

<details class="corr"><summary>Voir la correction</summary>

f est le **maximum** de p fonctions affines : on minimise un max, c'est un **min max**. On ajoute une variable f (ou t) qui majore chaque morceau et on la minimise.

<div class="plm var">

**1 · Variables de décision**

- x (le vecteur d'origine)
- f = la valeur de la fonction, majorant de tous les morceaux

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ f
```

> **Pourquoi min ?** L'énoncé demande de minimiser f(x). Comme on pousse f vers le bas, à l'optimum f est collé au plus grand des morceaux : f = max(cᵢᵀx + dᵢ).

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
c_i^T x + d_i &\le f && \forall i \in \{1,\dots,p\}\\
Ax &= b
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

x ≥ 0, f libre (ou f ≥ 0 si les morceaux sont positifs).

</div>

> **Pourquoi ça marche** (le dessin de tes notes) : chaque cᵢᵀx + dᵢ est une droite, f est l'« enveloppe du dessus ». Elle est convexe, donc la minimiser revient à trouver le point le plus bas au-dessus de toutes les droites. Attention : l'astuce marche pour **min** d'un max (ou max d'un min), pas pour max d'un max.

</details>

## Ex 5 : alliage

Produire 1 000 lb d'un alliage à 30 % de métal A et 70 % de métal B en mélangeant 5 alliages :

| Alliage | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| % A | 10 | 25 | 50 | 75 | 95 |
| % B | 90 | 75 | 50 | 25 | 5 |
| Prix / lb | 5 | 4 | 3 | 2 | 1,50 |

Trouver le mélange le moins cher.

<details class="corr"><summary>Voir la correction</summary>

<div class="plm var">

**1 · Variables de décision**

- xᵢ = quantité (en lb) d'alliage i utilisée, i = 1…5

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ 5x_1 + 4x_2 + 3x_3 + 2x_4 + 1{,}5\,x_5
```

> **Pourquoi min ?** « Determine the least expensive combination » : c'est un **coût**.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
x_1 + x_2 + x_3 + x_4 + x_5 &= 1000 &&\text{(quantité produite)}\\
0{,}10x_1 + 0{,}25x_2 + 0{,}50x_3 + 0{,}75x_4 + 0{,}95x_5 &= 300 &&\text{(30 \% de A)}
\end{aligned}
```

C'est une **contrainte de proportion** : 300 lb de A dans 1 000 lb. La contrainte sur B (0,90x₁ + … = 700) est **redondante** : elle vaut (1re) − (2e). On peut l'écrire, mais elle n'apporte rien.

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ≥ 0.

</div>

<div class="piege">

**Corrections de tes notes.** Ta 2ᵉ version (10x₁ + 25x₂ + … = 30 000, en pourcentages) est juste. La 1ʳᵉ ne l'était pas : « Σ qᵢ < 1000 » doit être une **égalité** (on veut exactement 1 000 lb), et « Σ q<sub>iA</sub> = 700 » inversait A et B.

</div>

**Solution optimale** (calculée au solveur, non demandée) : 800 lb d'alliage 2 et 200 lb d'alliage 3, pour **3 800 $**.

</details>

## Ex 6 : pièces détachées

Cinq pièces passent par la fonderie puis la finition. Heures de travail pour 100 unités :

| Pièce | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Fonderie | 2 | 1 | 3 | 3 | 1 |
| Finition | 3 | 2 | 2 | 1 | 1 |
| Profit (pour 100 unités) | 30 | 20 | 40 | 25 | 10 |

Capacités du mois : 700 h en fonderie, 1 000 h en finition. Quelles quantités fabriquer pour maximiser le profit ?

<details class="corr"><summary>Voir la correction</summary>

Encore une **allocation de ressources** (§1.1) : 5 produits, 2 ressources.

<div class="plm var">

**1 · Variables de décision**

- xᵢ = quantité de pièce i fabriquée dans le mois, **en centaines d'unités** (l'unité des données)

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens max">MAX</span>

```latex
\max\ 30x_1 + 20x_2 + 40x_3 + 25x_4 + 10x_5
```

> **Pourquoi max ?** On veut le plus grand **profit**.

</div>

<div class="plm ctr">

**3 · Contraintes** (capacité de chaque atelier)

```latex
\begin{aligned}
2x_1 + x_2 + 3x_3 + 3x_4 + x_5 &\le 700 &&\text{(fonderie)}\\
3x_1 + 2x_2 + 2x_3 + x_4 + x_5 &\le 1000 &&\text{(finition)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ≥ 0.

</div>

**Solution optimale** (non demandée) : x₂ = 400 et x₃ = 100 (40 000 pièces 2 et 10 000 pièces 3), profit **12 000**. Les deux ateliers sont saturés.

</details>

## Ex 7 : planification de production avec heures supplémentaires

La demande des n prochains mois est dᵢ. Chaque mois on peut produire au plus r unités en production normale, au coût b par unité. En heures supplémentaires, on produit des unités en plus au coût c par unité, avec **c > b**. Stocker une unité d'un mois sur l'autre coûte s. Trouver le plan de production de coût minimal.

**Question spécifique (celle donnée en exemple par le prof)** : que se passe-t-il si l'heure supplémentaire devient **moins chère** que l'heure normale (c < b) ?

<details class="corr"><summary>Indice</summary>

Trois décisions par mois : combien produire en normal, combien en heures sup, combien garder en stock. Le lien entre deux mois est une **contrainte d'équilibre** : ce qui entre = ce qui sort.

</details>

<details class="corr"><summary>Voir la correction</summary>

<div class="plm par">

**Paramètres**

dᵢ demande du mois i ; r capacité normale par mois ; b coût unitaire normal ; c coût unitaire en heures sup ; s coût de stockage par unité et par mois.

</div>

<div class="plm var">

**1 · Variables de décision**

- xᵢ = quantité produite en heures normales au mois i
- yᵢ = quantité produite en heures supplémentaires au mois i
- zᵢ = quantité en stock à la fin du mois i

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ b\sum_{i=1}^{n} x_i + c\sum_{i=1}^{n} y_i + s\sum_{i=1}^{n} z_i
```

> **Pourquoi min ?** « Minimizes the cost » : coût de production + coût de stockage.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
z_{i-1} + x_i + y_i &= d_i + z_i && \forall i \in \{1,\dots,n\} \quad\text{(équilibre du stock)}\\
x_i &\le r && \forall i \quad\text{(capacité normale)}\\
z_0 &= 0 && \text{(stock initial vide)}
\end{aligned}
```

L'équilibre se lit : stock du début + ce que je produis = ce que je livre + ce que je garde. C'est la même idée que l'entrepôt du §1.4.5.

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ, yᵢ, zᵢ ≥ 0 (ou ∈ ℕ si on produit des unités entières).

</div>

### Question spécifique : et si c < b ?

Le modèle ci-dessus ne dit nulle part que les heures sup viennent **après** les heures normales. Avec c > b, ce n'est pas un problème : le solveur utilise d'abord la production normale parce qu'elle est moins chère. Avec **c < b**, il mettrait **tout en heures sup** (xᵢ = 0, yᵢ = dᵢ), ce qui n'a pas de sens : on ne fait des heures sup que si les heures normales sont déjà pleines, et leur volume est limité.

Il faut donc ajouter au modèle :

1. **Une limite sur les heures sup** (par exemple au plus q unités par mois, ou au plus 30 % de la production normale comme en A18) :

```latex
y_i \le q \quad\text{ou}\quad y_i \le 0{,}3\,x_i \qquad \forall i
```

2. **« Pas d'heures sup tant que le normal n'est pas saturé »** avec une binaire wᵢ (1 si on fait des heures sup au mois i) et un grand M :

```latex
y_i \le M\,w_i,\qquad x_i \ge r\,w_i,\qquad w_i \in \{0,1\} \qquad \forall i
```

Si wᵢ = 0, pas d'heures sup ; si wᵢ = 1, la production normale vaut r (elle est pleine). Le modèle devient un **PLNE**.

> **Le prof a cité cette question comme exemple de « question spécifique ».** Elle est tombée presque telle quelle en **A18 Ex II, question 2** (heures complémentaires défiscalisées, 25 % moins chères et limitées à 30 %). Le corrigé est dans la page des annales.

</details>
