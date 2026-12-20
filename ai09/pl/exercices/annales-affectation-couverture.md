# Annales : affectation, partition, couverture, bin packing

Exercices de PL tombés en copie 2 (A25, A23, P19). Énoncés recopiés des sujets, corrigés dans la logique du prof : paramètres, puis les 4 étapes.

<div class="legende"><span class="par">Paramètres</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine</span></div>

## A25 Ex II : affectation employés / tâches (5 pts)

Une entreprise doit assigner 4 employés (E1…E4) à 4 tâches (T1…T4). Le coût de l'affectation (en heures) est Aᵢⱼ pour l'employé i assigné à la tâche j. Chaque employé effectue exactement une tâche, et chaque tâche est réalisée par un seul employé.

1. Formuler le modèle de programmation linéaire en nombres entiers. Préciser les paramètres, les variables, la fonction objectif et les contraintes.
2. Ajouter une contrainte permettant à l'employé i d'effectuer **une seule des tâches j ou k, et aucune des autres**.

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm par">

**Paramètres**

Aᵢⱼ = coût (en heures) si l'employé i fait la tâche j, i, j ∈ {1..4}.

</div>

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si l'employé i est affecté à la tâche j, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i=1}^{4}\sum_{j=1}^{4} A_{ij}\,x_{ij}
```

> **Pourquoi min ?** Aᵢⱼ est un **coût** en heures : on veut l'affectation qui coûte le moins.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{4} x_{ij} &= 1 && \forall i \in \{1..4\} \quad\text{(chaque employé fait exactement une tâche)}\\
\sum_{i=1}^{4} x_{ij} &= 1 && \forall j \in \{1..4\} \quad\text{(chaque tâche est faite par un seul employé)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ {0,1}.

</div>

> **Bonus.** La matrice de l'affectation est totalement unimodulaire : même avec 0 ≤ xᵢⱼ ≤ 1 réels, l'optimum du PL est entier.

### Question 2

<div class="plm ctr">

**Contrainte ajoutée** (pour l'employé i et les deux tâches j et k données)

```latex
x_{ij} + x_{ik} = 1
```

</div>

Avec Σⱼ xᵢⱼ = 1, cela force l'employé i à faire j **ou** k et donc aucune autre tâche. On peut l'écrire de façon équivalente : Σ<sub>l ≠ j, k</sub> xᵢₗ = 0.

</details>

## A23 Ex II : partition équitable puis couverture (6 pts)

On se donne un ensemble de k entiers I = {v₁, …, v<sub>k</sub>}.

1. Trouver la partition de I en deux parties **la plus équitable** possible (idéalement de même poids, le poids d'un ensemble étant la somme de ses nombres). Modéliser par la PL.
2. On se donne des sous-ensembles I₁, …, I<sub>J</sub> de I. Trouver le sous-ensemble de I **de taille minimum** qui a **au moins deux nombres en commun** avec chaque I<sub>p</sub>. Modéliser par la PL.

<details class="corr"><summary>Indice</summary>

Q1 : « le plus équitable » = rendre la partie la plus lourde la plus légère possible : c'est un **min max**, comme les wagons. Q2 : c'est une couverture, mais avec « au moins deux ».

</details>

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm var">

**1 · Variables de décision**

- xᵢ = 1 si vᵢ est dans la partie 1, 0 s'il est dans la partie 2
- y = poids de la partie la plus lourde

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ y
```

> **Pourquoi min ?** La partition la plus équitable est celle où la partie la plus lourde est **la plus légère possible** (l'autre est alors la plus proche de la moitié). C'est un **min max** : y majore le poids des deux parties.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{i=1}^{k} v_i\,x_i &\le y && \text{(poids de la partie 1)}\\
\sum_{i=1}^{k} v_i\,(1 - x_i) &\le y && \text{(poids de la partie 2)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ {0,1}, y ≥ 0.

</div>

Autre réponse acceptée : minimiser l'écart |Σ vᵢxᵢ − Σ vᵢ(1 − xᵢ)| avec la linéarisation de la valeur absolue (t ≥ écart, t ≥ −écart, min t). Ou bien, comme pour les wagons à 2 : max Σ vᵢxᵢ sous Σ vᵢxᵢ ≤ ½ Σ vᵢ (sac à dos).

### Question 2

<div class="plm var">

**1 · Variables de décision**

- xᵢ = 1 si vᵢ est choisi dans le sous-ensemble, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i=1}^{k} x_i
```

> **Pourquoi min ?** On cherche le sous-ensemble de **taille minimum** : sa taille est le nombre de xᵢ à 1.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\sum_{i\,:\,v_i \in I_p} x_i \ge 2 \qquad \forall p \in \{1..J\}
```

Au moins deux nombres choisis dans chaque Iₚ. Hypothèse à écrire : chaque Iₚ contient au moins 2 éléments (sinon le problème est infaisable).

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ {0,1}.

</div>

</details>

## P19 Ex 1 : bin packing (5 pts)

n articles de tailles u₁…uₙ comprises entre 0 et 1, à ranger dans un nombre minimum de boîtes de capacité 1.

1. Proposer un modèle PLNE.
2. Le nombre minimum k de boîtes est connu. On cherche une solution à k boîtes qui **minimise la capacité maximale occupée** parmi les boîtes. Proposer un modèle PLNE.
3. On suppose k = 2. Reformuler en s'inspirant du sac à dos.

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm par">

**Paramètres**

n articles de tailles uᵢ ∈ ]0, 1] ; capacité 1 par boîte. On n'a jamais besoin de plus de n boîtes (un article par boîte), donc on indexe les boîtes j = 1…n.

</div>

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si l'article i est dans la boîte j, 0 sinon
- yⱼ = 1 si la boîte j est utilisée, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{j=1}^{n} y_j
```

> **Pourquoi min ?** « Nombre minimum de boîtes ».

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{n} x_{ij} &= 1 && \forall i \quad\text{(chaque article dans une boîte)}\\
\sum_{i=1}^{n} u_i\,x_{ij} &\le y_j && \forall j \quad\text{(capacité 1, seulement si la boîte est utilisée)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ, yⱼ ∈ {0,1}.

</div>

### Question 2

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si l'article i est dans la boîte j (j = 1…k), 0 sinon
- z = capacité occupée dans la boîte la plus remplie

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ z
```

> **Pourquoi min ?** On minimise le **maximum** des remplissages : c'est un **min max**, z majore chaque boîte.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{k} x_{ij} &= 1 && \forall i\\
\sum_{i=1}^{n} u_i\,x_{ij} &\le z && \forall j \in \{1..k\}\\
z &\le 1
\end{aligned}
```

Plus besoin de yⱼ : les k boîtes sont toutes utilisées.

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ {0,1}, z ≥ 0.

</div>

### Question 3 : k = 2

On choisit ce qui va dans la boîte 1, le reste va dans la boîte 2.

<div class="plm var">

**1 · Variables de décision**

- xᵢ = 1 si l'article i est dans la boîte 1, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens max">MAX</span>

```latex
\max \sum_{i=1}^{n} u_i\,x_i
```

> **Pourquoi max ?** Remplir la boîte 1 **au maximum sans dépasser la moitié** du total équilibre les deux boîtes : la boîte 2, la plus remplie, l'est alors le moins possible.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\sum_{i=1}^{n} u_i\,x_i \le \frac{1}{2}\sum_{i=1}^{n} u_i
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ {0,1}.

</div>

C'est un **sac à dos** de capacité ½ Σuᵢ où la valeur de chaque objet est sa taille. Même raisonnement que l'exercice des wagons (§2.4 Ex 3, question 2).

</details>

## P19 Ex 2 : ensemble intersectant (hitting set)

Une famille S de sous-ensembles d'un univers U = {u₁, …, uₙ}. On cherche un sous-ensemble H ⊆ U qui contient **au moins un élément de chaque** s ∈ S, de cardinal minimal.

1. Formuler le problème en PLNE.
2. Montrer que la **couverture de sommets** est un cas particulier et donner sa formulation PLNE.

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm par">

**Paramètres**

L'univers U = {u₁, …, uₙ} et la famille S ; chaque sⁱ ∈ S est connu par ses éléments {sⁱ₁, …, sⁱₙᵢ}.

</div>

<div class="plm var">

**1 · Variables de décision**

- x<sub>u</sub> = 1 si l'élément u est dans H, 0 sinon (pour tout u ∈ U)

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{u \in U} x_u
```

> **Pourquoi min ?** On cherche H de **cardinal minimal** : |H| = nombre de x<sub>u</sub> à 1.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\sum_{u \in s} x_u \ge 1 \qquad \forall s \in S
```

H « touche » chaque ensemble de la famille.

</div>

<div class="plm dom">

**4 · Domaine**

x<sub>u</sub> ∈ {0,1}.

</div>

### Question 2

Soit un graphe G = (V, E). On prend **U = V** et **S = l'ensemble des arêtes**, chaque arête {u, v} étant vue comme un sous-ensemble de 2 sommets. Un ensemble H qui contient au moins un élément de chaque arête est exactement un ensemble de sommets qui **couvre toutes les arêtes** : c'est une couverture de sommets. Le problème de couverture de sommets est donc l'ensemble intersectant restreint à des ensembles de taille 2.

<div class="plm ctr">

**Formulation PLNE de la couverture de sommets**

```latex
\min \sum_{v \in V} x_v \quad\text{s.c.}\quad x_u + x_v \ge 1\ \ \forall (u,v) \in E,\qquad x_v \in \{0,1\}
```

</div>

C'est le modèle des caméras (§2.4 Ex 5) et de la galerie d'art (§1.4.4).

</details>
