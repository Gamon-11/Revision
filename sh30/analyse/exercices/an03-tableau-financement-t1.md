# Ex 3 : tableau de financement T1 (haut de bilan)

Fil rouge **Atelier Cyclo**, année N. Le T1 vaut 6 points sur 40 en A22 : c'est la question la plus lourde de la partie 1. Il faut chercher chaque montant dans les annexes, le dire, puis contrôler avec ΔFRNG.

## Énoncé

Reprends les bilans de l'[exercice 1](/fiche.html?src=%2Fsh30%2Fanalyse%2Fexercices%2Fan01-bilan-fonctionnel-frng.md) (FRNG N-1 = 640, FRNG N = 800) et la CAF de l'[exercice 2](/fiche.html?src=%2Fsh30%2Fanalyse%2Fexercices%2Fan02-sig-caf.md) (405). Montants en k€.

**Tableau des immobilisations (A5)**

| Poste | Début | Augmentation | Diminution | Fin |
| --- | --- | --- | --- | --- |
| Immobilisations incorporelles | 200 | 30 | 0 | 230 |
| Installations techniques et matériel | 1 750 | 450 (1) | 150 (2) | 2 050 |
| Immobilisations en cours | 50 | 0 | 50 (1) | 0 |
| **Total corporelles** | **1 800** | **450** | **200** | **2 050** |
| Prêts | 50 | 0 | 10 | 40 |

(1) Dont 50 k€ d'immobilisation en cours terminée et virée au compte « installations ».
(2) Machine cédée en cours d'année : brut 150, amortissements cumulés 120, prix de vente 45.

**Tableau des amortissements (A6)**

| Poste | Début | Dotations | Diminution | Fin |
| --- | --- | --- | --- | --- |
| Incorporelles | 120 | 30 | 0 | 150 |
| Corporelles | 900 | 220 | 120 | 1 000 |

**Autres informations**

- Emprunt souscrit en N : 200. Emprunt remboursé en N : 150.
- Augmentation de capital en numéraire : 100.
- Subvention d'investissement reçue de la Région : 50 (quote-part virée au résultat : 10).
- Le résultat N-1 (150) a été en partie mis en réserves (réserves : 300 → 380), le reste distribué.

1. Calcule les dividendes versés en N.
2. Calcule les acquisitions d'immobilisations corporelles. Attention au piège.
3. Établis le T1, en indiquant pour chaque ligne la source.
4. Contrôle ΔFRNG.
5. Commente le tableau avec quelques pourcentages.

## 1 · Dividendes

<details class="corr"><summary>Voir la correction</summary>

Dividendes = résultat N-1 − hausse des réserves = 150 − (380 − 300) = **70 k€**.

Ils sont versés **en N** (après l'assemblée qui approuve les comptes N-1), donc ce sont des emplois du T1 de N.

</details>

## 2 · Acquisitions corporelles

<details class="corr"><summary>Voir la correction</summary>

La colonne « augmentation » du total corporel vaut 450, mais 50 sont un simple **virement** d'une immobilisation en cours (déjà payée les années précédentes) vers le compte « installations ». On ne l'a pas achetée deux fois.

Acquisitions corporelles = 450 − 50 = **400 k€**.

Contrôle sur les immobilisations brutes : 1 800 + 400 − 150 (cession) = 2 050 ✔ (le virement de 50 sort des immos en cours et entre dans les installations, sans effet sur le total).

</details>

## 3 · Le T1

<details class="corr"><summary>Voir la correction</summary>

| Emplois (ΔES) | k€ | Source | Ressources (ΔRS) | k€ | Source |
| --- | --- | --- | --- | --- | --- |
| Dividendes | 70 | 150 − (380 − 300) | CAF | 405 | Ex 2 |
| Acquisitions incorporelles | 30 | A5 augm. | Cessions | 45 | Note (2), PCEA |
| Acquisitions corporelles | 400 | A5 augm. − virement | Remboursement de prêts | 10 | A5 dimin. prêts |
| Acquisitions financières | 0 | A5 | Augmentation de capital + subvention | 100 + 50 = 150 | Notes |
| Remboursement d'emprunts | 150 | Note | Nouveaux emprunts | 200 | Note |
| **Total emplois** | **650** | | **Total ressources** | **810** | |
| **ΔFRNG** | **160** | | | | |
| **Total général** | **810** | | **Total général** | **810** | |

Points de vigilance :

- La subvention s'inscrit pour le montant **reçu** (50), pas pour le solde du bilan (40). La quote-part virée (10) est déjà retirée de la CAF.
- La cession s'inscrit pour le **prix** (45), pas pour la VNC (30).
- Le nouvel emprunt et le remboursement s'inscrivent séparément, jamais en net (+50).

</details>

## 4 · Contrôle

<details class="corr"><summary>Voir la correction</summary>

ΔFRNG du T1 = 810 − 650 = **160** = FRNG N − FRNG N-1 = 800 − 640 ✔.

Si le contrôle ne tombe pas juste, cherche dans cet ordre : un virement d'immobilisation en cours, une cession prise à la VNC, une subvention prise nette, des dividendes oubliés, un emprunt pris en net.

</details>

## 5 · Commentaire

<details class="corr"><summary>Voir la correction</summary>

**Ressources (810)**

| Acteur | Montant | % |
| --- | --- | --- |
| L'entreprise elle-même (CAF) | 405 | 50 % |
| Banques (nouvel emprunt) | 200 | 25 % |
| Actionnaires (capital) | 100 | 12 % |
| Région (subvention) | 50 | 6 % |
| Cessions + prêt remboursé | 55 | 7 % |

**Emplois (650)** : investissements 430 (66 %), remboursements 150 (23 %), dividendes 70 (11 %).

Commentaire type : « Atelier Cyclo finance la moitié de ses besoins par sa propre activité : son autofinancement (CAF − dividendes = 335) couvre 78 % de ses investissements (430). Elle obtient en plus la confiance de trois partenaires : les banques (200), les actionnaires qui remettent 100 au capital tout en étant rémunérés (70 de dividendes) et la Région (50). Les ressources dépassent les emplois de 160 : le FRNG se renforce. »

</details>
