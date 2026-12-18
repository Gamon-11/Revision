# Ex 1 : compte de résultat différentiel et seuil de rentabilité

D'abord l'exemple de l'entreprise E du cours, puis le **projet vélo cargo** d'Atelier Cyclo, le fil rouge de la section (les exercices 2 à 5 le continuent). Le compte de résultat différentiel est la base de toute la partie 2 : sans lui, pas de CAF, pas de plan de financement.

## Partie A · L'entreprise E (cours, chapitre 3.1)

L'entreprise E a réalisé en N un CA de 500 000 €, avec 300 000 € de charges variables et 150 000 € de charges fixes.

1. Établis le compte de résultat différentiel et calcule le taux de MSCV.
2. Calcule le seuil de rentabilité et la date du point mort (CA régulier sur l'année).
3. E embauche un commercial : + 30 000 € de charges fixes. Nouveau seuil ? Quel CA pour garder un résultat de 50 000 € ?

### Correction A1

<details class="corr"><summary>Voir la correction</summary>

| | € | % du CA |
| --- | --- | --- |
| Chiffre d'affaires | 500 000 | 100 % |
| − Charges variables | − 300 000 | k = 60 % |
| = MSCV | 200 000 | **T = 40 %** |
| − Charges fixes | − 150 000 | |
| = Résultat | 50 000 | |

</details>

### Correction A2

<details class="corr"><summary>Voir la correction</summary>

Au seuil, R = 0, donc MSCV = CF : 0,4 × SR = 150 000.

```latex
\text{SR} = \frac{150\,000}{0{,}4} = 375\,000 \text{ euros} \qquad \text{point mort} = \frac{375\,000}{500\,000} \times 360 = 270 \text{ jours}
```

270 jours = 9 mois : le point mort est atteint **fin septembre**. Marge de sécurité : 500 000 − 375 000 = 125 000 € (25 % du CA).

</details>

### Correction A3

<details class="corr"><summary>Voir la correction</summary>

- Nouveau seuil : 180 000 / 0,4 = **450 000 €** (point mort au 324ᵉ jour, fin novembre).
- Pour R = 50 000 : MSCV = CF + R = 230 000, donc CA = 230 000 / 0,4 = **575 000 €** (+15 %).

Une charge fixe de 30 000 € demande 75 000 € de CA en plus : chaque euro de CA ne rapporte que 0,40 € de marge.

</details>

## Partie B · Le projet vélo cargo (fil rouge)

Après l'analyse de l'année N (section [Analyse de l'année N](/sh30/analyse)), Atelier Cyclo lance une gamme de vélos cargo au 1er janvier N+1. Montants en k€.

**Investissements (t0)** : machines 1 000 (amortissables en linéaire sur 5 ans), logiciel de conception 90 (sur 3 ans), terrain 110.

**Financement (t0)** : augmentation de capital 400, subvention de la Région 100 (on néglige la quote-part virée au résultat), emprunt bancaire 500 sur 5 ans par amortissements constants au taux de 4 %, apport en compte courant des associés 200 (remboursé fin N+3).

**Exploitation**

| | N+1 | N+2 | N+3 |
| --- | --- | --- | --- |
| CA supplémentaire | 900 | 1 300 | 1 600 |

- Charges variables : 40 % du CA.
- Personnel supplémentaire : 150 par an. Véhicule de livraison en crédit-bail : loyer de 24 par an.
- IS : 25 %. Prix moyen d'un vélo cargo : 4 k€ HT.

4. Calcule les dotations annuelles. Pourquoi le terrain n'en a-t-il pas ?
5. Calcule les intérêts des trois premières années (le tableau complet est l'exercice 2).
6. Établis le compte de résultat différentiel de N+1 à N+3.
7. Calcule le seuil de rentabilité, le point mort et la marge de sécurité chaque année, et le seuil en nombre de vélos pour N+1.
8. Commente l'évolution du risque.

### Correction B4

<details class="corr"><summary>Voir la correction</summary>

- Machines : 1 000 / 5 = 200 par an (N+1 à N+5).
- Logiciel : 90 / 3 = 30 par an (N+1 à N+3).
- **Total : 230 par an** de N+1 à N+3.

Un terrain ne s'use pas et ne devient pas obsolète : il ne perd pas de valeur, donc pas d'amortissement.

</details>

### Correction B5

<details class="corr"><summary>Voir la correction</summary>

Remboursement : 500 / 5 = 100 par an. Intérêt = capital restant dû en début d'année × 4 % :

- N+1 : 500 × 4 % = **20**
- N+2 : 400 × 4 % = **16**
- N+3 : 300 × 4 % = **12**

</details>

### Correction B6

<details class="corr"><summary>Voir la correction</summary>

| | N+1 | N+2 | N+3 |
| --- | --- | --- | --- |
| CA supplémentaire | 900 | 1 300 | 1 600 |
| − Charges variables (40 %) | − 360 | − 520 | − 640 |
| **= MSCV (T = 60 %)** | **540** | **780** | **960** |
| − ① Personnel + loyer de crédit-bail | − 174 | − 174 | − 174 |
| − ② Dotations | − 230 | − 230 | − 230 |
| − ③ Intérêts | − 20 | − 16 | − 12 |
| = Total charges fixes | 424 | 420 | 416 |
| **= RCAI** | **116** | **360** | **544** |
| − ④ IS (25 %) | − 29 | − 90 | − 136 |
| **= Résultat net** | **87** | **270** | **408** |

Le loyer de crédit-bail est une charge fixe **décaissable**, comme le personnel : il entre dans la famille ①.

</details>

### Correction B7

<details class="corr"><summary>Voir la correction</summary>

| | N+1 | N+2 | N+3 |
| --- | --- | --- | --- |
| CF | 424 | 420 | 416 |
| SR = CF / 0,6 | **706,7** | **700** | **693,3** |
| Point mort = SR / CA × 360 | **283 j** (mi-octobre) | **194 j** (mi-juillet) | **156 j** (début juin) |
| Marge de sécurité = CA − SR | 193 (21 %) | 600 (46 %) | 907 (57 %) |

Seuil en quantités pour N+1 : 706,7 / 4 = **177 vélos cargo**.

Contrôle : à SR, MSCV = 0,6 × 706,7 = 424 = CF ✔.

</details>

### Correction B8

<details class="corr"><summary>Voir la correction</summary>

« La première année est la plus risquée : le seuil n'est franchi qu'à la mi-octobre et une baisse de 21 % du CA suffirait à rendre le projet déficitaire. Ensuite, le seuil baisse légèrement (les intérêts diminuent) pendant que le CA monte : le point mort recule à début juin en N+3 et la marge de sécurité passe à 57 %. Le risque diminue nettement si les ventes prévues se réalisent. »

</details>
