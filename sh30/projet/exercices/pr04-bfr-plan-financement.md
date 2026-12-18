# Ex 4 : ΔBFR en jours et plan de financement

Suite du **projet vélo cargo** (données et compte de résultat différentiel dans l'[exercice 1](/fiche.html?src=%2Fsh30%2Fprojet%2Fexercices%2Fpr01-cr-differentiel-seuil.md)). Le plan de financement est LE tableau à rendre en partie 2 : il dit si le projet est finançable.

## Énoncé

Rappel des données (k€) :

| | t0 | N+1 | N+2 | N+3 |
| --- | --- | --- | --- | --- |
| Investissements | 1 200 | | | |
| CA supplémentaire | | 900 | 1 300 | 1 600 |
| Résultat net (ex 1) | | 87 | 270 | 408 |
| Dotations | | 230 | 230 | 230 |

- Financement en t0 : capital 400, subvention 100, emprunt 500 (remboursé 100 par an à partir de N+1), compte courant d'associés 200 (remboursé fin N+3).
- Le BFR représente **72 jours de CA** (convention : 360 jours). Comme dans le corrigé A22, le ΔBFR d'une année est financé dès la fin de l'année précédente (le ΔBFR de N+1 est en colonne t0). Le CA de N+4 n'est pas connu.
- Dividendes : un tiers du résultat de l'année précédente.

1. Calcule la CAF de chaque année.
2. Calcule le ΔBFR de chaque année.
3. Établis le plan de financement de t0 à N+3.
4. Le plan tient-il ? Propose deux corrections chiffrées.
5. Rédige le commentaire : diversité des financements, engagements, avis.

## 1 · CAF

<details class="corr"><summary>Voir la correction</summary>

CAF = résultat net + dotations (la quote-part de subvention est négligée) :

| | N+1 | N+2 | N+3 |
| --- | --- | --- | --- |
| Résultat net | 87 | 270 | 408 |
| + Dotations | 230 | 230 | 230 |
| **CAF** | **317** | **500** | **638** |

</details>

## 2 · ΔBFR

<details class="corr"><summary>Voir la correction</summary>

72 jours = 72 / 360 = **20 % du CA**. On l'applique à la **variation** du CA :

| | N+1 | N+2 | N+3 |
| --- | --- | --- | --- |
| BFR = 20 % × CA | 180 | 260 | 320 |
| ΔCA | + 900 | + 400 | + 300 |
| **ΔBFR = ΔCA × 72 / 360** | **180** | **80** | **60** |
| Placé dans la colonne | t0 | N+1 | N+2 |

Erreur classique : calculer 20 % du CA total chaque année (180, 260, 320) et les additionner. On ne finance que l'**augmentation** du besoin.

</details>

## 3 · Plan de financement

<details class="corr"><summary>Voir la correction</summary>

| Emplois | t0 | N+1 | N+2 | N+3 |
| --- | --- | --- | --- | --- |
| Acquisitions | 1 200 | | | |
| Dividendes (1/3 du résultat N-1) | | | 29 | 90 |
| Remboursement d'emprunt | | 100 | 100 | 100 |
| Remboursement compte courant | | | | 200 |
| ΔBFR | 180 | 80 | 60 | 0 |
| **Total emplois** | **1 380** | **180** | **189** | **390** |

| Ressources | t0 | N+1 | N+2 | N+3 |
| --- | --- | --- | --- | --- |
| CAF | | 317 | 500 | 638 |
| Capital + subvention | 500 | | | |
| Emprunt | 500 | | | |
| Compte courant d'associés | 200 | | | |
| **Total ressources** | **1 200** | **317** | **500** | **638** |

| | t0 | N+1 | N+2 | N+3 |
| --- | --- | --- | --- | --- |
| **ΔTN annuelle** (R − E) | **− 180** | **+ 137** | **+ 311** | **+ 248** |
| **ΔTN cumulée** | **− 180** | **− 43** | **+ 268** | **+ 516** |

Pas de dividende en N+1 : il n'y a pas encore de résultat du projet à distribuer.

</details>

## 4 · Le plan tient-il ?

<details class="corr"><summary>Voir la correction</summary>

**Non** : la trésorerie cumulée est négative en t0 (− 180) et encore en N+1 (− 43). Les ressources de départ (1 200) couvrent les acquisitions mais pas le premier ΔBFR. L'entreprise devrait financer 180 par du découvert, coûteux et fragile.

Deux corrections possibles :

| Correction | Effet | ΔTN cumulée (t0 → N+3) |
| --- | --- | --- |
| + 200 d'apport en capital en t0 | Ressources t0 = 1 400 | + 20, + 157, + 468, + 716 |
| Machines en crédit-bail au lieu de l'achat (loyer à estimer) | Acquisitions t0 = 200 (terrain + logiciel), emprunt réduit ou inutile | Positive dès t0, mais CAF plus faible chaque année |

Autres pistes : emprunt plus élevé ou plus long (premier remboursement différé), réduire le délai clients pour baisser les 72 jours, pas de dividendes en N+2. Atelier Cyclo peut aussi utiliser une partie de sa trésorerie existante (310 k€ fin N, exercice 1 de l'analyse) : c'est l'argument qui sauve le plan, à condition de le dire.

</details>

## 5 · Commentaire

<details class="corr"><summary>Voir la correction</summary>

**Diversité des financements (1 200 en t0)** : banque 500 (42 %), actionnaires 400 (33 %), associés 200 (17 %), Région 100 (8 %). Puis l'entreprise elle-même prend le relais avec 1 455 de CAF en trois ans.

**Engagements** : rembourser 100 par an à la banque plus les intérêts, rendre 200 aux associés fin N+3, rémunérer les actionnaires (29 puis 90), payer les loyers du crédit-bail (24 par an).

**Risques** : le seuil de rentabilité de N+1 (707) est proche du CA prévu (900) ; si les ventes démarrent plus lentement, la CAF de N+1 baisse et le trou de trésorerie se creuse.

**Avis** : « Favorable sous réserve de couvrir le besoin de t0 : par 200 d'apport supplémentaire ou en mobilisant 180 de la trésorerie existante. Le projet est rentable dès N+1 et la trésorerie cumulée atteint 516 en N+3, ce qui permet de rembourser les associés sans difficulté. Comparé au point de départ (CA 2,4 M€, CAF 405 k€), le projet augmente le CA de 67 % en trois ans : c'est un changement d'échelle, à piloter de près la première année. »

</details>
