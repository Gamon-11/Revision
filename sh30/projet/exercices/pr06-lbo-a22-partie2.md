# Ex 6 : annale A22, partie 2 (projet d'investissement de LBO)

Le final du 13 janvier 2023, partie 2 sur 10 points : l'ingénierie financière du projet pour N+1 à N+4. Corrigé officiel complété : tout ce qui manque au corrigé (seuil de rentabilité, contrôles, pourcentages) est signalé.

## Énoncé (k€)

Pour passer d'une croissance de 3 à 7 % par an à 13-14 %, LBO lance une activité complémentaire.

- Acquisitions en N+1 : **5 000**, amortissables en linéaire sur 10 ans.
- Financements en N+1 : apports en fonds propres 1 000, subvention d'investissement 400, nouvel emprunt 3 000 (amortissements constants de 300 par an, taux 3 %), apport des associés 800.
- Variation de BFR : **36 jours** de CA (exercice de 360 jours). IS : 25 %.

| | N+1 | N+2 | N+3 | N+4 |
| --- | --- | --- | --- | --- |
| CA supplémentaire | 2 000 | 3 000 | 4 500 | 7 000 |
| Charges décaissables variables | 400 | 500 | 700 | 1 000 |
| Charges décaissables fixes | 200 | 200 | 200 | 200 |

1. Présente la logique globale d'un plan de financement. (/2)
2. Donne un exemple de charge d'exploitation décaissable fixe, cite les trois autres catégories de charges fixes et leurs montants en N+1. (/2)
3. Que sont les SIG ? En quoi aident-ils à scénariser la nouvelle activité ? (/2)
4. Avec des résultats nets estimés à 600, 1 300, 2 300 et 3 000, complète le plan de financement et commente-le. Seriez-vous favorable à ce financement ? (/4)

## Q1 · Logique du plan de financement

<details class="corr"><summary>Voir la correction</summary>

Le plan de financement suit la logique du tableau de financement (T1), mais projetée sur plusieurs années : l'entreprise estime, année par année, les emplois du projet (acquisitions, remboursements, dividendes, hausse du BFR) et les ressources qu'elle doit trouver pour les couvrir (CAF, apports, subvention, emprunt). Il doit montrer aux partenaires (banque, actionnaires, Région) que la trésorerie reste positive chaque année.

</details>

## Q2 · Les charges fixes

<details class="corr"><summary>Voir la correction</summary>

Exemple de charge décaissable fixe : les **charges de personnel**, liées à la décision structurelle d'embaucher. Les trois autres catégories, avec leur montant en N+1 :

| Catégorie | Calcul | N+1 |
| --- | --- | --- |
| Dotations aux amortissements | 5 000 / 10 | **500** |
| Intérêts | 3 000 × 3 % | **90** |
| Impôt sur les sociétés | 25 % × RCAI (810) | **203** |

</details>

## Q3 · SIG et compte de résultat différentiel

<details class="corr"><summary>Voir la correction</summary>

Les SIG (marge commerciale, production de l'exercice, valeur ajoutée, EBE, résultat d'exploitation, RCAI, résultat exceptionnel) montrent comment se forme le résultat et permettent de fixer des objectifs étape par étape. Ici, sans le détail achat-revente et production, on ne calcule ni la marge commerciale ni la production, mais on peut scénariser les autres :

| N+1 | k€ |
| --- | --- |
| CA supplémentaire | 2 000 |
| − Charges variables (achats et services) | − 400 |
| = **VA** | **1 600** |
| − Charges fixes décaissables (personnel) | − 200 |
| = **EBE** | **1 400** |
| − Dotations | − 500 |
| = Résultat d'exploitation | 900 |
| − Intérêts | − 90 |
| = RCAI | 810 |
| − IS 25 % | − 203 |
| = **Résultat net** | **608** ≈ 600 ✔ |

**Ajout utile** (absent du corrigé) : seuil de rentabilité N+1 = (200 + 500 + 90) / 80 % = **987,5**, soit la moitié du CA prévu : le projet est peu risqué dès la première année.

Contrôle des autres années (même méthode) : N+2 ≈ 1 289, N+3 ≈ 2 271, N+4 ≈ 3 928. L'énoncé retient 3 000 pour N+4 : une estimation prudente.

</details>

## Q4 · Plan de financement

<details class="corr"><summary>Voir la correction</summary>

**Calculs préalables**

- CAF = résultat + dotations : 600 + 500 = 1 100 ; 1 800 ; 2 800 ; 3 800.
- ΔBFR = ΔCA × 36 / 360 = 10 % de la hausse du CA : 2 000 → **200** ; + 1 000 → **100** ; + 1 500 → **150** ; + 2 500 → **250**. Chaque ΔBFR est placé dans la colonne de l'année précédente (le BFR de N+1 se finance en t0).
- Dividendes = résultat de l'année précédente (choix du corrigé) : 600 en N+2, 1 300 en N+3, 2 300 en N+4.

| Emplois | t0 | N+1 | N+2 | N+3 | N+4 |
| --- | --- | --- | --- | --- | --- |
| Acquisitions | 5 000 | | | | |
| Dividendes | | | 600 | 1 300 | 2 300 |
| Remboursement d'emprunt | | 300 | 300 | 300 | 300 |
| ΔBFR | 200 | 100 | 150 | 250 | – |
| **Total emplois** | **5 200** | **400** | **1 050** | **1 850** | **2 600** |

| Ressources | t0 | N+1 | N+2 | N+3 | N+4 |
| --- | --- | --- | --- | --- | --- |
| CAF | | 1 100 | 1 800 | 2 800 | 3 800 |
| Capital + subvention | 1 400 | | | | |
| Emprunt | 3 000 | | | | |
| Apport des associés | 800 | | | | |
| **Total ressources** | **5 200** | **1 100** | **1 800** | **2 800** | **3 800** |

| | t0 | N+1 | N+2 | N+3 | N+4 |
| --- | --- | --- | --- | --- | --- |
| **ΔTN annuelle** | **0** | **700** | **750** | **950** | **1 200** |
| **ΔTN cumulée** | **0** | **700** | **1 450** | **2 400** | **3 600** |

**Commentaire**

- **Diversité** : l'enveloppe de 5 200 vient de la banque (3 000, **58 %**), des actionnaires et de la Région (1 400, **27 %** ; LBO sait déjà obtenir des subventions, cf. partie 1) et des associés (800, **15 %**). L'apport des associés couvre exactement le ΔBFR et une partie de l'investissement.
- **Engagements** : 300 de remboursement et des intérêts chaque année, des dividendes importants promis aux actionnaires, et une dette envers les associés qu'ils pourraient redemander vite si le scénario se réalise.
- **Avis** : favorable. La trésorerie cumulée reste positive dès t0 et atteint 3 600 en N+4, le seuil de rentabilité est à la moitié du CA prévu. Par rapport au point de départ (CAF 2,7 M€, endettement 2,6 M€, FRNG 8,2 M€), LBO double presque son endettement mais sa CAF le couvre en moins de deux ans.
- **Recommandations** : verser moins de dividendes au début (100 % du résultat, c'est beaucoup), prévoir le remboursement des associés dans le plan, surveiller les hypothèses de CA (+35 %) et envisager le crédit-bail pour une partie du matériel.

</details>
