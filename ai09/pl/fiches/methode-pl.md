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

La forme standard du cours : **max**, contraintes **=**, toutes les variables **≥ 0**, constantes à droite.

| Ce qu'on a | Ce qu'on fait |
| --- | --- |
| min f | max (−f) |
| contrainte ≤ b | on **ajoute** une variable d'écart s ≥ 0 : … + s = b |
| contrainte ≥ b | on **retranche** une variable de surplus s ≥ 0 : … − s = b |
| x ≥ 2 | on pose x' = x − 2 ≥ 0 |
| x libre | x = u − v, u, v ≥ 0 (ou on l'élimine avec une égalité) |
| 6 ≤ expr ≤ 15 | deux contraintes : une avec écart, une avec surplus |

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
