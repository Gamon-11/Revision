# Ex 4 : tableau T2, BFR et délais de paiement

Fil rouge **Atelier Cyclo**. Le T2 explique, poste par poste, comment ΔFRNG s'est réparti entre le BFR et la trésorerie. En A22, il était fourni à compléter et à commenter (/2) ; les délais clients et fournisseurs servent pour la synthèse.

## Énoncé

Reprends les bilans de l'[exercice 1](/fiche.html?src=%2Fsh30%2Fanalyse%2Fexercices%2Fan01-bilan-fonctionnel-frng.md) et le compte de résultat de l'[exercice 2](/fiche.html?src=%2Fsh30%2Fanalyse%2Fexercices%2Fan02-sig-caf.md). TVA au taux normal (20 %). CA N-1 = 2 200 k€.

1. Explique la notion de solde, puis complète le T2 (besoin, dégagement, solde par bloc).
2. Vérifie que ΔBFR + ΔTN = ΔFRNG.
3. Calcule les délais clients et fournisseurs en N, le délai clients en N-1, et le BFR en jours de CA pour les deux années.
4. Commente : que met en évidence le T2 ?

## 1 · Le T2

<details class="corr"><summary>Voir la correction</summary>

**Solde** : le montant qui clôt un compte, c'est-à-dire qui équilibre ses deux colonnes. Ici, on regarde pour chaque poste de l'actif circulant et des dettes circulantes s'il a créé un **besoin** (actif qui augmente, dette qui baisse) ou un **dégagement** (l'inverse). Convention du cours : un besoin s'écrit en négatif.

| Poste | N-1 | N | Besoin | Dégagement | Solde |
| --- | --- | --- | --- | --- | --- |
| Stock de MP | 150 | 200 | 50 | | |
| Stock de produits finis | 250 | 280 | 30 | | |
| **Solde stocks** | | | | | **(80)** |
| Clients | 300 | 390 | 90 | | |
| Autres créances | 60 | 50 | | 10 | |
| Charges constatées d'avance | 10 | 10 | | | |
| **Solde créances** | | | | | **(80)** |
| Dettes fournisseurs | 250 | 280 | | 30 | |
| Dettes fiscales et sociales | 120 | 140 | | 20 | |
| **Solde dettes circulantes** | | | | | **50** |
| **ΔBFR d'exploitation** | | | | | **(110)** |
| Autres dettes (hors exploitation) | 30 | 20 | 10 | | |
| **ΔBFR hors exploitation** | | | | | **(10)** |
| **ΔBFR** | | | | | **(120)** |
| Disponibilités | 270 | 310 | 40 | | |
| **ΔTN** | | | | | **(40)** |
| **ΔBFR + ΔTN** | | | | | **(160)** |

(Comme dans le corrigé LBO, les « autres dettes » vont en hors exploitation.)

</details>

## 2 · Contrôle

<details class="corr"><summary>Voir la correction</summary>

Le T2 se lit avec les signes du cours : −120 de besoin en fonds de roulement, −40 de trésorerie mise de côté, soit **−160** au total. C'est l'emploi des **+160** de ΔFRNG trouvés au T1 ✔.

Autrement dit : ΔFRNG (+160) = ΔBFR (+120) + ΔTN (+40).

</details>

## 3 · Délais et BFR en jours

<details class="corr"><summary>Voir la correction</summary>

Les créances et dettes du bilan sont **TTC**, le compte de résultat est **HT** : on multiplie le CA et les achats par 1,2.

| Ratio | Calcul | Résultat |
| --- | --- | --- |
| Délai clients N | 390 / (2 400 × 1,2) × 360 | **49 jours** |
| Délai clients N-1 | 300 / (2 200 × 1,2) × 360 | **41 jours** |
| Délai fournisseurs N | 280 / ((900 + 425) × 1,2) × 360 | **63 jours** |
| BFR en jours de CA N | 490 / 2 400 × 360 | **73,5 jours** |
| BFR en jours de CA N-1 | 370 / 2 200 × 360 | **60,5 jours** |

Le BFR représente environ **72 jours de CA** : c'est l'hypothèse qu'on reprendra pour le projet (partie 2 : ΔBFR = 72 jours de la hausse du CA).

</details>

## 4 · Commentaire

<details class="corr"><summary>Voir la correction</summary>

« Le BFR augmente de 120 k€ (+32 %), trois fois plus vite que le CA (+9 %). Deux causes : les stocks (+80, dont 50 de matières premières, achetées d'avance) et surtout les **clients**, qui paient en 49 jours contre 41 l'an dernier. Les fournisseurs, payés à 63 jours, en financent une partie (+50). Le FRNG (+160) couvre cette hausse et il reste 40 pour la trésorerie, mais la dérive du délai clients est un point de vigilance : chaque jour de délai supplémentaire immobilise environ 8 k€ (2 880 / 360). »

</details>
