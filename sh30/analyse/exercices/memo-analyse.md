# Mémo : analyser l'entreprise en année N

Toute la partie 1 du final sur une page (≈ 30 points sur 40 en A22). À recopier sur ta fiche A4. Les exercices de la section appliquent chaque ligne, sur l'entreprise fil rouge *Atelier Cyclo* puis sur l'annale LBO.

## Le jour J : dans quel ordre

1. **5 min** : surligne dans les annexes le résultat, les dotations, les reprises, la VCEAC, le PCEA, la quote-part de subvention, l'emprunt souscrit et remboursé, les acquisitions (tableau A5), les dividendes.
2. Calcule dans l'ordre **FRNG → ΔFRNG → CAF → T1 → T2 → synthèse**. Chaque calcul sert au suivant, et ΔFRNG contrôle le T1.
3. Écris **d'où vient chaque chiffre** (« annexe A5, colonne augmentation »). C'est noté.
4. Après chaque chiffre : une phrase « donc… » qui nomme **l'acteur** (actionnaires, banques, État, associés, l'entreprise elle-même).
5. Garde **25 min** pour les synthèses rédigées (souvent /4 ou /5).

## Classes du PCG et acteurs

| Classe | Contenu | Acteur |
| --- | --- | --- |
| 1 | Capital, réserves, résultat, subvention d'investissement, provisions, emprunts, dettes envers les associés | Actionnaires, l'entreprise, État ou Région, banques, associés |
| 2 | Immobilisations incorporelles, corporelles, financières | Les équipements (via les amortissements) |
| 3 | Stocks de MP, en-cours, produits finis, marchandises | Production, fournisseurs |
| 4 | Clients, fournisseurs, dettes fiscales et sociales | Clients, fournisseurs, État, URSSAF, salariés |
| 5 | VMP, disponibilités, découverts | Banques |
| 6 / 7 | Charges / produits | Compte de résultat |

Comptes utiles : 13 subvention d'investissement · 16 emprunts · 455 associés · 675 VCEAC · 68 dotations · 691 participation · 695 IS · 74 subvention d'exploitation · 775 PCEA · 777 quote-part de subvention virée · 78 reprises.

## Relations à connaître par cœur

| Relation | Remarque |
| --- | --- |
| Net = Brut − A&P cumulés | Total passif = total actif **net** |
| A&P N = A&P N-1 + dotations − reprises (ou sorties) | Tableau A6 |
| Immo brutes fin = début + acquisitions − cessions | Tableau A5, en valeur d'origine |
| Réserves N = Réserves N-1 + Résultat N-1 − dividendes | |
| **Dividendes versés en N = Résultat N-1 − hausse des réserves** | LBO : 1 195 415 − 395 414 = 800 000 |
| Emprunt N = Emprunt N-1 + nouvel emprunt − remboursement | |
| Variation de stock MP = SI − SF | Négative = on a stocké |
| Production stockée = SF − SI | |

## Bilan fonctionnel (en BRUT)

| Actif | Passif |
| --- | --- |
| **Emplois stables (ES)** = immobilisations brutes | **Ressources stables (RS)** = capitaux propres + autres fonds propres + provisions + **A&P** + emprunts + dettes associés |
| **Actif circulant (AC)** = stocks, créances, charges constatées d'avance (VMP selon le corrigé) | **Dettes circulantes (DC)** = fournisseurs, fiscales et sociales, avances reçues, autres dettes |
| **Trésorerie d'actif (TA)** = disponibilités | **Trésorerie de passif (TP)** = découverts, concours bancaires courants |

⚠ Les A&P quittent l'actif et passent dans les ressources stables. « Brut ou net ? » → **brut**.

## FRNG, BFR, TN

```latex
\text{FRNG} = \text{RS} - \text{ES} \qquad \text{BFR} = \text{AC} - \text{DC} \qquad \text{TN} = \text{TA} - \text{TP}
```

```latex
\text{FRNG} = \text{BFR} + \text{TN} \iff \Delta\text{FRNG} = \Delta\text{BFR} + \Delta\text{TN}
```

- **FRNG** : le surplus de ressources stables une fois les immobilisations financées. Ce matelas finance le BFR.
- **BFR** : le besoin né des décalages de paiement (stocks, délais clients) diminué de ce que financent les fournisseurs et l'État.
- **TN** : ce qui reste. FRNG > BFR ⇒ TN > 0.

Phrases types : ΔFRNG > ΔBFR → « les nouvelles ressources stables couvrent la hausse du BFR et renforcent la trésorerie ». ΔFRNG < ΔBFR → « le BFR croît plus vite, la trésorerie se dégrade ».

## CAF

| Méthode ascendante (la plus demandée) | Méthode descendante |
| --- | --- |
| Résultat net | EBE |
| + dotations (681, 686, 687) | + autres produits (75) − autres charges (65) |
| − reprises (781, 786, 787) | + produits financiers − charges financières (hors dotations) |
| + VCEAC (675) | + produits exceptionnels de gestion − charges exceptionnelles de gestion |
| − PCEA (775) | − participation (691) |
| − quote-part de subvention virée (777) | − IS (695) |

- La CAF est la richesse que l'activité de l'année génère vraiment : on retire ce qui est **calculé** (aucun argent ne bouge).
- Elle intéresse les **banquiers** (pourra-t-elle rembourser ?) et les **actionnaires**.
- On ajoute la VCEAC et on retire le PCEA : une cession n'est pas de l'autofinancement, son prix va dans la ligne « cessions » du T1.
- **Autofinancement = CAF − dividendes.**

## Tableau de financement T1 (haut de bilan)

| Emplois (ΔES) | Où | Ressources (ΔRS) | Où |
| --- | --- | --- | --- |
| Dividendes versés | Résultat N-1 − Δréserves | CAF | Calcul |
| Acquisitions d'immobilisations | A5, augmentation (moins les virements d'immo en cours) | Cessions (= PCEA) | 775, notes |
| Augmentation des prêts accordés | A5 | Remboursement des prêts accordés | A5, diminution |
| Réduction de capitaux propres | | Augmentation de capital + subvention reçue | Δcapital, subvention reçue |
| Remboursement d'emprunts | Note du bilan, A8 | Nouveaux emprunts | Note du bilan |
| Remboursement des dettes associés | | Augmentation des dettes associés | |

**ΔFRNG = total ressources − total emplois**, à contrôler avec FRNG N − FRNG N-1.

## Tableau T2 (bas de bilan)

Pour chaque poste, de N-1 à N : **besoin** (actif circulant qui augmente, dette qui baisse) ou **dégagement** (l'inverse). Soldes par bloc : stocks, créances, dettes → ΔBFR d'exploitation ; hors exploitation → ΔBFR ; puis ΔTN. Convention du cours : un besoin s'écrit en négatif.

## Synthèse « en position de force pour investir ? »

- **Activité** : CA, VA, EBE, résultat, effectifs (chiffres et %).
- **Forces** : CAF solide, FRNG qui augmente, trésorerie positive, confiance des actionnaires (dividendes, apports), des banques (nouvel emprunt, taux ≈ intérêts / (emprunt N-1 + nouvel emprunt)), de l'État (subventions, CICE, CIR), réinvestissement régulier.
- **Vigilances** : immobilisations très amorties (A&P / brut > 60 %), BFR qui gonfle, trésorerie qui baisse, dette élevée face à la CAF, dépendance à un client, export faible.
- **Verdict** : oui ou non + deux raisons + une ou deux recommandations.
