# Chapitre 2 : questions et exercices du cours

Les questions posées dans le chapitre 2 du poly (localisation, flots, ordonnancement). Lis l'énoncé, réponds sur papier, puis ouvre la correction.

<div class="legende"><span class="par">Paramètres</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine</span></div>

## §2.1.1 Centre de gravité

On cherche l'emplacement (x\*, y\*) d'une installation unique qui sert n entités de coordonnées (xᵢ, yᵢ) et de charge Lᵢ (tonnage, nombre de trajets…). Donner les formules de x\* et y\*.

<details class="corr"><summary>Voir la correction</summary>

C'est la **moyenne des coordonnées pondérée par les charges** :

```latex
x^* = \frac{\sum_{i=1}^{n} L_i\,x_i}{\sum_{i=1}^{n} L_i}\qquad\qquad y^* = \frac{\sum_{i=1}^{n} L_i\,y_i}{\sum_{i=1}^{n} L_i}
```

Une entité qui pèse lourd « tire » l'installation vers elle. Ce point minimise la somme des **carrés** des distances pondérées Σ Lᵢ·dᵢ² (on dérive par rapport à x et y et on annule). Pour le score charge-distance ld(i) = Σⱼ Lⱼ dᵢⱼ sur des sites candidats, on calcule le score de chaque site et on garde le plus petit.

</details>

## §2.2 Flots, exercice 1 : flot maximal de coût minimal

Parmi tous les flots de valeur maximale d'un réseau, on cherche celui de coût minimal. Comment résoudre ce problème ?

<details class="corr"><summary>Voir la correction</summary>

**En deux PL successifs** :

1. Résoudre le **flot maximal** (2.8) : on obtient la valeur maximale f\*.
2. Résoudre le **flot de coût minimal** (§2.2.4) avec la valeur **imposée f = f\*** : même modèle, f devient un paramètre et l'objectif devient min Σ wᵢⱼ xᵢⱼ.

<div class="plm obj">

**Étape 2 : fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{(i,j)\in E} w_{ij}\,x_{ij}\quad\text{s.c. conservation, } x_{ij}\le C_{ij},\ \text{flot sortant de } s = f^*
```

</div>

**Variante en un seul PL** : max M·f − Σ wᵢⱼ xᵢⱼ avec M très grand (plus grand que le coût de n'importe quel flot). Le terme M·f domine, donc le solveur maximise d'abord f, puis, à f égal, minimise le coût.

</details>

## §2.2 Flots, exercice 2 : plus court chemin

Utiliser le modèle de flot de coût minimal pour formuler le plus court chemin de s à t.

<details class="corr"><summary>Voir la correction</summary>

Un chemin de s à t, c'est **une unité de flot** qui part de s et arrive en t. Le coût d'un arc est sa longueur.

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si l'arc (i, j) est sur le chemin, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{(i,j)\in E} w_{ij}\,x_{ij}
```

> **Pourquoi min ?** On veut le chemin le plus **court** : wᵢⱼ est la longueur de l'arc.

</div>

<div class="plm ctr">

**3 · Contraintes** (conservation du flot, avec f = 1)

```latex
\begin{aligned}
\sum_{j\in U^+(s)} x_{sj} - \sum_{j\in U^-(s)} x_{js} &= 1\\
\sum_{j\in U^+(i)} x_{ij} - \sum_{j\in U^-(i)} x_{ji} &= 0 && \forall i \ne s, t
\end{aligned}
```

Pas de contrainte de capacité (ou Cᵢⱼ = 1).

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ≥ 0 suffit : la matrice des contraintes de flot est totalement unimodulaire, donc l'optimum du PL continu est entier (des 0 et des 1), à condition qu'il n'y ait pas de circuit de longueur négative.

</div>

</details>

## §2.3.3 Exercice 1 : papiers peints Tapisall

Trois modèles de papier peint passent sur deux machines (machine 1 = bleu, machine 2 = vert). Modèle 1 : fond bleu **puis** motifs verts. Modèle 2 : fond vert **puis** motifs bleus. Modèle 3 : entièrement vert (machine 2 seulement), et il doit passer **en premier** sur la machine 2. Pas de préemption. pᵢⱼ = durée du modèle i sur la machine j. Modéliser en PL.

<details class="corr"><summary>Indice</summary>

Une date de début par couple (modèle, machine). Trois familles de contraintes : l'ordre des machines pour chaque modèle (précédence), « une seule tâche à la fois » sur chaque machine (disjonction avec un grand M), et le modèle 3 en premier. L'objectif n'est pas donné : choisis le plus naturel et dis-le.

</details>

<details class="corr"><summary>Voir la correction</summary>

<div class="plm par">

**Paramètres**

pᵢⱼ durée du modèle i sur la machine j ; M une grande constante (par exemple la somme de toutes les durées).

</div>

<div class="plm var">

**1 · Variables de décision**

- tᵢⱼ = date de début du modèle i sur la machine j, pour (1,1), (1,2), (2,1), (2,2), (3,2)
- b₁, b₂ ∈ {0,1} : b₁ = 1 si le modèle 1 passe avant le modèle 2 sur la machine 1 ; b₂ = 1 si le modèle 1 passe avant le modèle 2 sur la machine 2
- C = date de fin de la dernière opération (makespan)

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ C
```

> **Pourquoi min ?** L'énoncé ne donne pas d'objectif : l'hypothèse naturelle est de **terminer la commande le plus tôt possible** (c'est une durée). À écrire sur la copie comme hypothèse, comme le demande l'en-tête des finaux.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
&t_{11} + p_{11} \le t_{12} && \text{(modèle 1 : bleu puis vert)}\\
&t_{22} + p_{22} \le t_{21} && \text{(modèle 2 : vert puis bleu)}\\
&t_{32} + p_{32} \le t_{12},\quad t_{32} + p_{32} \le t_{22} && \text{(modèle 3 en premier sur la machine 2)}\\
&t_{11} + p_{11} \le t_{21} + M(1-b_1),\quad t_{21} + p_{21} \le t_{11} + M b_1 && \text{(machine 1 : 1 et 2 pas en même temps)}\\
&t_{12} + p_{12} \le t_{22} + M(1-b_2),\quad t_{22} + p_{22} \le t_{12} + M b_2 && \text{(machine 2 : 1 et 2 pas en même temps)}\\
&C \ge t_{12} + p_{12},\quad C \ge t_{21} + p_{21} && \text{(C après la dernière opération)}
\end{aligned}
```

Le modèle 3 est déjà séparé des modèles 1 et 2 sur la machine 2 par la contrainte « en premier », donc il n'a pas besoin de binaire.

</div>

<div class="plm dom">

**4 · Domaine**

tᵢⱼ ≥ 0, C ≥ 0, b₁, b₂ ∈ {0,1} : c'est un **PLNE**.

</div>

</details>

## §2.3.3 Exercice 2 : retard total et nombre de tâches en retard

Aucune solution du problème à une machine (2.10) ne respecte toutes les dates échues. Tous les rⱼ valent 0. Modifier la formulation pour **minimiser le retard total**, puis pour **minimiser le nombre de tâches en retard**.

<details class="corr"><summary>Voir la correction</summary>

Dans (2.10), xᵢⱼ = 1 si la tâche i est à la position j et tⱼ est la date de début de la position j. La date de fin de la position j est tⱼ + Σᵢ xᵢⱼ pᵢ et sa date échue est Σᵢ xᵢⱼ dᵢ.

On **supprime** la contrainte (2.10f) (fin ≤ date échue), qui rend le problème infaisable, et (2.10d) devient inutile puisque rⱼ = 0.

### Retard total

<div class="plm var">

**Variable ajoutée**

- Lⱼ = retard de la tâche placée en position j (0 si elle est à l'heure)

</div>

<div class="plm obj">

**Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{j=1}^{n} L_j
```

</div>

<div class="plm ctr">

**Contraintes ajoutées**

```latex
L_j \ge t_j + \sum_i x_{ij}\,p_i - \sum_i x_{ij}\,d_i,\qquad L_j \ge 0 \qquad \forall j
```

Lⱼ est au-dessus de « fin − date échue » et de 0 : c'est max(0, fin − échéance), linéarisé comme un max (on minimise, donc Lⱼ descend jusqu'au plus grand des deux).

</div>

### Nombre de tâches en retard

<div class="plm var">

**Variable ajoutée**

- yⱼ = 1 si la tâche en position j est en retard, 0 sinon

</div>

<div class="plm obj">

**Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{j=1}^{n} y_j
```

</div>

<div class="plm ctr">

**Contraintes ajoutées** (grand M, comme en 2.11c)

```latex
t_j + \sum_i x_{ij}\,p_i \le \sum_i x_{ij}\,d_i + M\,y_j \qquad \forall j
```

Si yⱼ = 0, la tâche doit finir à l'heure ; si yⱼ = 1, la contrainte est toujours vraie. Domaine : yⱼ ∈ {0,1}.

</div>

</details>
