# Exercices supplémentaires (§2.4)

Les 8 exercices de fin de poly. Tu les avais corrigés en TD : chaque correction reprend ton modèle, au propre, avec les 4 étapes séparées, une explication de min/max et les erreurs à corriger signalées en rouge.

<div class="legende"><span class="par">Paramètres</span><span class="var">1 · Variables de décision</span><span class="obj">2 · Fonction objectif</span><span class="ctr">3 · Contraintes</span><span class="dom">4 · Domaine</span></div>

## Ex 1 : la cafétéria

Le nombre d'employés souhaité le jour j de la semaine est Dⱼ. Un employé travaille **5 jours de suite** puis a **2 jours de repos**. Combien d'employés embaucher au minimum ?

<details class="corr"><summary>Indice</summary>

Le piège est le choix des variables. « Nombre d'employés présents le jour j » ne marche pas : on ne sait pas le relier aux cycles de 5 jours. Il faut compter les employés selon **le jour où ils commencent**.

</details>

<details class="corr"><summary>Voir la correction</summary>

<div class="plm var">

**1 · Variables de décision**

- xᵢ = nombre d'employés qui **commencent** leur semaine de travail le jour i, i = 1…7

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i=1}^{7} x_i
```

> **Pourquoi min ?** On cherche le **nombre minimum** d'employés à embaucher. Chaque employé commence un et un seul jour, donc Σ xᵢ est bien l'effectif total.

</div>

<div class="plm ctr">

**3 · Contraintes** (couvrir le besoin de chaque jour)

Le jour j, sont présents ceux qui ont commencé le jour j ou l'un des 4 jours précédents (la semaine tourne : avant le jour 1 vient le jour 7).

```latex
\begin{aligned}
x_1 + x_7 + x_6 + x_5 + x_4 &\ge D_1\\
x_2 + x_1 + x_7 + x_6 + x_5 &\ge D_2\\
&\ \,\vdots\\
x_7 + x_6 + x_5 + x_4 + x_3 &\ge D_7
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ ℕ (on embauche des personnes entières).

</div>

</details>

## Ex 2 : la fonderie

Commande de 1 000 t d'acier : au moins **0,45 % de manganèse (Mn)** et entre **3,25 % et 5 % de silicium (Si)**. Minerais A, B, C : Si = 4 %, 1 %, 0,6 % ; Mn = 0,45 %, 0,5 %, 0,4 %. On peut ajouter du Mn pur à 8 M€/t. Les minerais coûtent 21, 25 et 15 M€ par millier de tonnes. Vente à 0,45 M€/t, fonte d'un minerai : 0,005 M€/t. Comment produire pour maximiser le profit ?

<details class="corr"><summary>Voir la correction</summary>

<div class="plm var">

**1 · Variables de décision**

- x<sub>A</sub>, x<sub>B</sub>, x<sub>C</sub> = **part** (fraction des 1 000 t) de minerai A, B, C
- x<sub>M</sub> = part de manganèse pur ajouté

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

Avec des parts, une part x<sub>A</sub> correspond à 1 000·x<sub>A</sub> tonnes, soit 21·x<sub>A</sub> M€ (21 M€ le millier de tonnes) ; pour le Mn, 1 000·x<sub>M</sub> t × 8 M€ = 8 000·x<sub>M</sub>.

```latex
\min\ 21x_A + 25x_B + 15x_C + 8000\,x_M
```

> **Pourquoi min alors qu'on demande un max de profit ?** Profit = revenu − coût. Le revenu vaut 1 000 × 0,45 = 450 M€ quoi qu'on fasse : c'est une **constante**, elle ne change pas la solution optimale. Maximiser le profit revient donc à **minimiser le coût** (c'est la note du prof : « ce sont des constantes, donc elles ne rentrent pas en compte »).

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
x_A + x_B + x_C + x_M &= 1 &&\text{(on produit exactement les 1 000 t)}\\
0{,}45x_A + 0{,}5x_B + 0{,}4x_C + 100\,x_M &\ge 0{,}45 &&\text{(au moins 0,45 \% de Mn)}\\
3{,}25 \le 4x_A + x_B + 0{,}6x_C &\le 5 &&\text{(Si entre 3,25 et 5 \%)}
\end{aligned}
```

Les contraintes sont écrites en **pourcentages** : le Mn pur compte pour 100 %.

</div>

<div class="plm dom">

**4 · Domaine**

x<sub>A</sub>, x<sub>B</sub>, x<sub>C</sub>, x<sub>M</sub> ≥ 0.

</div>

<div class="piege">

**Petite précision par rapport à tes notes.** Le coût de fonte (0,005 M€ par tonne de **minerai**) vaut 5·(x<sub>A</sub> + x<sub>B</sub> + x<sub>C</sub>) M€ = 5·(1 − x<sub>M</sub>). Il n'est constant que si on n'ajoute pas de Mn. Pour être rigoureux, ajoute + 5(x<sub>A</sub> + x<sub>B</sub> + x<sub>C</sub>) dans l'objectif. Ici ça ne change pas l'optimum (x<sub>M</sub> est minuscule), mais un correcteur peut le relever.

</div>

**Solution** (non demandée) : environ 78 % de A, 22 % de C et 0,01 % de Mn, pour un coût d'environ 20,6 M€ (25,6 M€ avec la fonte).

</details>

## Ex 3 : chargement équilibré des wagons

N wagons de charge utile P, m caisses de poids p₁…pₘ. On sait qu'on peut tout charger.

1. Répartir les caisses pour respecter les charges et **minimiser la charge du wagon le plus chargé**.
2. Cas de **deux wagons** : faire le lien avec le sac à dos.

<details class="corr"><summary>Indice</summary>

Question 1 : « minimiser le plus chargé » = **min max** → une variable y qui majore la charge de chaque wagon.

</details>

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si la caisse i est dans le wagon j, 0 sinon
- y = poids du wagon le plus chargé

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ y
```

> **Pourquoi min ?** On veut que le wagon le plus chargé le soit **le moins possible** : c'est un problème **min max**. On minimise un majorant y de toutes les charges ; à l'optimum, y colle à la charge du plus chargé.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{N} x_{ij} &= 1 && \forall i \in \{1..m\} \quad\text{(chaque caisse dans un wagon)}\\
\sum_{i=1}^{m} p_i\,x_{ij} &\le y && \forall j \in \{1..N\} \quad\text{(y majore chaque wagon)}\\
y &\le P && \text{(charge utile)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ {0,1}, y ≥ 0.

</div>

### Question 2 : deux wagons

Avec deux wagons, il suffit de choisir ce qui va dans le wagon 1 (le reste va dans le wagon 2).

<div class="plm var">

**1 · Variables de décision**

- xᵢ = 1 si la caisse i est dans le wagon 1, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens max">MAX</span>

```latex
\max \sum_{i=1}^{m} p_i\,x_i
```

> **Pourquoi max maintenant ?** Équilibrer les deux wagons, c'est remplir le wagon 1 **le plus possible sans dépasser la moitié** du poids total. Le wagon 2 reçoit le reste, qui est alors le plus petit possible au-dessus de la moitié : c'est exactement minimiser le plus chargé.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\sum_{i=1}^{m} p_i\,x_i \le \frac{1}{2}\sum_{i=1}^{m} p_i
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ {0,1}.

</div>

**Lien avec le sac à dos** : c'est un sac à dos de capacité C = Σpᵢ / 2 où la **valeur** de chaque objet est égale à son **poids** (vᵢ = pᵢ). Même question en P19 (bin packing, k = 2).

</details>

## Ex 4 : sauvegarde sur disquettes

p disquettes de capacité C, n fichiers de tailles fᵢ, sans compression. Répartir les fichiers pour **utiliser le moins de disquettes possible**.

<details class="corr"><summary>Voir la correction</summary>

C'est le **bin packing**. (Dans tes notes, ce modèle est écrit sous « Alternative ex 4 » à côté de l'exercice 3.)

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si le fichier i est sur la disquette j, 0 sinon
- yⱼ = 1 si la disquette j est utilisée, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{j=1}^{p} y_j
```

> **Pourquoi min ?** On veut le **nombre minimum** de disquettes : c'est le nombre de yⱼ à 1.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{p} x_{ij} &= 1 && \forall i \in \{1..n\} \quad\text{(chaque fichier sur une disquette)}\\
\sum_{i=1}^{n} f_i\,x_{ij} &\le C\,y_j && \forall j \in \{1..p\} \quad\text{(capacité, seulement si utilisée)}
\end{aligned}
```

Le « C·yⱼ » fait deux choses : si yⱼ = 0, aucun fichier ne peut aller sur la disquette j ; si yⱼ = 1, on respecte sa capacité.

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ, yⱼ ∈ {0,1}.

</div>

<div class="piege">

**Coquilles dans tes notes** : le domaine est {0, 1} (pas {0, m}), et l'indice j va de 1 à p (nombre de disquettes), pas jusqu'à 4 ni n.

</div>

</details>

## Ex 5 : caméras de surveillance

Installer des caméras aux carrefours d'une zone industrielle. Une caméra voit toutes les rues qui partent de son carrefour. Installer le **moins de caméras possible** pour surveiller toutes les rues. La zone est un graphe : sommets = carrefours, arêtes = rues.

<details class="corr"><summary>Voir la correction</summary>

C'est la **couverture de sommets** (vertex cover), le problème de la galerie d'art du §1.4.4.

<div class="plm var">

**1 · Variables de décision**

- xᵢ = 1 si on place une caméra au carrefour i, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i} x_i
```

> **Pourquoi min ?** « Install a minimum number of cameras ».

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
x_i + x_j \ge 1 \qquad \forall\ \text{rue } (i,j) \in E
```

Chaque rue est vue si au moins un de ses deux bouts a une caméra.

</div>

<div class="plm dom">

**4 · Domaine**

xᵢ ∈ {0,1}.

</div>

C'est un cas particulier de l'**ensemble intersectant** de P19 (chaque rue est un ensemble de 2 carrefours) et le même problème que la couverture de sommets de A18 et P18 en PPC.

</details>

## Ex 6 : transport de conteneurs par barges

Une société italienne envoie des conteneurs vides de n dépôts vers m ports. Le dépôt i dispose de aᵢ conteneurs, le port j en demande bⱼ. Une barge porte **au plus 2 conteneurs** ; le transport coûte p €/km par barge ; distances Dᵢⱼ. Formuler le transport de coût minimal.

<details class="corr"><summary>Voir la correction</summary>

<div class="plm par">

**Paramètres**

aᵢ conteneurs disponibles au dépôt i ; bⱼ conteneurs demandés au port j ; Dᵢⱼ distance de i à j ; p coût par km et par barge.

</div>

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = nombre de barges transportant **2** conteneurs de i vers j
- yᵢⱼ = nombre de barges transportant **1** conteneur de i vers j

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min\ p\sum_{i=1}^{n}\sum_{j=1}^{m} D_{ij}\,(x_{ij} + y_{ij})
```

> **Pourquoi min ?** « Minimal cost transport ». Le coût dépend du nombre de **barges**, pas de conteneurs : une barge pleine ou à moitié vide coûte pareil.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{m} (2x_{ij} + y_{ij}) &\le a_i && \forall i \quad\text{(on n'envoie pas plus que le stock du dépôt)}\\
\sum_{i=1}^{n} (2x_{ij} + y_{ij}) &\ge b_j && \forall j \quad\text{(la demande du port est satisfaite)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ, yᵢⱼ ∈ ℕ.

</div>

<div class="piege">

**À corriger dans tes notes.** (1) Le domaine doit être **entier** (ℕ) : on ne loue pas 0,5 barge, et « ≥ 0 » seul autoriserait des barges fractionnaires. (2) Pour la demande, « = bⱼ » marche si l'offre totale suffit, mais « ≥ bⱼ » est plus sûr. (3) Remarque bonus : à l'optimum yᵢⱼ ≤ 1, car deux barges à 1 conteneur coûtent plus cher qu'une barge à 2.

</div>

</details>

## Ex 7 : livraison de colis lourds

n colis de poids wᵢ, m véhicules de charge utile pⱼ et de coût journalier cⱼ. Chaque véhicule ne livre dans la journée que des colis dont la somme des poids ne dépasse pas sa charge.

1. Plan de transport journalier (véhicule / colis) de coût minimal.
2. Comment être sûr que les colis l et q ne partent pas dans le même véhicule ?

<details class="corr"><summary>Voir la correction</summary>

### Question 1

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si le colis i est affecté au véhicule j, 0 sinon
- yⱼ = 1 si le véhicule j est utilisé, 0 sinon

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{j=1}^{m} c_j\,y_j
```

> **Pourquoi min ?** On paie cⱼ par véhicule **utilisé** dans la journée : c'est un coût.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{i=1}^{n} w_i\,x_{ij} &\le p_j\,y_j && \forall j \quad\text{(charge utile, seulement si utilisé)}\\
\sum_{j=1}^{m} x_{ij} &= 1 && \forall i \quad\text{(chaque colis dans un véhicule)}
\end{aligned}
```

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ {0,1}, yⱼ ∈ {0,1}.

</div>

C'est un bin packing où les « boîtes » ont des tailles et des coûts différents.

### Question 2

<div class="plm ctr">

**Contrainte ajoutée**

```latex
x_{lj} + x_{qj} \le 1 \qquad \forall j \in \{1..m\}
```

Dans chaque véhicule, au plus un des deux colis.

</div>

</details>

## Ex 8 : transport combiné

T tonnes à transporter sur un trajet fixe de n villes (1 → 2 → … → n). Trois modes : rail, route, air. On peut changer de mode dans les villes intermédiaires i ∈ {2..n−1}, mais un seul mode entre deux villes consécutives. Coût wᵢⱼ du tronçon partant de la ville i en mode j ; coût cⱼₖ pour passer du mode j au mode k. Minimiser le coût total.

<details class="corr"><summary>Indice</summary>

Une binaire par (tronçon, mode). Le coût de changement apparaît quand le tronçon i−1 est en mode j **et** le tronçon i en mode k : c'est un **produit de deux binaires**, à linéariser (§1.3).

</details>

<details class="corr"><summary>Voir la correction</summary>

<div class="plm var">

**1 · Variables de décision**

- xᵢⱼ = 1 si on utilise le mode j sur le tronçon de i à i+1, 0 sinon (i = 1…n−1, j = 1…3)
- yᵢⱼₖ = 1 si on change du mode j au mode k dans la ville i, 0 sinon (i = 2…n−1)

</div>

<div class="plm obj">

**2 · Fonction objectif** <span class="sens min">MIN</span>

```latex
\min \sum_{i=1}^{n-1}\sum_{j=1}^{3} w_{ij}\,x_{ij} \;+\; \sum_{i=2}^{n-1}\sum_{j=1}^{3}\sum_{k=1}^{3} c_{jk}\,y_{ijk}
```

> **Pourquoi min ?** « Minimize the total cost » = coûts des tronçons + coûts des changements de mode.

</div>

<div class="plm ctr">

**3 · Contraintes**

```latex
\begin{aligned}
\sum_{j=1}^{3} x_{ij} &= 1 && \forall i \in \{1..n-1\} \quad\text{(un seul mode par tronçon)}\\
x_{i-1,j} + x_{ik} &\le y_{ijk} + 1 && \forall i \in \{2..n-1\},\ \forall j, k\\
x_{i-1,j} + x_{ik} &\ge 2\,y_{ijk} && \forall i \in \{2..n-1\},\ \forall j, k
\end{aligned}
```

Ces deux contraintes linéarisent **yᵢⱼₖ = xᵢ₋₁,ⱼ · xᵢₖ** (ton tableau « si xᵢ₋₁,ⱼ = 1 et xᵢₖ = 1 alors yᵢⱼₖ = 1 ») :

| xᵢ₋₁,ⱼ | xᵢₖ | 1re contrainte | 2e contrainte | yᵢⱼₖ |
| --- | --- | --- | --- | --- |
| 1 | 1 | 2 ≤ y + 1 → y ≥ 1 | 2 ≥ 2y | **1** |
| 1 | 0 | 1 ≤ y + 1 | 1 ≥ 2y → y = 0 | **0** |
| 0 | 0 | toujours vraie | 0 ≥ 2y → y = 0 | **0** |

</div>

<div class="plm dom">

**4 · Domaine**

xᵢⱼ ∈ {0,1}, yᵢⱼₖ ∈ {0,1}.

</div>

> **Pour aller plus vite à l'examen.** Comme on **minimise** et que cⱼₖ ≥ 0, le solveur met de lui-même yᵢⱼₖ à 0 quand il le peut. La 1re contrainte (qui force y à 1) suffit donc ; la 2e est juste plus propre. On pose cⱼⱼ = 0 (garder le même mode ne coûte rien).

</details>
