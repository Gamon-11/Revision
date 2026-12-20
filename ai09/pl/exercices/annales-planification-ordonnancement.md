# Annales : planification sur plusieurs mois et ordonnancement

Exercices de PL tombés en copie 2 (A21, A18, A16). Ce sont les modèles « à périodes » : on suit une quantité mois après mois avec une **contrainte d'équilibre**, ou des tâches dans le temps avec des **disjonctions**.

<div class="legende"><span class="par">Paramètres</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine</span></div>

## A18 Ex II : rotation d'ingénieurs et heures sup (5 pts)

Une SSII mène un projet de 6 mois en Australie avec des ingénieurs envoyés depuis Paris. Coût mensuel d'un ingénieur sur place : **7 000 €**. Transfert Australie → Paris : **2 000 €** par ingénieur ; transfert inverse (Paris → Australie) : **1 800 €** ; les transferts ont lieu en début de mois. On s'engage à **ne pas ajouter plus de 3 ingénieurs à la fois** et à **ne pas ramener à Paris plus du tiers des ingénieurs présents** (sauf le dernier mois, quand tout le monde rentre).

| Mois | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Requis | 3 | 5 | 6 | 5 | 9 | 4 |

1. Donner un PL qui calcule la politique de rotation optimale (coût global minimal).
2. On peut faire des heures supplémentaires : un ingénieur peut travailler **jusqu'à 30 % de plus**, et pour l'employeur l'heure sup coûte **25 % moins cher** que l'heure normale. Comment modifier le modèle (tous les ingénieurs sur place sont volontaires) ?

<details class="corr"><summary>Indice</summary>

Trois décisions par mois : combien sont présents, combien arrivent, combien repartent. Le lien entre deux mois est une contrainte d'**équilibre** : présents ce mois = présents le mois d'avant + arrivées − départs. La question 2 est **la question spécifique citée par le prof** (« et si l'heure sup était moins chère que l'heure normale ? »).

</details>

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm par">

**Paramètres**

Rₜ = ingénieurs requis au mois t (tableau) ; 7 000 € par ingénieur et par mois ; 1 800 € par arrivée ; 2 000 € par retour.

</div>

<div class="plm var">

**1 · Variables de décision**

- xₜ = nombre d'ingénieurs présents en Australie pendant le mois t, t = 1…6
- aₜ = nombre d'ingénieurs qui **arrivent** au début du mois t
- rₜ = nombre d'ingénieurs **ramenés** à Paris au début du mois t, t = 2…6

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ 7000\sum_{t=1}^{6} x_t \;+\; 1800\sum_{t=1}^{6} a_t \;+\; 2000\sum_{t=2}^{6} r_t \;+\; 2000\,x_6
```

> **Pourquoi min ?** On minimise le **coût global** : salaires + allers + retours. Le dernier terme est le retour de tout le monde à la fin du projet.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
x_1 &= a_1 && \text{(au départ personne n'est sur place)}\\
x_t &= x_{t-1} + a_t - r_t && \forall t \in \{2..6\} \quad\text{(équilibre)}\\
x_t &\ge R_t && \forall t \quad\text{(besoin couvert)}\\
a_t &\le 3 && \forall t \quad\text{(pas plus de 3 ajouts à la fois)}\\
3\,r_t &\le x_{t-1} && \forall t \in \{2..6\} \quad\text{(au plus un tiers ramené)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xₜ, aₜ, rₜ ∈ ℕ (des personnes).

</div>

**Solution optimale** (calculée au solveur, non demandée, mais utile pour comprendre) : coût **279 200 €**.

| Mois | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Arrivées aₜ | 3 | 2 | 1 | 0 | 3 | 0 |
| Retours rₜ | – | 0 | 0 | 0 | 0 | 3 |
| Présents xₜ | 3 | 5 | 6 | **6** | 9 | **6** |
| Requis | 3 | 5 | 6 | 5 | 9 | 4 |

Les deux contraintes de « cohésion » coûtent cher : au mois 4 on garde **6** ingénieurs pour 5 requis, parce qu'on ne peut en ajouter que 3 au mois 5 et qu'il en faut 9 (6 + 3) ; au mois 6 on en garde **6** pour 4, parce qu'on ne peut en ramener qu'un tiers de 9, soit 3.

### Question 2 : heures supplémentaires moins chères

<div class="plm var">

**Variable ajoutée**

- hₜ = volume d'heures sup au mois t, compté **en équivalent ingénieur-mois** (hₜ = 1,5 veut dire « autant de travail qu'un ingénieur et demi »)

</div>

<div class="plm obj">

**Fonction objectif modifiée** <span class="sens min">MIN</span>

```latex
\min\ 7000\sum_t x_t + 1800\sum_t a_t + 2000\sum_t r_t + 2000\,x_6 \;+\; \underbrace{0{,}75 \times 7000}_{5250}\ \sum_{t=1}^{6} h_t
```

> L'heure sup coûte 25 % de moins : 0,75 × 7 000 = 5 250 € par ingénieur-mois.

</div>

<div class="plm ctr">

**Contraintes modifiées / ajoutées**

```latex
\begin{aligned}
x_t + h_t &\ge R_t && \forall t \quad\text{(remplace } x_t \ge R_t\text{)}\\
h_t &\le 0{,}3\,x_t && \forall t \quad\text{(au plus 30 \% de plus par ingénieur présent)}
\end{aligned}
```

Domaine : hₜ ≥ 0 (réel : ce sont des heures).

</div>

> **Le point clé de la « question spécifique ».** Comme l'heure sup est **moins chère**, le modèle va en faire **le plus possible** : sans la limite hₜ ≤ 0,3 xₜ, il remplacerait tous les ingénieurs par des heures sup (absurde : il faut des gens sur place pour faire des heures sup). C'est cette contrainte qui rend le modèle juste. C'est la même discussion que l'exercice 7 du chapitre 1 quand c < b.

Avec les données, l'optimum passe à **250 600 €** (présents : 3, 4, 5, 5, 7, 5 et heures sup aux mois 2, 3 et 5), soit 28 600 € d'économie.

</details>

## A16 Ex II : location d'avions (5 pts)

Une compagnie aérienne loue sa flotte. Besoins en avions :

| Janvier | Février | Mars | Avril | Juin | Juillet |
| --- | --- | --- | --- | --- | --- |
| 22 | 25 | 36 | 42 | 40 | 56 |

Au 1er janvier, elle a 15 appareils dont la location se termine fin février. Trois types de contrats démarrent le premier jour d'un mois : **3 mois à 30 k€**, **4 mois à 37 k€**, **5 mois à 42 k€** (coût total). Couvrir les besoins à moindre coût et rendre toute la flotte le 31 juillet.

1. Formulation PL avec xᵢⱼ = nombre de contrats de type i qui commencent au mois j.
2. Deux autres agences proposent les **mêmes** contrats, l'une seulement ceux de 3 et 4 mois, l'autre ceux de 4 et 5 mois. On ne choisit qu'une agence. (a) Laquelle ? (b) Que faire si les deux autres proposaient des contrats **différents** ? (pas de modèle demandé)

<details class="corr"><summary>Indice</summary>

Pour chaque mois t, compte les contrats « actifs » : ceux qui ont commencé au mois j avec j ≤ t ≤ j + durée − 1. Attention à la fin : un contrat ne doit pas dépasser juillet.

</details>

<details class="corr"><summary>Voir la correction</summary>

<div class="note-prof">

**Hypothèse à écrire sur la copie.** Le tableau saute mai alors que l'énoncé parle de 6 mois. On numérote les 6 colonnes t = 1…6, on les considère consécutives, et tous les contrats doivent être finis à la fin du mois 6 (le 31 juillet). L'en-tête des finaux demande justement d'indiquer clairement ce genre de choix.

</div>

<div class="plm par">

**Paramètres**

Bₜ = besoin du mois t : (22, 25, 36, 42, 40, 56) ; durées dᵢ ∈ {3, 4, 5} ; coûts c₃ = 30, c₄ = 37, c₅ = 42 (k€) ; 15 avions déjà loués pour les mois 1 et 2.

</div>

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = nombre de contrats de durée i (3, 4 ou 5 mois) qui commencent au mois j, avec **j + i − 1 ≤ 6** (le contrat finit au plus tard au mois 6)

Concrètement : x₃ⱼ pour j = 1…4, x₄ⱼ pour j = 1…3, x₅ⱼ pour j = 1…2.

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ 30\sum_{j=1}^{4} x_{3j} + 37\sum_{j=1}^{3} x_{4j} + 42\sum_{j=1}^{2} x_{5j}
```

> **Pourquoi min ?** « Couvrir les besoins à moindre **coût** ». Le coût est par contrat (total, pas mensuel).

</div>

<div class="plm ctr">

**3 · Contraintes** (couvrir le besoin de chaque mois)

```latex
15\cdot[t \le 2] \;+\; \sum_{i\in\{3,4,5\}}\ \sum_{j\,:\, j \le t \le j+i-1} x_{ij} \;\ge\; B_t \qquad \forall t \in \{1..6\}
```

En clair, avec les données :

```latex
\begin{aligned}
15 + x_{31} + x_{41} + x_{51} &\ge 22\\
15 + x_{31} + x_{32} + x_{41} + x_{42} + x_{51} + x_{52} &\ge 25\\
x_{31} + x_{32} + x_{33} + x_{41} + x_{42} + x_{43} + x_{51} + x_{52} &\ge 36\\
x_{32} + x_{33} + x_{34} + x_{41} + x_{42} + x_{43} + x_{51} + x_{52} &\ge 42\\
x_{33} + x_{34} + x_{42} + x_{43} + x_{51} + x_{52} &\ge 40\\
x_{34} + x_{43} + x_{52} &\ge 56
\end{aligned}
```

La contrainte « tout rendre le 31 juillet » est déjà dans le choix des indices (j + i − 1 ≤ 6).

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ ℕ (on ne loue pas une fraction de contrat).

</div>

**Solution** (non demandée) : 7 contrats de 3 mois en janvier, 3 de 5 mois en février, 26 de 4 mois en mars, 27 de 3 mois en avril, pour **2 108 k€**.

### Question 2

**(a)** On garde **la première agence**. Les deux autres proposent un **sous-ensemble** de ses contrats, aux mêmes prix : toute solution possible chez elles l'est aussi chez la première. Son optimum est donc au moins aussi bon (on optimise sur un ensemble plus grand).

**(b)** Si les contrats sont différents, on ne peut plus comparer sans calculer : on résout **le PL de chaque agence** (3 résolutions) et on garde la moins chère. On peut aussi tout mettre dans un seul PLNE avec une binaire zₐ par agence (Σ zₐ = 1 et xₐᵢⱼ ≤ M·zₐ), mais aucun modèle n'est demandé.

</details>

## A21 Ex I : ordonnancement de 3 tâches (6 pts)

Ordonnancement sur **une machine** de 3 tâches i ∈ {1, 2, 3} de durée pᵢ, date de disponibilité rᵢ et date d'échéance dᵢ. La tâche 1 doit être réalisée **en premier**. On note tᵢ la date de début de la tâche i.

1. Donner une formulation en PL **minimisant la date de terminaison** des tâches.
2. Des tâches peuvent **démarrer en avance** (avant rᵢ), avec une pénalité. Modifier la formulation pour **minimiser le nombre de tâches démarrées en avance**.

<details class="corr"><summary>Indice</summary>

Précédence : la tâche 1 finit avant que 2 et 3 commencent. Disjonction : 2 et 3 ne peuvent pas être en même temps, dans un ordre inconnu → une binaire et un grand M (cours §2.3).

</details>

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm par">

**Paramètres**

pᵢ, rᵢ, dᵢ pour i = 1, 2, 3 ; M une grande constante (par exemple max dᵢ + Σ pᵢ).

</div>

<div class="plm var">

**1 · Variables de décision**

- tᵢ = date de début de la tâche i
- b = 1 si la tâche 2 passe avant la tâche 3, 0 sinon
- C = date de fin de la dernière tâche (makespan)

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ C
```

> **Pourquoi min ?** On veut **terminer le plus tôt possible** : c'est une date (une durée). Ici « la date de terminaison des tâches » est comprise comme la date de fin de la dernière (C<sub>max</sub>) ; si tu choisis la somme des fins Σ(tᵢ + pᵢ), dis-le.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
t_i &\ge r_i && \forall i \quad\text{(disponibilité)}\\
t_i + p_i &\le d_i && \forall i \quad\text{(échéance)}\\
t_1 + p_1 \le t_2,\quad t_1 + p_1 &\le t_3 && \text{(précédence : 1 en premier)}\\
t_2 + p_2 &\le t_3 + M(1-b) && \text{(disjonction : si } b=1\text{, 2 avant 3)}\\
t_3 + p_3 &\le t_2 + M\,b && \text{(si } b=0\text{, 3 avant 2)}\\
C &\ge t_i + p_i && \forall i \quad\text{(C après toutes les tâches)}
\end{aligned}
```

Pas de disjonction entre 1 et les autres : la précédence règle déjà l'ordre.

</div>

<div class="plm dom">

**4 · Domaine**

tᵢ ≥ 0, C ≥ 0, b ∈ {0,1} : c'est un **PLNE**.

</div>

### Question 2 : démarrages en avance

Démarrer avant rᵢ devient permis : on **supprime** tᵢ ≥ rᵢ et on compte les tâches qui démarrent avant.

<div class="plm var">

**Variable ajoutée**

- eᵢ = 1 si la tâche i démarre en avance (tᵢ < rᵢ), 0 sinon

</div>

<div class="plm obj">

**Nouvelle fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i=1}^{3} e_i
```

> **Pourquoi min ?** Chaque démarrage en avance a un **coût** : on en veut le moins possible.

</div>

<div class="plm ctr">

**Contrainte qui remplace tᵢ ≥ rᵢ**

```latex
t_i \ge r_i - M\,e_i \qquad \forall i
```

Si eᵢ = 0, on retrouve tᵢ ≥ rᵢ ; si eᵢ = 1, la tâche peut démarrer avant. Les autres contraintes (échéances, précédence, disjonction) restent. Domaine : eᵢ ∈ {0,1}.

</div>

> **Pourquoi démarrer en avance ?** Parce qu'avec les échéances dᵢ le modèle de la question 1 peut être **infaisable** : avancer une tâche est alors le seul moyen de tout finir à temps. Si chaque tâche a son propre coût cᵢ, on minimise Σ cᵢ eᵢ ; si la pénalité est proportionnelle à l'avance, on prend une variable continue avᵢ ≥ rᵢ − tᵢ, avᵢ ≥ 0 et on minimise Σ avᵢ.

</details>
