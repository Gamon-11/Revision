# Ex 2 : tableau d'emprunt et dotations au prorata

Le tableau d'emprunt est la deuxième étape du projet. Il sert deux fois : les **intérêts** vont dans le compte de résultat différentiel, les **remboursements** dans le plan de financement. Le cours (et LBO) utilisent le remboursement par **amortissements constants**.

## Énoncé

1. **LBO (A22)** : emprunt de 3 000 k€ au taux de 3 %, remboursable par amortissements constants annuels de 300 k€. Établis le tableau des quatre premières années et le total des intérêts sur ces quatre ans.
2. **Atelier Cyclo** (fil rouge) : emprunt de 500 k€ sur 5 ans à 4 %. Établis le tableau complet et vérifie les totaux.
3. Pour Atelier Cyclo en N+2, où va chaque montant (compte de résultat, plan de financement, bilan) ?
4. L'emprunt de 500 k€ n'est versé que le 1er juillet N+1, avec un premier remboursement le 30 juin N+2. Quels intérêts dans le compte de résultat de N+1 ?
5. Une machine de 120 k€, amortissable sur 5 ans, est achetée le 1er octobre N+1. Dotation de N+1, de N+2 ?
6. LBO en N : emprunts 2 241 963 € au 1er janvier, nouvel emprunt de 1 100 000 €, intérêts payés 99 565 €. Estime le taux moyen.

## 1 · LBO

<details class="corr"><summary>Voir la correction</summary>

| Année | Capital début | Intérêt 3 % | Remboursement | Annuité | Capital fin |
| --- | --- | --- | --- | --- | --- |
| N+1 | 3 000 | 90 | 300 | 390 | 2 700 |
| N+2 | 2 700 | 81 | 300 | 381 | 2 400 |
| N+3 | 2 400 | 72 | 300 | 372 | 2 100 |
| N+4 | 2 100 | 63 | 300 | 363 | 1 800 |
| **Total** | | **306** | **1 200** | **1 506** | |

Avec un remboursement constant, l'intérêt baisse chaque année de 300 × 3 % = 9.

</details>

## 2 · Atelier Cyclo

<details class="corr"><summary>Voir la correction</summary>

| Année | Capital début | Intérêt 4 % | Remboursement | Annuité | Capital fin |
| --- | --- | --- | --- | --- | --- |
| N+1 | 500 | 20 | 100 | 120 | 400 |
| N+2 | 400 | 16 | 100 | 116 | 300 |
| N+3 | 300 | 12 | 100 | 112 | 200 |
| N+4 | 200 | 8 | 100 | 108 | 100 |
| N+5 | 100 | 4 | 100 | 104 | 0 |
| **Total** | | **60** | **500** | **560** | |

Contrôles : la somme des remboursements = l'emprunt (500) ; le capital fin de la dernière année = 0.

</details>

## 3 · Où va chaque montant ?

<details class="corr"><summary>Voir la correction</summary>

| Montant N+2 | Va dans | Pourquoi |
| --- | --- | --- |
| Intérêt 16 | Compte de résultat différentiel (charge fixe ③) | Rémunère le service rendu par la banque |
| Remboursement 100 | Plan de financement, emplois de N+2 | Diminue la dette, pas une charge |
| Capital fin 300 | Bilan, emprunts | Ce qui reste dû |
| Annuité 116 | Nulle part telle quelle | Elle mélange charge et remboursement : piège classique |

</details>

## 4 · Emprunt versé en cours d'année

<details class="corr"><summary>Voir la correction</summary>

L'intérêt est proportionnel à la somme mise à disposition **et à la durée** : 500 × 4 % × 6/12 = **10 k€** en N+1. En N+2, on paie 6 mois sur 500 et 6 mois sur 400 : 10 + 8 = 18.

</details>

## 5 · Dotation au prorata

<details class="corr"><summary>Voir la correction</summary>

Dotation annuelle pleine : 120 / 5 = 24.

- N+1 : 3 mois d'utilisation → 24 × 3/12 = **6**.
- N+2 à N+5 : **24** par an.
- N+6 : le reste, 24 × 9/12 = 18 (total 6 + 4 × 24 + 18 = 120 ✔).

</details>

## 6 · Taux estimé (A22)

<details class="corr"><summary>Voir la correction</summary>

Si le nouvel emprunt est pris en début d'année et les remboursements faits en fin d'année :

```latex
t \approx \frac{99\,565}{2\,241\,963 + 1\,100\,000} \approx 3\,\%
```

À rédiger : « C'est une approximation, mais LBO réussit à emprunter à un taux intéressant : elle a la confiance du système bancaire, grâce à ses 10 M€ de capitaux propres et à un résultat de presque 2 M€. »

</details>
