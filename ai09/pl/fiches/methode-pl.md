# Méthode PL : modéliser comme le prof

Cette fiche résume la façon de faire vue en cours (D. Nace, *Lecture Notes in Linear Programming modeling*). Tous les corrigés de la section suivent exactement ce plan, avec les mêmes couleurs.

## Le format de la copie 2

<div class="note-prof">

**Ce qu'a dit le prof.** L'épreuve de PL dure **30 min** : **1 question générale + 1 question spécifique**. La question spécifique modifie le modèle que tu viens d'écrire, par exemple : « et si l'heure supplémentaire était **moins chère** que l'heure normale ? » (exercice 7 du chapitre 1, tombé en A18).

</div>

L'en-tête des finaux le rappelle aussi : *« pour chaque modélisation en Programmation Linéaire, précisez les paramètres et les variables avant de donner le modèle »* (P19). Une copie qui donne directement les équations sans dire ce que représente chaque lettre perd des points.

## Les 4 étapes, toujours dans cet ordre

<div class="legende"><span class="par">0 · Paramètres (données)</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine des variables</span></div>

<div class="plm par">

**0 · Paramètres (données)**

Ce qui est **connu** dans l'énoncé : coûts, capacités, demandes, durées. On les note avec des lettres (aᵢⱼ, bⱼ, cᵢ…) et on dit en une phrase ce que chacune représente. Ce ne sont **pas** des inconnues.

</div>

<div class="plm var">

**1 · Variables de décision**

Ce que l'on **cherche** : ce que le décideur choisit. Écris une phrase pour chaque variable, avec son unité et ses indices : « xᵢⱼ = nombre de barges qui transportent 2 conteneurs du dépôt i au port j ».

> **Réflexe.** Si l'énoncé parle d'un choix oui/non (ouvrir un site, affecter un colis, placer une caméra), c'est une variable **binaire** : xᵢ = 1 si…, 0 sinon. Si c'est une quantité, c'est une variable réelle ou entière ≥ 0.

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span> ou <span class="sens max">MAX</span>

Une seule expression **linéaire** des variables, précédée de min ou max.

> **Min ou max ? Lis le verbe de l'énoncé.** On **minimise** ce qui est un *coût*, une *durée*, un *nombre de ressources utilisées* (employés, disquettes, caméras, wagons, avions), une *distance*. On **maximise** ce qui est un *profit*, un *revenu*, une *demande couverte*, un *poids chargé*. En cas de doute, demande-toi : « le décideur voudrait-il plus ou moins de cette quantité ? ».

Deux remarques utiles :

- max f = − min (−f) : on passe de l'un à l'autre en changeant le signe. La forme standard du cours est un **max**.
- **Profit = revenu − coût.** Si le revenu est **constant** (quantité vendue imposée), maximiser le profit revient à minimiser le coût : les constantes ne changent pas la solution optimale, on peut les retirer de l'objectif (exercice de la fonderie).

</div>

<div class="plm ctr">

**3 · Contraintes**

Chaque phrase de l'énoncé qui limite les choix devient une (ou une famille de) contrainte(s) **linéaire(s)**, avec son « pour tout » (∀). Les types qui reviennent :

| Type | Forme | Exemple |
| --- | --- | --- |
| Capacité | Σ … ≤ capacité | heures d'atelier, poids d'un wagon |
| Demande | Σ … ≥ demande | employés requis, conteneurs demandés |
| Affectation | Σⱼ xᵢⱼ = 1 | chaque colis dans exactement un véhicule |
| Équilibre (conservation) | entrée = sortie | stock : zᵢ₋₁ + productionᵢ = demandeᵢ + zᵢ |
| Proportion | a = 0,3 (a + b + c) | alliage à 30 % de métal A |
| Liaison binaire | x ≤ M·y | on ne peut utiliser un véhicule que s'il est loué |

On dit **PL** (programme *linéaire*) parce que l'objectif et les contraintes sont des fonctions linéaires : jamais de produit de deux variables, de |x|, de max ou de min. Si l'énoncé en contient, on les **linéarise** (section suivante).

</div>

<div class="plm dom">

**4 · Domaine des variables**

xᵢ ≥ 0 (réel), xᵢ ∈ ℕ (entier : on ne loue pas 2,5 avions) ou xᵢ ∈ {0, 1} (binaire). Si une variable est entière ou binaire, le problème est un **PLNE** (programme linéaire en nombres entiers).

</div>

## Les astuces de linéarisation du cours (§1.3)

### min max ou max min

« Minimiser le chargement du wagon le plus chargé », « minimiser la distance maximale » : on ajoute **une variable y** qui majore toutes les quantités, puis on minimise y.

```latex
\min\ \max_j\ f_j(x) \quad\Longrightarrow\quad \min\ y \quad \text{s.c.}\quad f_j(x) \le y\quad \forall j
```

Pour un max min, c'est la même chose à l'envers : max y avec fⱼ(x) ≥ y. Tombé en A23 (partition équitable), P19 (capacité maximale), exercice 3 du chapitre 2 (wagons).

### Valeur absolue

|x| n'est pas linéaire. On écrit x = u − v avec u, v ≥ 0 et on remplace |x| par u + v (en minimisant, l'une des deux vaut 0 à l'optimum). Autre façon : une variable t avec t ≥ x et t ≥ −x, puis min t.

### Variable libre en signe

Une variable sans contrainte de signe s'écrit x = u − v, u ≥ 0, v ≥ 0 (forme standard).

### Produit d'une binaire et d'une variable bornée

y = a·x avec x ∈ {0,1} et 0 ≤ a ≤ M : on remplace le produit par y et on ajoute

```latex
y \le a,\qquad y \le M x,\qquad y \ge a - (1 - x) M,\qquad y \ge 0
```

Pour deux binaires (y = x₁·x₂, « on change de mode » dans le transport combiné) : y ≤ x₁, y ≤ x₂, y ≥ x₁ + x₂ − 1.

### Disjonction (ordonnancement) avec un grand M

« i avant j **ou** j avant i » n'est pas linéaire. On ajoute une binaire b :

```latex
t_i + p_i \le t_j + M(1-b),\qquad t_j + p_j \le t_i + M b,\qquad b\in\{0,1\}
```

Si b = 1 la première contrainte est active (i avant j) et la seconde est toujours vraie grâce au grand M ; si b = 0, c'est l'inverse.

## Forme standard (exercices 1 à 3 du chapitre 1)

### C'est quoi, et pourquoi ?

Un même problème peut s'écrire de plein de façons : avec min ou max, avec ≤, ≥ ou =, avec des variables positives ou pas. L'algorithme du simplexe, lui, n'accepte **qu'une seule forme**. La « mettre sous forme standard », c'est réécrire le problème dans cette forme **sans changer ses solutions**.

La forme standard du cours a 4 règles :

1. l'objectif est un **max** ;
2. toutes les contraintes sont des **égalités (=)** ;
3. toutes les variables sont **≥ 0** ;
4. les variables sont **à gauche**, le nombre seul **à droite**.

Exemple d'un problème **déjà** sous forme standard :

```latex
\max\ 3x + 2y \quad\text{s.c.}\quad x + y + s = 4,\qquad x, y, s \ge 0
```

Pour y arriver, on a 7 transformations, une par « défaut » possible. Chacune est expliquée avec un exemple chiffré.

### 1. Objectif en min → on change de signe

Minimiser une quantité, c'est pareil que maximiser son opposé : le point le plus bas de f est le point le plus haut de −f.

```latex
\min\ 3x + 2y \quad\Longrightarrow\quad \max\ -3x - 2y
```

La **solution** (les valeurs de x et y) est la même. Seule la **valeur** de l'objectif change de signe : si le coût minimal vaut 10, le max de −3x − 2y vaut −10. Pense à remettre le signe à la fin.

### 2. Contrainte ≤ → on ajoute une variable d'écart

```latex
2x + 3y \le 12 \quad\Longrightarrow\quad 2x + 3y + s = 12,\qquad s \ge 0
```

**Ce que représente s** : ce qu'il reste. Si 2x + 3y sont des heures utilisées sur 12 heures disponibles, s est le nombre d'heures **non utilisées**.

- x = 3, y = 1 : on utilise 2·3 + 3·1 = 9 h, donc **s = 3** (3 h libres). ✔
- x = 6, y = 0 : on utilise 12 h, donc **s = 0** (la contrainte est saturée). ✔
- x = 6, y = 1 : on voudrait 15 h, il faudrait s = −3, interdit car s ≥ 0. ✘ Ce point violait bien 2x + 3y ≤ 12.

Donc « ≤ 12 » et « = 12 avec s ≥ 0 » acceptent exactement les mêmes (x, y).

### 3. Contrainte ≥ → on retranche une variable de surplus

```latex
x + y \ge 4 \quad\Longrightarrow\quad x + y - s = 4,\qquad s \ge 0
```

**Ce que représente s** : ce qu'on a **en trop** par rapport au minimum demandé.

- x = 3, y = 2 : x + y = 5, on dépasse de 1, donc **s = 1**. ✔
- x = 1, y = 1 : x + y = 2, il faudrait s = −2, interdit. ✘ Ce point violait bien x + y ≥ 4.

Moyen mnémotechnique : pour ≤ on **ajoute** ce qui manque pour atteindre b, pour ≥ on **enlève** ce qui dépasse b.

### 4. Variable avec une borne (x ≥ 2) → on décale

La forme standard veut x ≥ 0, pas x ≥ 2. On pose une nouvelle variable **x' = x − 2**, donc **x = x' + 2** et x' ≥ 0. Puis on **remplace x partout** (objectif et contraintes).

```latex
\max\ x + y \ \ \text{s.c.}\ \ x + y \le 10,\ x \ge 2,\ y \ge 0
\quad\Longrightarrow\quad
\max\ x' + y + 2 \ \ \text{s.c.}\ \ x' + y \le 8,\ x', y \ge 0
```

(x' + 2 + y ≤ 10 donne x' + y ≤ 8.) Le « + 2 » de l'objectif est une constante : elle ne change pas où se trouve l'optimum, on la met de côté et on la rajoute à la valeur finale. Une fois x' trouvé, on revient à x : si x' = 3, alors x = 5.

Cas voisin, **x ≤ 0** : on pose x' = −x ≥ 0 et on remplace x par −x' partout.

### 5. Variable libre (sans signe) → différence de deux positives

Si x peut être négatif, on l'écrit **x = u − v** avec u ≥ 0 et v ≥ 0. Tout nombre est une différence de deux positifs :

| x | u | v |
| --- | --- | --- |
| 5 | 5 | 0 |
| −3 | 0 | 3 |
| 0 | 0 | 0 |

Puis on remplace x par (u − v) partout. Exemple : max x + y s.c. 2x + y = 6, y ≥ 0, x libre devient max u − v + y s.c. 2u − 2v + y = 6, u, v, y ≥ 0.

**Autre méthode (celle de l'exemple 1.6 du poly)** : si x apparaît dans une égalité, on l'isole et on le remplace. Avec 2x + y = 6 : x = 3 − y/2, donc max x + y = max 3 + y/2, et il ne reste que y. On a une variable de moins.

### 6. Contrainte double → deux contraintes

```latex
6 \le x + y + z \le 15 \quad\Longrightarrow\quad
\begin{cases} x + y + z \le 15 & \Rightarrow\ x + y + z + s_1 = 15\\ x + y + z \ge 6 & \Rightarrow\ x + y + z - s_2 = 6 \end{cases}
```

Une variable d'écart pour le côté ≤, une variable de surplus pour le côté ≥.

### 7. Variables des deux côtés → on regroupe

```latex
2x + 5 \le y + 9 \quad\Longrightarrow\quad 2x - y \le 4
```

On passe les variables à gauche et les nombres à droite, puis on applique la règle 2 ou 3.

### Exemple complet, étape par étape

Mettre sous forme standard :

```latex
\min\ 2x + 3y \quad\text{s.c.}\quad x + y \ge 5,\qquad x - 2y \le 4,\qquad x \ge 1,\qquad y \text{ libre}
```

**Étape A : les variables.** x ≥ 1 → x = x' + 1 avec x' ≥ 0 (règle 4). y libre → y = u − v avec u, v ≥ 0 (règle 5).

**Étape B : on remplace dans l'objectif.**

```latex
\min\ 2(x'+1) + 3(u - v) = \min\ 2x' + 3u - 3v + 2 \ \Longrightarrow\ \max\ -2x' - 3u + 3v\ \ (\text{constante } +2 \text{ mise de côté})
```

**Étape C : on remplace dans les contraintes, on regroupe les nombres à droite.**

```latex
\begin{aligned}
(x'+1) + (u-v) \ge 5 \ &\Longrightarrow\ x' + u - v \ge 4\\
(x'+1) - 2(u-v) \le 4 \ &\Longrightarrow\ x' - 2u + 2v \le 3
\end{aligned}
```

**Étape D : écart et surplus** (règles 2 et 3).

**Résultat :**

```latex
\begin{aligned}
\max\ & -2x' - 3u + 3v\\
\text{s.c. } & x' + u - v - s_1 = 4\\
& x' - 2u + 2v + s_2 = 3\\
& x',\, u,\, v,\, s_1,\, s_2 \ge 0
\end{aligned}
```

Les 4 règles sont vérifiées : un max, que des =, que des variables ≥ 0, les nombres à droite.

<div class="astuce">

**Checklist pour l'examen.** (1) Bornes et signes des variables d'abord (règles 4 et 5), (2) remplacer partout, (3) min → max, (4) nombres à droite, (5) un écart par ≤, un surplus par ≥, (6) recopier la liste complète des variables ≥ 0, sans oublier les s. Les corrigés détaillés des exercices 1 à 3 sont dans la page « Chapitre 1 ».

</div>

## Les grands classiques à reconnaître

| Problème | Variables | Objectif | Contrainte clé | Annales |
| --- | --- | --- | --- | --- |
| Affectation | xᵢⱼ ∈ {0,1} | min Σ coûts | Σⱼ xᵢⱼ = 1 et Σᵢ xᵢⱼ = 1 | A25 |
| Sac à dos | xᵢ ∈ {0,1} | max Σ valeurs | Σ poids·xᵢ ≤ C | P19, wagons |
| Bin packing | xᵢⱼ, yⱼ ∈ {0,1} | min Σ yⱼ | Σᵢ tailleᵢ·xᵢⱼ ≤ C·yⱼ | P19, disquettes |
| Couverture (sommets, ensembles) | xᵢ ∈ {0,1} | min Σ xᵢ | Σ des xᵢ de chaque ensemble ≥ 1 | P19, A23, caméras |
| Planification multi-périodes | production, stock | min coût | équilibre du stock période par période | A18, A16, ex. 7 |
| Ordonnancement | tᵢ ≥ 0, b ∈ {0,1} | min Cmax | précédence + disjonction big-M | A21 |
| Transport | xᵢⱼ ≥ 0 | min Σ coûts | offre ≤ aᵢ, demande ≥ bⱼ | ex. 6 ch. 2 |
