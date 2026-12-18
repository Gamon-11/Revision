# Mémo : le projet d'investissement

Toute la partie 2 du final sur une page (≈ 10 points sur 40 en A22). Ordre de calcul : **dotations → tableau d'emprunt → compte de résultat différentiel → seuil de rentabilité → CAF → ΔBFR → plan de financement → (VAN)**. Chaque étape nourrit la suivante.

## 1 · Dotations

```latex
\text{Dotation linéaire} = \frac{\text{valeur HT}}{\text{durée (années)}}
```

- LBO : 5 000 k€ sur 10 ans → 500 par an.
- Pas d'amortissement sur les terrains, les prêts, les titres.
- Achat en cours d'année : au prorata (acheté le 1er octobre → × 3/12 la première année).

## 2 · Tableau d'emprunt (amortissement constant)

| Colonne | Formule |
| --- | --- |
| Remboursement | Emprunt / n (constant) |
| Intérêt de l'année t | Capital restant dû en début d'année × taux |
| Annuité | Remboursement + intérêt |
| Capital fin | Capital début − remboursement |

LBO, 3 000 à 3 % sur 10 ans : intérêts 90, 81, 72, 63 ; annuités 390, 381, 372, 363.

⚠ **Intérêt → compte de résultat** (charge fixe). **Remboursement → plan de financement** (emploi). Ne jamais mélanger.

## 3 · Compte de résultat différentiel

« Différentiel » = seulement ce que le projet **ajoute**. On sépare les charges variables (CV = k × CA : achats, sous-traitance, commissions, énergie) des charges fixes (décisions de structure).

| Ligne | LBO N+1 |
| --- | --- |
| CA supplémentaire | 2 000 |
| − charges variables | − 400 |
| = **marge sur coût variable** (MSCV) | 1 600 |
| − ① charges fixes décaissables (personnel, loyers de crédit-bail, impôts et taxes) | − 200 |
| − ② dotations aux amortissements | − 500 |
| − ③ intérêts | − 90 |
| = RCAI | 810 |
| − ④ IS (25 % du RCAI s'il est positif) | − 203 |
| = **résultat net** | 608 |

```latex
T = \frac{\text{MSCV}}{\text{CA}} = 1 - k \qquad \text{MSCV} = \text{CF} + \text{Résultat}
```

## 4 · Seuil de rentabilité

```latex
\text{SR} = \frac{\text{CF}}{T} \qquad \text{Point mort (jours)} = \frac{\text{SR}}{\text{CA}} \times 360
```

- Cours (entreprise E) : CA 500, CV 300, CF 150 → T = 0,4, SR = 375, point mort = 270 jours (fin septembre).
- LBO N+1 : CF = 200 + 500 + 90 = 790, T = 80 % → SR = 987,5 < 2 000 ✔.
- En quantités : SR / prix unitaire HT. **Marge de sécurité** = CA − SR.
- Les CF du seuil sont celles **avant IS** (dotations et intérêts compris).

## 5 · CAF et ΔBFR prévisionnels

```latex
\text{CAF} = \text{Résultat net} + \text{dotations} \;(-\text{ QP de subvention virée})
\qquad
\Delta\text{BFR} = \Delta\text{CA} \times \frac{\text{jours}}{360}
```

⚠ ΔBFR porte sur la **variation** de CA d'une année sur l'autre, pas sur le CA total. LBO (36 jours) : 200, 100, 150, 250.

## 6 · Plan de financement

| Emplois | Ressources |
| --- | --- |
| Acquisitions (t0) | CAF (à partir de N+1) |
| Dividendes (résultat de l'année d'avant, jamais en N+1) | Cessions |
| Remboursements d'emprunt (à partir de N+1) | Augmentation de capital + subvention |
| Remboursement des comptes courants | Nouvel emprunt |
| ΔBFR (celui de l'année suivante, dès t0) | Apports en compte courant d'associés |
| **ΔTN annuelle = ressources − emplois** | **ΔTN cumulée ≥ 0 chaque année** |

- t0 (1er janvier N+1) = l'investissement et son financement. Vérifie : ressources de départ ≥ acquisitions + premier ΔBFR.
- ΔTN cumulée < 0 → le plan ne tient pas : plus d'apport, emprunt plus long, crédit-bail, pas de dividendes, subvention.
- Le crédit-bail n'apparaît pas dans le plan : le loyer est déjà dans la CAF.

## 7 · Crédit-bail

- On loue le bien avec option d'achat à la fin ; il **n'est pas au bilan** (seulement en annexe).
- CR différentiel : loyer = charge fixe décaissable.
- Bilan fonctionnel retraité : + valeur d'origine en ES, + amortissements en A&P et + le reste en dettes financières (RS). FRNG quasi inchangé, mais on voit le vrai outil et le vrai endettement.
- Pour : pas de gros décaissement initial, capacité d'emprunt préservée, matériel renouvelé vite. Contre : plus cher au total, loyers engagés.

## 8 · VAN

```latex
\text{VAN} = -I_0 + \sum_{t=1}^{n} \frac{\text{CAF}_t}{(1+i)^t}
```

VAN > 0 : le projet crée de la valeur au taux i. VAN < 0 sur 3 ans pour un bien qui dure 10 ans → l'horizon est trop court, pas forcément le projet.

## 9 · Synthèse sur le projet (4-5 points)

- **Diversité des financements** en % (LBO : banque 3 000 / 5 200 = 58 %, capital + subvention 27 %, associés 15 %) : qui finance, à quel titre, contre quoi.
- **Engagements** : remboursements, intérêts, dividendes promis, comptes courants à rembourser, loyers.
- **Risques** : SR proche du CA ? ΔTN cumulée négative ? CA trop optimiste ? aide qui disparaît ?
- **Comparer au point de départ** (partie 1) : changement d'échelle, endettement après le projet (endettement / CAF).
- **Avis** : « Favorable, car… sous réserve de… » + recommandations.
