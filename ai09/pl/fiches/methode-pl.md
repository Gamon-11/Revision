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

Un PL n'accepte que des expressions **linéaires** : des nombres × des variables, additionnés. Dès que l'énoncé fait apparaître un max, un min, une valeur absolue, un produit de variables ou un « ou », il faut une astuce. Il y en a 5 à connaître, chacune avec son dessin.

### 1. min max (ou max min) : une variable « plafond »

**Quand ?** « Minimiser le chargement du wagon **le plus chargé** », « minimiser la distance **maximale** », « la partition **la plus équitable** ».

**L'idée.** On ne sait pas à l'avance quel wagon sera le plus chargé, donc on ne peut pas écrire « min charge du wagon 2 ». On ajoute une variable **y** qui doit rester **au-dessus de toutes les charges**, comme un plafond, puis on fait descendre ce plafond le plus bas possible. Il s'arrête quand il touche la barre la plus haute : à ce moment, y vaut exactement la charge maximale.

<figure class="fig"><svg viewBox="0 0 640 232" role="img" aria-label="min max : y descend jusqu à la barre la plus haute" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="40" y1="200" x2="520" y2="200" stroke="currentColor" stroke-width="1.5"/><rect x="90" y="110" width="70" height="90" rx="3" fill="#1f6fd1" fill-opacity="0.75"/><text x="125" y="218" text-anchor="middle">wagon 1</text><text x="125" y="128" text-anchor="middle" fill="#fff" font-weight="600">9 t</text><rect x="200" y="60" width="70" height="140" rx="3" fill="#1f6fd1" fill-opacity="0.75"/><text x="235" y="218" text-anchor="middle">wagon 2</text><text x="235" y="78" text-anchor="middle" fill="#fff" font-weight="600">14 t</text><rect x="310" y="90" width="70" height="110" rx="3" fill="#1f6fd1" fill-opacity="0.75"/><text x="345" y="218" text-anchor="middle">wagon 3</text><text x="345" y="108" text-anchor="middle" fill="#fff" font-weight="600">11 t</text><line x1="70" y1="25" x2="400" y2="25" stroke="#8a96a6" stroke-width="2" stroke-dasharray="6 5"/><text x="408" y="29" text-anchor="start" fill="#8a96a6">y au départ (trop haut)</text><line x1="235" y1="30" x2="235" y2="54" stroke="#e07b00" stroke-width="2" marker-end="url(#ar)"/><line x1="70" y1="60" x2="400" y2="60" stroke="#e07b00" stroke-width="3"/><text x="408" y="58" text-anchor="start" fill="#e07b00" font-weight="600">y optimal = 14 t</text><text x="408" y="74" text-anchor="start" fill="#e07b00">= la charge du plus chargé</text><text x="450" y="140" text-anchor="middle" font-size="12">chaque barre doit</text><text x="450" y="156" text-anchor="middle" font-size="12">rester sous y :</text><text x="450" y="172" text-anchor="middle" fill="#1f6fd1" font-weight="600">charge ≤ y</text></svg><figcaption>Exemple : 3 wagons chargés à 9, 14 et 11 t. Le plafond y descend jusqu&#39;à 14 t et ne peut pas aller plus bas, sinon la contrainte « charge du wagon 2 ≤ y » serait violée.</figcaption></figure>

```latex
\min\ \max_j\ f_j(x) \quad\Longrightarrow\quad \min\ y \quad \text{s.c.}\quad f_j(x) \le y\quad \forall j
```

**Max min**, c'est le même dessin à l'envers : un **plancher** y sous toutes les quantités, qu'on fait monter (max y avec fⱼ(x) ≥ y).

> **Attention.** Ça marche pour **min** d'un max (ou max d'un min). Pour « max du max », le plafond monterait à l'infini : il faudrait une autre méthode (binaires). Tombé en A23 (partition équitable), P19 (capacité maximale), wagons (§2.4 Ex 3).

### 2. Valeur absolue : deux droites qui forment un V

**Quand ?** « Minimiser l'écart |a − b| », l'exercice 3 du chapitre 1.

**L'idée.** |x| vaut x si x est positif, −x s'il est négatif : c'est **le plus grand des deux**, |x| = max(x, −x). On est donc dans le cas 1 ! On ajoute un plafond t avec **t ≥ x** et **t ≥ −x**, et on minimise t. Sur le dessin, t doit être au-dessus des deux droites (zone verte) ; en minimisant, il descend jusqu'au V, c'est-à-dire jusqu'à |x|.

<figure class="fig"><svg viewBox="0 0 560 232" role="img" aria-label="valeur absolue : t au-dessus des droites t = x et t = -x" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><polygon points="280,200 520,20 40,20" fill="#178a50" fill-opacity="0.13"/><line x1="20" y1="200" x2="545" y2="200" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="548" y="195" text-anchor="end" fill="currentColor">x</text><line x1="280" y1="225" x2="280" y2="10" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="290" y="18" text-anchor="start" fill="currentColor">t</text><line x1="40" y1="197" x2="40" y2="203" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="197" x2="80" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="80" y="216" text-anchor="middle" font-size="11">-5</text><line x1="120" y1="197" x2="120" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="120" y="216" text-anchor="middle" font-size="11">-4</text><line x1="160" y1="197" x2="160" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="160" y="216" text-anchor="middle" font-size="11">-3</text><line x1="200" y1="197" x2="200" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="200" y="216" text-anchor="middle" font-size="11">-2</text><line x1="240" y1="197" x2="240" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="240" y="216" text-anchor="middle" font-size="11">-1</text><line x1="320" y1="197" x2="320" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="320" y="216" text-anchor="middle" font-size="11">1</text><line x1="360" y1="197" x2="360" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="360" y="216" text-anchor="middle" font-size="11">2</text><line x1="400" y1="197" x2="400" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="400" y="216" text-anchor="middle" font-size="11">3</text><line x1="440" y1="197" x2="440" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="440" y="216" text-anchor="middle" font-size="11">4</text><line x1="480" y1="197" x2="480" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="480" y="216" text-anchor="middle" font-size="11">5</text><line x1="520" y1="197" x2="520" y2="203" stroke="currentColor" stroke-width="1.5"/><line x1="280" y1="200" x2="520" y2="20" stroke="#1f6fd1" stroke-width="2.5"/><text x="454" y="96" text-anchor="start" fill="#1f6fd1" font-weight="600">t ≥ x</text><line x1="280" y1="200" x2="40" y2="20" stroke="#c2410c" stroke-width="2.5"/><text x="106" y="96" text-anchor="end" fill="#c2410c" font-weight="600">t ≥ −x</text><text x="290" y="38.0" text-anchor="start" fill="#178a50" font-weight="600">zone permise</text><text x="290" y="53.0" text-anchor="start" fill="#178a50" font-size="11">(t au-dessus des deux droites)</text><line x1="160" y1="24" x2="160" y2="102" stroke="#e07b00" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ar)"/><circle cx="160" cy="110" r="6" fill="#e07b00"/><text x="150" y="132" text-anchor="end" fill="#e07b00" font-weight="600">min t → t = 3 = |−3|</text><circle cx="360" cy="140" r="6" fill="#e07b00"/><text x="372" y="158" text-anchor="start" fill="#e07b00" font-weight="600">x = 2 → t = 2</text></svg><figcaption>Pour x = −3, la plus haute des deux droites est t = −x = 3 : t descend jusqu&#39;à 3 = |−3|. Pour x = 2, c&#39;est t = x = 2.</figcaption></figure>

```latex
\min\ |x| \quad\Longrightarrow\quad \min\ t \quad\text{s.c.}\quad t \ge x,\quad t \ge -x
```

**Deuxième méthode** (celle de la forme standard) : x = u − v et |x| = u + v, voir le dessin suivant.

#### Et pour **maximiser** |x| ? (plus difficile, peut tomber)

On pourrait croire qu'il suffit de retourner les inégalités : max t avec t ≤ x et t ≤ −x. **C'est faux.** Avec x = −3, ça donne t ≤ −3 **et** t ≤ 3, donc t vaut au plus −3, alors qu'on voulait |−3| = 3.

Ce qu'il faut vraiment, c'est t ≤ x **ou** t ≤ −x (t doit rester sous la plus grande des deux droites, pas sous les deux). Or dans un PL, toutes les contraintes s'appliquent **en même temps** : un « ou » ne s'écrit pas directement.

<figure class="fig"><svg viewBox="0 0 560 232" role="img" aria-label="max valeur absolue : zone non convexe sous le V" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><polygon points="160,218.0 160,110 280,200 400,110 400,218.0" fill="#c2410c" fill-opacity="0.13"/><line x1="20" y1="200" x2="545" y2="200" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="548" y="195" text-anchor="end" fill="currentColor">x</text><line x1="280" y1="225" x2="280" y2="10" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="290" y="18" text-anchor="start" fill="currentColor">t</text><line x1="80" y1="197" x2="80" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="80" y="216" text-anchor="middle" font-size="11">-5</text><line x1="120" y1="197" x2="120" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="120" y="216" text-anchor="middle" font-size="11">-4</text><line x1="160" y1="197" x2="160" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="160" y="216" text-anchor="middle" font-size="11">-3</text><line x1="200" y1="197" x2="200" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="200" y="216" text-anchor="middle" font-size="11">-2</text><line x1="240" y1="197" x2="240" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="240" y="216" text-anchor="middle" font-size="11">-1</text><line x1="320" y1="197" x2="320" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="320" y="216" text-anchor="middle" font-size="11">1</text><line x1="360" y1="197" x2="360" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="360" y="216" text-anchor="middle" font-size="11">2</text><line x1="400" y1="197" x2="400" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="400" y="216" text-anchor="middle" font-size="11">3</text><line x1="440" y1="197" x2="440" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="440" y="216" text-anchor="middle" font-size="11">4</text><line x1="480" y1="197" x2="480" y2="203" stroke="currentColor" stroke-width="1.5"/><text x="480" y="216" text-anchor="middle" font-size="11">5</text><line x1="280" y1="200" x2="480" y2="50" stroke="#1f6fd1" stroke-width="2.5"/><text x="480" y="42" text-anchor="middle" fill="#1f6fd1" font-weight="600">t ≤ x</text><line x1="280" y1="200" x2="80" y2="50" stroke="#c2410c" stroke-width="2.5"/><text x="80" y="42" text-anchor="middle" fill="#c2410c" font-weight="600">t ≤ −x</text><line x1="160" y1="218.0" x2="160" y2="110" stroke="#8a96a6" stroke-width="1" stroke-dasharray="3 3"/><line x1="400" y1="218.0" x2="400" y2="110" stroke="#8a96a6" stroke-width="1" stroke-dasharray="3 3"/><text x="280" y="171.5" text-anchor="middle" fill="#c2410c" font-weight="600" font-size="12">zone permise : sous l&#39;une OU l&#39;autre</text><text x="280" y="186.5" text-anchor="middle" fill="#c2410c" font-size="11">(forme de V : pas convexe)</text><line x1="160" y1="209.0" x2="160" y2="118" stroke="#e07b00" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ar)"/><circle cx="160" cy="110" r="6" fill="#e07b00"/><text x="150" y="134" text-anchor="end" fill="#e07b00" font-weight="600">max t → t = 3 = |−3|</text></svg><figcaption>Pour maximiser, t doit être sous l&#39;une <strong>ou</strong> l&#39;autre droite : la zone a une forme de V, avec un creux. Un PL ne sait décrire que des zones sans creux (convexes) : il faut une binaire.</figcaption></figure>

**La solution : une binaire b et un grand M**, exactement comme la disjonction de l'astuce 5. On suppose x borné : −L ≤ x ≤ L.

```latex
\max\ t \quad\text{s.c.}\quad t \le x + M(1 - b),\qquad t \le -x + M\,b,\qquad -L \le x \le L,\qquad b \in \{0,1\}
```

- **b = 1** : la 1re contrainte devient t ≤ x (active), la 2e devient t ≤ −x + M, toujours vraie. Le solveur choisit b = 1 quand x ≥ 0.
- **b = 0** : c'est l'inverse, t ≤ −x est active. Le solveur choisit b = 0 quand x ≤ 0.

**Combien vaut M ?** Il faut que la contrainte désactivée soit vraie quoi qu'il arrive. Avec b = 1, on a besoin de −x + M ≥ x, soit M ≥ 2x, donc **M ≥ 2L** suffit.

Autre écriture équivalente avec u et v : x = u − v, max u + v, et on interdit u et v positifs en même temps avec u ≤ L·b et v ≤ L·(1 − b).

<div class="astuce">

**À retenir.** min |x| : facile, deux contraintes « ≥ » (t ≥ x **et** t ≥ −x). max |x| : un « ou » caché, donc une binaire et un grand M. Même règle que pour min max : min d'un max est facile, **max d'un max** demande une binaire.

</div>

<details class="corr"><summary>Mini-exercice : max |x − 1| sous 0 ≤ x ≤ 5</summary>

On pose t pour |x − 1|. Ici x − 1 varie entre −1 et 4, donc |x − 1| ≤ 4 et **M = 2 × 4 = 8** suffit.

```latex
\max\ t \quad\text{s.c.}\quad t \le (x-1) + 8(1-b),\qquad t \le -(x-1) + 8b,\qquad 0 \le x \le 5,\qquad b\in\{0,1\}
```

Avec b = 1 : t ≤ x − 1, le meilleur est x = 5, t = 4. Avec b = 0 : t ≤ 1 − x, le meilleur est x = 0, t = 1. Le solveur garde **b = 1, x = 5, t = 4** = |5 − 1|. ✔

Si on avait écrit (à tort) t ≤ x − 1 **et** t ≤ 1 − x, le meilleur serait x = 1, t = 0 : complètement faux.

</details>

### 3. Variable libre : x = u − v

**Quand ?** Une variable qui peut être négative (forme standard), ou pour remplacer une valeur absolue.

**L'idée.** Tout nombre est « une partie positive moins une partie négative ». On coupe x en deux variables positives : **u** (ce qui est à droite de 0) et **v** (ce qui est à gauche).

<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="x = u - v sur une droite graduée" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="20" y1="70" x2="540" y2="70" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="64" x2="30" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="30" y="94" text-anchor="middle" font-size="11">-5</text><line x1="80" y1="64" x2="80" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="80" y="94" text-anchor="middle" font-size="11">-4</text><line x1="130" y1="64" x2="130" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="130" y="94" text-anchor="middle" font-size="11">-3</text><line x1="180" y1="64" x2="180" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="180" y="94" text-anchor="middle" font-size="11">-2</text><line x1="230" y1="64" x2="230" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="230" y="94" text-anchor="middle" font-size="11">-1</text><line x1="280" y1="64" x2="280" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="280" y="94" text-anchor="middle" font-size="11">0</text><line x1="330" y1="64" x2="330" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="330" y="94" text-anchor="middle" font-size="11">1</text><line x1="380" y1="64" x2="380" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="380" y="94" text-anchor="middle" font-size="11">2</text><line x1="430" y1="64" x2="430" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="430" y="94" text-anchor="middle" font-size="11">3</text><line x1="480" y1="64" x2="480" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="480" y="94" text-anchor="middle" font-size="11">4</text><line x1="530" y1="64" x2="530" y2="76" stroke="currentColor" stroke-width="1.5"/><text x="530" y="94" text-anchor="middle" font-size="11">5</text><rect x="130" y="40" width="150" height="14" rx="3" fill="#c2410c" fill-opacity="0.8"/><text x="205.0" y="35" text-anchor="middle" fill="#c2410c" font-weight="600">v = 3</text><circle cx="130" cy="70" r="7" fill="#c2410c"/><text x="130" y="122" text-anchor="middle" fill="#c2410c" font-weight="600">x = −3</text><text x="130" y="140" text-anchor="middle" fill="#c2410c">u = 0, v = 3</text><rect x="280" y="40" width="100" height="14" rx="3" fill="#1f6fd1" fill-opacity="0.8"/><text x="330.0" y="35" text-anchor="middle" fill="#1f6fd1" font-weight="600">u = 2</text><circle cx="380" cy="70" r="7" fill="#1f6fd1"/><text x="380" y="122" text-anchor="middle" fill="#1f6fd1" font-weight="600">x = 2</text><text x="380" y="140" text-anchor="middle" fill="#1f6fd1">u = 2, v = 0</text><text x="280" y="170" text-anchor="middle" font-weight="700">x = u − v   et   |x| = u + v</text><text x="280" y="188" text-anchor="middle" font-size="12">u = partie positive, v = partie négative</text></svg><figcaption>x = −3 s&#39;écrit u = 0, v = 3 ; x = 2 s&#39;écrit u = 2, v = 0. Dans les deux cas u + v est la distance à 0, donc |x|.</figcaption></figure>

Pourquoi |x| = u + v ? En théorie on pourrait prendre x = −3 avec u = 1, v = 4 (u + v = 5 ≠ 3). Mais si on **minimise** u + v, le solveur prend toujours la version où l'une des deux vaut 0, donc u + v = |x|.

### 4. Produit d'une binaire et d'une variable : y = a·x

**Quand ?** Un coût qui ne compte « que si on ouvre / utilise / choisit » : a est une quantité (0 ≤ a ≤ M) et x ∈ {0, 1} un choix. Le produit a·x n'est pas linéaire (deux variables multipliées).

**L'idée.** On remplace a·x par une nouvelle variable **y**, et on écrit des contraintes qui « coincent » y sur la bonne valeur dans les deux cas possibles :

```latex
y \le a,\qquad y \le M x,\qquad y \ge a - (1 - x) M,\qquad y \ge 0
```

<figure class="fig"><svg viewBox="0 0 640 350" role="img" aria-label="linéarisation de y = a x" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><text x="20" y="20" text-anchor="start" font-weight="700" font-size="15">x = 0</text><line x1="80" y1="118" x2="520" y2="118" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="113" x2="80" y2="123" stroke="currentColor" stroke-width="1.5"/><text x="80" y="138" text-anchor="middle" font-size="12">0</text><line x1="230" y1="113" x2="230" y2="123" stroke="currentColor" stroke-width="1.5"/><text x="230" y="138" text-anchor="middle" font-size="12">a</text><line x1="500" y1="113" x2="500" y2="123" stroke="currentColor" stroke-width="1.5"/><text x="500" y="138" text-anchor="middle" font-size="12">M</text><rect x="80" y="32" width="150" height="12" rx="3" fill="#1f6fd1" fill-opacity="0.7"/><text x="530" y="43" text-anchor="start" fill="#1f6fd1" font-weight="600" font-size="12">y ≤ a</text><circle cx="80" cy="62" r="6" fill="#8a3ffc"/><text x="530" y="67" text-anchor="start" fill="#8a3ffc" font-weight="600" font-size="12">y ≤ M·x</text><rect x="80" y="80" width="420" height="12" rx="3" fill="#e07b00" fill-opacity="0.7"/><text x="530" y="91" text-anchor="start" fill="#e07b00" font-weight="600" font-size="12">y ≥ a − (1−x)·M</text><circle cx="80" cy="118" r="8" fill="#178a50"/><text x="300" y="160" text-anchor="middle" fill="#178a50" font-weight="700">seule valeur possible : y = 0 = a·0</text><text x="20" y="195" text-anchor="start" font-weight="700" font-size="15">x = 1</text><line x1="80" y1="293" x2="520" y2="293" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="288" x2="80" y2="298" stroke="currentColor" stroke-width="1.5"/><text x="80" y="313" text-anchor="middle" font-size="12">0</text><line x1="230" y1="288" x2="230" y2="298" stroke="currentColor" stroke-width="1.5"/><text x="230" y="313" text-anchor="middle" font-size="12">a</text><line x1="500" y1="288" x2="500" y2="298" stroke="currentColor" stroke-width="1.5"/><text x="500" y="313" text-anchor="middle" font-size="12">M</text><rect x="80" y="207" width="150" height="12" rx="3" fill="#1f6fd1" fill-opacity="0.7"/><text x="530" y="218" text-anchor="start" fill="#1f6fd1" font-weight="600" font-size="12">y ≤ a</text><rect x="80" y="231" width="420" height="12" rx="3" fill="#8a3ffc" fill-opacity="0.7"/><text x="530" y="242" text-anchor="start" fill="#8a3ffc" font-weight="600" font-size="12">y ≤ M·x</text><rect x="230" y="255" width="270" height="12" rx="3" fill="#e07b00" fill-opacity="0.7"/><text x="530" y="266" text-anchor="start" fill="#e07b00" font-weight="600" font-size="12">y ≥ a − (1−x)·M</text><circle cx="230" cy="293" r="8" fill="#178a50"/><text x="300" y="335" text-anchor="middle" fill="#178a50" font-weight="700">seule valeur possible : y = a = a·1</text><line x1="10" y1="178" x2="550" y2="178" stroke="#8a96a6" stroke-width="1" stroke-dasharray="4 4"/></svg><figcaption>Chaque barre de couleur est l&#39;intervalle permis par une contrainte. Pour x = 0, « y ≤ M·0 » écrase tout à 0. Pour x = 1, « y ≤ a » et « y ≥ a » coincent y sur a. Dans les deux cas y = a·x.</figcaption></figure>

**Pour deux binaires** (y = x₁·x₂, « on change de mode » dans le transport combiné) : y ≤ x₁, y ≤ x₂, y ≥ x₁ + x₂ − 1. Vérifie avec le tableau de vérité de l'exercice 8 du §2.4 : y vaut 1 seulement si les deux valent 1.

### 5. Disjonction « ou » avec un grand M (ordonnancement)

**Quand ?** Deux tâches sur la même machine : « i avant j **ou** j avant i ». Un « ou » n'est pas linéaire.

**L'idée.** Une binaire **b** choisit l'ordre. On écrit les deux contraintes, mais on ajoute à l'une ou à l'autre un nombre énorme M qui la rend **toujours vraie**, donc sans effet. Selon b, c'est l'une ou l'autre qui est « désactivée ».

```latex
t_i + p_i \le t_j + M(1-b),\qquad t_j + p_j \le t_i + M b,\qquad b\in\{0,1\}
```

<figure class="fig"><svg viewBox="0 0 640 200" role="img" aria-label="disjonction big M : b choisit l ordre des taches" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="13" fill="currentColor"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><text x="10" y="18" text-anchor="start" font-weight="700" font-size="15">b = 1</text><line x1="40" y1="70" x2="516" y2="70" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="516" y="88" text-anchor="end" fill="currentColor" font-size="11">temps</text><rect x="74" y="30" width="136" height="34" rx="4" fill="#1f6fd1" fill-opacity="0.85"/><text x="142.0" y="52" text-anchor="middle" fill="#fff" font-weight="700">tâche i</text><rect x="210" y="30" width="102" height="34" rx="4" fill="#8a3ffc" fill-opacity="0.85"/><text x="261.0" y="52" text-anchor="middle" fill="#fff" font-weight="700">tâche j</text><text x="354" y="40" text-anchor="start" fill="#178a50" font-weight="600" font-size="12">✔ tᵢ + pᵢ ≤ tⱼ  (active)</text><text x="354" y="60" text-anchor="start" fill="#8a96a6" font-size="12">tⱼ + pⱼ ≤ tᵢ + M  (toujours vraie)</text><text x="10" y="118" text-anchor="start" font-weight="700" font-size="15">b = 0</text><line x1="40" y1="170" x2="516" y2="170" stroke="currentColor" stroke-width="1.5" marker-end="url(#ar)"/><text x="516" y="188" text-anchor="end" fill="currentColor" font-size="11">temps</text><rect x="74" y="130" width="102" height="34" rx="4" fill="#1f6fd1" fill-opacity="0.85"/><text x="125.0" y="152" text-anchor="middle" fill="#fff" font-weight="700">tâche j</text><rect x="176" y="130" width="136" height="34" rx="4" fill="#8a3ffc" fill-opacity="0.85"/><text x="244.0" y="152" text-anchor="middle" fill="#fff" font-weight="700">tâche i</text><text x="354" y="140" text-anchor="start" fill="#178a50" font-weight="600" font-size="12">✔ tⱼ + pⱼ ≤ tᵢ  (active)</text><text x="354" y="160" text-anchor="start" fill="#8a96a6" font-size="12">tᵢ + pᵢ ≤ tⱼ + M  (toujours vraie)</text></svg><figcaption>b = 1 : M(1 − b) = 0, la 1re contrainte est active (i finit avant que j commence) et la 2e a + M, donc elle est toujours vraie. b = 0 : c&#39;est l&#39;inverse.</figcaption></figure>

**Comment choisir M ?** Assez grand pour qu'une contrainte « + M » soit vraie quoi qu'il arrive : par exemple la somme de toutes les durées (ou la plus grande date échue + la somme des durées). Exemples : Tapisall (§2.3.3), A21.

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
