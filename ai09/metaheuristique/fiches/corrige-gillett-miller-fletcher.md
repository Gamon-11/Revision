# Corrigé : VRP grille Q = 8 (Gillett-Miller + Fletcher)

Exercice IV de la copie 3, tombé **trois fois avec le même énoncé** (A06, A18, A23). Lis l'énoncé, fais le calcul sur papier, puis ouvre les corrections une par une.

## Énoncé

On considère le problème de tournées illustré par la figure 1. Les distances sont **euclidiennes** et les mailles de la figure sont de taille unitaire. On dispose de **deux véhicules de capacité Q = 8** pour effectuer les tournées. La demande de chaque client est indiquée entre parenthèses à côté de son numéro. Le dépôt central est noté D.

<svg viewBox="0 0 328 328" role="img" aria-label="Figure 1 : dépôt D et 13 clients avec leur demande" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg>

On propose de résoudre ce problème avec une heuristique rapide : déterminer des clusters avec la méthode de découpage de **Gillett et Miller**, puis appliquer l'heuristique de **Fletcher** pour résoudre le TSP dans chacun de ces clusters.

1. Appliquer cette heuristique avec la position initiale de l'axe de balayage de la figure 2, puis avec l'axe de la figure 3 (un point sur l'axe fait partie du premier cluster). Donner la distance parcourue.
2. Que constate-t-on ?
3. Proposer deux améliorations de cette méthode tout en conservant l'heuristique de Fletcher pour la résolution du TSP.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;align-items:start">
<figure style="margin:0"><svg viewBox="0 0 328 328" role="img" aria-label="Figure 2 : axe de balayage de D vers 5" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><line x1="164" y1="164" x2="14.0" y2="164.0" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><line x1="14.0" y1="164.0" x2="14.0" y2="128.0" stroke="currentColor" stroke-width="2" marker-end="url(#fl5)"/><defs><marker id="fl5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg><figcaption style="text-align:center;font-size:.85rem;color:var(--muted)">Figure 2 : axe de D vers 5</figcaption></figure>
<figure style="margin:0"><svg viewBox="0 0 328 328" role="img" aria-label="Figure 3 : axe de balayage de D vers 1" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><line x1="164" y1="164" x2="126.5" y2="14.0" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><line x1="126.5" y1="14.0" x2="161.4" y2="5.3" stroke="currentColor" stroke-width="2" marker-end="url(#fl1)"/><defs><marker id="fl1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg><figcaption style="text-align:center;font-size:.85rem;color:var(--muted)">Figure 3 : axe de D vers 1</figcaption></figure>
</div>

**Coordonnées relevées sur la figure** (origine en bas à gauche), utiles pour calculer les distances :

| Point | (x, y) | Demande | Point | (x, y) | Demande |
| --- | --- | --- | --- | --- | --- |
| D | (4, 4) |  | 7 | (2, 2) | 1 |
| 1 | (3, 8) | 2 | 8 | (3, 1) | 1 |
| 2 | (6, 8) | 1 | 9 | (4, 1) | 1 |
| 3 | (1, 7) | 1 | 10 | (6, 1) | 1 |
| 4 | (8, 6) | 2 | 11 | (1, 0) | 1 |
| 5 | (1, 4) | 1 | 12 | (3, 0) | 1 |
| 6 | (8, 3) | 1 | 13 | (5, 0) | 1 |

La demande totale vaut 15 et la capacité totale 16 : 2 véhicules suffisent, avec 8 dans le premier cluster et 7 dans le second.

<details class="corr"><summary>Rappel de méthode</summary>

**Gillett-Miller** : partir de l'axe, tourner autour de D dans le sens indiqué et ajouter les clients dans l'ordre où l'axe les rencontre, tant que la charge ne dépasse pas Q = 8. Le client suivant ouvre le cluster 2.

**Fletcher** (dépôt inclus dans chaque cluster) : trier toutes les arêtes par longueur croissante, puis ajouter la plus courte qui ne crée **ni sommet de degré 3, ni sous-cycle**. La dernière arête ferme le cycle hamiltonien.

En cas d'ex æquo, annonce ta règle sur la copie. Ici : D d'abord, puis par numéro de sommet.

</details>

## Question 1 en interactif

Les deux méthodes pas à pas sur le graphe : choisis l'onglet « axe fig. 2 » ou « axe fig. 3 », puis avance avec « Étape suivante » (ou les flèches du clavier après avoir cliqué dans le cadre). Fais chaque étape sur ta feuille avant de cliquer. Le troisième onglet montre l'autre départage des ex æquo.

<iframe class="embed" src="/ai09/metaheuristique/ateliers/gillett-miller-fletcher.html?embed=1&amp;tab=0" title="Atelier Gillett-Miller + Fletcher sur la grille Q = 8" loading="lazy"></iframe>

[Ouvrir l'atelier en plein écran](/ai09/metaheuristique/ateliers/gillett-miller-fletcher.html)

Les corrections écrites ci-dessous reprennent les mêmes étapes, à recopier sur ta copie.

## Question 1a : axe de la figure 2

<details class="corr"><summary>Voir les clusters</summary>

Rotation **horaire** à partir de l'axe D → 5 (vers l'ouest). Angles vus depuis D :

| Client | 5 | 3 | 1 | 2 | 4 | 6 | 10 | 13 | 9 | 12 | 8 | 11 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Angle | 180° | 135° | 104° | 63,4° | 26,6° | −14° | −56,3° | −76° | −90° | −104° | −108,4° | −126,9° | −135° |
| Charge cumulée | 1 | 2 | 4 | 5 | 7 | **8** | 1 | 2 | 3 | 4 | 5 | 6 | **7** |

- **C1 = {5, 3, 1, 2, 4, 6}**, charge **8** : le client suivant (10) ferait 9 > Q.
- **C2 = {10, 13, 9, 12, 8, 11, 7}**, charge **7**.

</details>

<details class="corr"><summary>Voir Fletcher sur C1 + D</summary>

| Arête | Longueur | Décision |
| --- | --- | --- |
| 1-3 | √5 = 2,24 | ✓ |
| 2-4 | √8 = 2,83 | ✓ |
| D-5 | 3 = 3,00 | ✓ |
| 1-2 | 3 = 3,00 | ✓ |
| 3-5 | 3 = 3,00 | ✓ |
| 4-6 | 3 = 3,00 | ✓ |
| D-1 | √17 = 4,12 | ✗ degré 3 |
| D-6 | √17 = 4,12 | ✓ ferme le cycle |

Tournée **D-5-3-1-2-4-6-D** = 12 + √5 + 2√2 + √17 = **21,19**

</details>

<details class="corr"><summary>Voir Fletcher sur C2 + D</summary>

| Arête | Longueur | Décision |
| --- | --- | --- |
| 8-9 | 1 = 1,00 | ✓ |
| 8-12 | 1 = 1,00 | ✓ |
| 7-8 | √2 = 1,41 | ✗ degré 3 |
| 9-12 | √2 = 1,41 | ✗ sous-cycle |
| 9-13 | √2 = 1,41 | ✓ |
| 10-13 | √2 = 1,41 | ✓ |
| 9-10 | 2 = 2,00 | ✗ degré 3 |
| 11-12 | 2 = 2,00 | ✓ |
| 12-13 | 2 = 2,00 | ✗ degré 3 |
| 7-9 | √5 = 2,24 | ✗ degré 3 |
| 7-11 | √5 = 2,24 | ✓ |
| 7-12 | √5 = 2,24 | ✗ degré 3 |
| 8-11 | √5 = 2,24 | ✗ degré 3 |
| 8-13 | √5 = 2,24 | ✗ degré 3 |
| D-7 | √8 = 2,83 | ✓ |
| D-9 | 3 = 3,00 | ✗ degré 3 |
| 8-10 | 3 = 3,00 | ✗ degré 3 |
| D-8 | √10 = 3,16 | ✗ degré 3 |
| 9-11 | √10 = 3,16 | ✗ degré 3 |
| 10-12 | √10 = 3,16 | ✗ degré 3 |
| D-10 | √13 = 3,61 | ✓ ferme le cycle |

Tournée **D-7-11-12-8-9-13-10-D** = 4 + 4√2 + √5 + √13 = **15,50**

</details>

<details class="corr"><summary>Voir le résultat</summary>

<svg viewBox="0 0 328 328" role="img" aria-label="Tournées obtenues avec l'axe de la figure 2" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><polygon points="164,164 74,164 74,74 134,44 224,44 284,104 284,194" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/><polygon points="164,164 104,224 74,284 134,284 134,254 164,254 194,284 224,254" fill="none" stroke="var(--corrige)" stroke-width="2.5" stroke-linejoin="round"/><line x1="164" y1="164" x2="14.0" y2="164.0" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><line x1="14.0" y1="164.0" x2="14.0" y2="128.0" stroke="currentColor" stroke-width="2" marker-end="url(#fl5)"/><defs><marker id="fl5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg>

**Distance totale (fig. 2) = 21,19 + 15,50 = 36,69** (soit 16 + 6√2 + 2√5 + √13 + √17).

</details>

## Question 1b : axe de la figure 3

<details class="corr"><summary>Voir les clusters</summary>

Rotation **horaire** à partir de l'axe D → 1 (vers le nord). Le client 1 est sur l'axe, il fait donc partie du premier cluster.

| Client | 1 | 2 | 4 | 6 | 10 | 13 | 9 | 12 | 8 | 11 | 7 | 5 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Charge cumulée | 2 | 3 | 5 | 6 | 7 | **8** | 1 | 2 | 3 | 4 | 5 | 6 | **7** |

- **C1 = {1, 2, 4, 6, 10, 13}**, charge **8**.
- **C2 = {9, 12, 8, 11, 7, 5, 3}**, charge **7**.

</details>

<details class="corr"><summary>Voir Fletcher sur C1 + D</summary>

| Arête | Longueur | Décision |
| --- | --- | --- |
| 10-13 | √2 = 1,41 | ✓ |
| 2-4 | √8 = 2,83 | ✓ |
| 6-10 | √8 = 2,83 | ✓ |
| 1-2 | 3 = 3,00 | ✓ |
| 4-6 | 3 = 3,00 | ✓ |
| D-10 | √13 = 3,61 | ✗ degré 3 |
| D-1 | √17 = 4,12 | ✓ |
| D-6 | √17 = 4,12 | ✗ degré 3 |
| D-13 | √17 = 4,12 | ✓ ferme le cycle |

Tournée **D-1-2-4-6-10-13-D** = 6 + 5√2 + 2√17 = **21,32**

</details>

<details class="corr"><summary>Voir Fletcher sur C2 + D</summary>

| Arête | Longueur | Décision |
| --- | --- | --- |
| 8-9 | 1 = 1,00 | ✓ |
| 8-12 | 1 = 1,00 | ✓ |
| 7-8 | √2 = 1,41 | ✗ degré 3 |
| 9-12 | √2 = 1,41 | ✗ sous-cycle |
| 11-12 | 2 = 2,00 | ✓ |
| 5-7 | √5 = 2,24 | ✓ |
| 7-9 | √5 = 2,24 | ✓ |
| 7-11 | √5 = 2,24 | ✗ degré 3 |
| 7-12 | √5 = 2,24 | ✗ degré 3 |
| 8-11 | √5 = 2,24 | ✗ degré 3 |
| D-7 | √8 = 2,83 | ✗ degré 3 |
| D-5 | 3 = 3,00 | ✓ |
| D-9 | 3 = 3,00 | ✗ degré 3 |
| 3-5 | 3 = 3,00 | ✗ degré 3 |
| D-8 | √10 = 3,16 | ✗ degré 3 |
| 9-11 | √10 = 3,16 | ✗ degré 3 |
| 5-8 | √13 = 3,61 | ✗ degré 3 |
| 5-11 | 4 = 4,00 | ✗ degré 3 |
| D-12 | √17 = 4,12 | ✗ degré 3 |
| D-3 | √18 = 4,24 | ✓ |
| 5-9 | √18 = 4,24 | ✗ degré 3 |
| 5-12 | √20 = 4,47 | ✗ degré 3 |
| D-11 | 5 = 5,00 | ✗ degré 3 |
| 3-7 | √26 = 5,10 | ✗ degré 3 |
| 3-8 | √40 = 6,32 | ✗ degré 3 |
| 3-9 | √45 = 6,71 | ✗ degré 3 |
| 3-11 | 7 = 7,00 | ✓ ferme le cycle |

Tournée **D-5-7-9-8-12-11-3-D** = 14 + 2√5 + 3√2 = **22,71**. L'arête 3-11, de longueur 7, est imposée à la fin : c'est la seule qui ferme le cycle.

</details>

<details class="corr"><summary>Voir le résultat</summary>

<svg viewBox="0 0 328 328" role="img" aria-label="Tournées obtenues avec l'axe de la figure 3" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><polygon points="164,164 134,44 224,44 284,104 284,194 224,254 194,284" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/><polygon points="164,164 74,164 104,224 164,254 134,254 134,284 74,284 74,74" fill="none" stroke="var(--corrige)" stroke-width="2.5" stroke-linejoin="round"/><line x1="164" y1="164" x2="126.5" y2="14.0" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><line x1="126.5" y1="14.0" x2="161.4" y2="5.3" stroke="currentColor" stroke-width="2" marker-end="url(#fl1)"/><defs><marker id="fl1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg>

**Distance totale (fig. 3) = 21,32 + 22,71 = 44,03** (soit 20 + 8√2 + 2√5 + 2√17).

**Piège des ex æquo** : dans C2, plusieurs arêtes ont la même longueur (√5 et 3). Si on prend 7-11 avant 7-9, puis D-9 et 3-5, Fletcher donne **D-9-8-12-11-7-5-3-D = 10 + 2√5 + 3√2 = 18,71**, l'optimum du cluster, et un total de **40,03**. La conclusion de la question 2 ne change pas.

<svg viewBox="0 0 328 328" role="img" aria-label="Variante avec un autre départage des ex æquo" style="max-width:330px;width:100%;display:block;margin:1em auto;font-family:inherit"><g stroke="currentColor" stroke-opacity=".18" stroke-width="1"><line x1="14" y1="314" x2="14" y2="14"/><line x1="14" y1="314" x2="314" y2="314"/><line x1="44" y1="314" x2="44" y2="14"/><line x1="14" y1="284" x2="314" y2="284"/><line x1="74" y1="314" x2="74" y2="14"/><line x1="14" y1="254" x2="314" y2="254"/><line x1="104" y1="314" x2="104" y2="14"/><line x1="14" y1="224" x2="314" y2="224"/><line x1="134" y1="314" x2="134" y2="14"/><line x1="14" y1="194" x2="314" y2="194"/><line x1="164" y1="314" x2="164" y2="14"/><line x1="14" y1="164" x2="314" y2="164"/><line x1="194" y1="314" x2="194" y2="14"/><line x1="14" y1="134" x2="314" y2="134"/><line x1="224" y1="314" x2="224" y2="14"/><line x1="14" y1="104" x2="314" y2="104"/><line x1="254" y1="314" x2="254" y2="14"/><line x1="14" y1="74" x2="314" y2="74"/><line x1="284" y1="314" x2="284" y2="14"/><line x1="14" y1="44" x2="314" y2="44"/><line x1="314" y1="314" x2="314" y2="14"/><line x1="14" y1="14" x2="314" y2="14"/></g><polygon points="164,164 134,44 224,44 284,104 284,194 224,254 194,284" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/><polygon points="164,164 164,254 134,254 134,284 74,284 104,224 74,164 74,74" fill="none" stroke="var(--corrige)" stroke-width="2.5" stroke-linejoin="round"/><line x1="164" y1="164" x2="126.5" y2="14.0" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><line x1="126.5" y1="14.0" x2="161.4" y2="5.3" stroke="currentColor" stroke-width="2" marker-end="url(#fl1)"/><defs><marker id="fl1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="157" y="157" width="14" height="14" fill="currentColor"/><text x="174" y="156" font-size="13" font-weight="600" fill="currentColor">D</text><circle cx="134" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="142" y="36" font-size="12" fill="currentColor" text-anchor="start">1(2)</text><circle cx="224" cy="44" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="232" y="36" font-size="12" fill="currentColor" text-anchor="start">2(1)</text><circle cx="74" cy="74" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="66" font-size="12" fill="currentColor" text-anchor="start">3(1)</text><circle cx="284" cy="104" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="96" font-size="12" fill="currentColor" text-anchor="start">4(2)</text><circle cx="74" cy="164" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="156" font-size="12" fill="currentColor" text-anchor="start">5(1)</text><circle cx="284" cy="194" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="292" y="186" font-size="12" fill="currentColor" text-anchor="start">6(1)</text><circle cx="104" cy="224" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="112" y="216" font-size="12" fill="currentColor" text-anchor="start">7(1)</text><circle cx="134" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="246" font-size="12" fill="currentColor" text-anchor="start">8(1)</text><circle cx="164" cy="254" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="172" y="246" font-size="12" fill="currentColor" text-anchor="start">9(1)</text><circle cx="224" cy="254" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="232" y="246" font-size="12" fill="currentColor" text-anchor="start">10(1)</text><circle cx="74" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="82" y="302" font-size="12" fill="currentColor" text-anchor="start">11(1)</text><circle cx="134" cy="284" r="6" fill="var(--paper)" stroke="var(--corrige)" stroke-width="2.5"/><text x="142" y="302" font-size="12" fill="currentColor" text-anchor="start">12(1)</text><circle cx="194" cy="284" r="6" fill="var(--paper)" stroke="var(--accent)" stroke-width="2.5"/><text x="202" y="302" font-size="12" fill="currentColor" text-anchor="start">13(1)</text></svg>

</details>

## Question 2 : constat

<details class="corr"><summary>Voir la correction</summary>

Le résultat **dépend fortement de la position initiale de l'axe** : 36,69 avec la figure 2 contre 44,03 avec la figure 3, soit environ **+20 %**. Le découpage de la figure 3 sépare des clients proches (13 de 9 et 12, 3 de 1) et force des arêtes longues comme 3-11 (longueur 7).

Fletcher étant glouton, il peut aussi se dégrader tout seul : il est sensible aux ex æquo et finit souvent par une longue arête de fermeture.

</details>

## Question 3 : deux améliorations

<details class="corr"><summary>Voir la correction</summary>

1. **Essayer tous les axes de départ** : une position d'axe par client, dans les 2 sens de rotation. On applique Gillett-Miller + Fletcher à chaque fois et on garde la meilleure solution. Ça coûte peu et supprime la dépendance au choix de l'axe.
2. **Améliorer après Fletcher** : un 2-opt ou un 3-opt dans chaque tournée (ici, on retrouverait 18,71), puis des **échanges ou déplacements de clients entre clusters** (relocate, swap) en respectant Q = 8. Par exemple, passer 13 dans le cluster de 9 et 12.

Autres réponses acceptables : départager les ex æquo de plusieurs façons et garder la meilleure, ou construire les clusters en tenant compte des distances et pas seulement de l'angle (par exemple un germe puis des insertions).

</details>
