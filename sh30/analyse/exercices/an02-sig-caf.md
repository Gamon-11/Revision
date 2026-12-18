# Ex 2 : SIG et CAF par les deux méthodes

Fil rouge **Atelier Cyclo**, année N (bilans de l'[exercice 1](/fiche.html?src=%2Fsh30%2Fanalyse%2Fexercices%2Fan01-bilan-fonctionnel-frng.md)). La CAF tombe à chaque final (A22 : /2 pour le calcul, /4 pour expliquer ses composantes, /2 pour l'interpréter).

## Énoncé

**Compte de résultat de l'exercice N** (k€)

| Charges | N | Produits | N |
| --- | --- | --- | --- |
| Achats de matières premières | 900 | Production vendue (chiffre d'affaires) | 2 400 |
| Variation de stock de MP | −50 | Production stockée | 30 |
| Autres achats et charges externes | 425 | Subvention d'exploitation | 10 |
| Impôts et taxes | 40 | Autres produits | 5 |
| Salaires et traitements | 450 | | |
| Charges sociales | 190 | | |
| Dotations aux amortissements | 250 | | |
| Autres charges | 5 | | |
| **Total charges d'exploitation** | **2 210** | **Total produits d'exploitation** | **2 445** |
| Intérêts des emprunts | 22 | Produits financiers | 2 |
| Charges exceptionnelles en capital (VCEAC) | 30 | Produits exceptionnels en capital (PCEA) | 45 |
| Dotations aux provisions (exceptionnelles) | 5 | Quote-part de subvention virée au résultat | 10 |
| | | Reprises sur provisions (exceptionnelles) | 5 |
| Participation des salariés | 0 | | |
| Impôt sur les bénéfices | 60 | | |
| **Résultat net** | **180** | | |

Notes : CA N-1 = 2 200 k€, résultat N-1 = 150 k€. En N, une machine achetée 150 k€ et amortie de 120 k€ a été vendue 45 k€. La Région a versé une subvention de 50 k€ pour une nouvelle machine.

1. Retrouve le résultat d'exploitation, le RCAI, le résultat exceptionnel et le résultat net.
2. Calcule les SIG : production de l'exercice, valeur ajoutée, EBE, et la plus-value de cession.
3. Calcule la CAF par la méthode ascendante, puis par la méthode descendante.
4. Explique en une ou deux lignes : dotation, reprise, VCEAC et PCEA, quote-part de subvention virée.
5. Analyse le partage de la VA et le poids de chaque composante de la CAF.

## 1 · Les résultats

<details class="corr"><summary>Voir la correction</summary>

| Résultat | Calcul | k€ |
| --- | --- | --- |
| Résultat d'exploitation | 2 445 − 2 210 | **235** |
| Résultat financier | 2 − 22 | −20 |
| RCAI | 235 − 20 | **215** |
| Résultat exceptionnel | (45 + 10 + 5) − (30 + 5) = 60 − 35 | **25** |
| Résultat net | 215 + 25 − 0 − 60 | **180** ✔ |

L'IS vaut bien 25 % de (215 + 25) = 60.

</details>

## 2 · SIG

<details class="corr"><summary>Voir la correction</summary>

Pas de vente de marchandises : marge commerciale = 0.

| SIG | Calcul | k€ |
| --- | --- | --- |
| Production de l'exercice | 2 400 + 30 (stockée) + 0 (immobilisée) | **2 430** |
| Consommations des tiers | 900 − 50 + 425 | 1 275 |
| **Valeur ajoutée** | 2 430 − 1 275 | **1 155** |
| **EBE** | 1 155 + 10 (subv.) − 40 (impôts) − 640 (personnel) | **485** |
| Résultat d'exploitation | 485 + 0 (reprises) + 5 − 250 − 5 | **235** ✔ |
| Plus-value de cession | PCEA − VCEAC = 45 − 30 | **+15** |

Piège : la variation de stock de MP (−50) **réduit** la consommation : on a acheté 900, mais on n'a consommé que 850, le reste est parti en stock.

Contrôle VCEAC : 150 (brut) − 120 (amortissements) = 30 ✔.

</details>

## 3 · CAF ascendante et descendante

<details class="corr"><summary>Voir la correction</summary>

**Ascendante**

| | k€ |
| --- | --- |
| Résultat net | 180 |
| + dotations (250 exploitation + 5 exceptionnelles) | +255 |
| − reprises | −5 |
| + VCEAC | +30 |
| − PCEA | −45 |
| − quote-part de subvention virée | −10 |
| **CAF** | **405** |

**Descendante**

| | k€ |
| --- | --- |
| EBE | 485 |
| + autres produits − autres charges | +5 − 5 |
| + produits financiers − charges financières | +2 − 22 |
| + produits exc. de gestion − charges exc. de gestion | 0 |
| − participation − IS | −0 − 60 |
| **CAF** | **405** ✔ |

Les deux méthodes donnent 405 : c'est ton contrôle. Si l'écart persiste, cherche une dotation oubliée ou une ligne exceptionnelle « en capital » prise pour une opération de gestion.

</details>

## 4 · Les mots à expliquer

<details class="corr"><summary>Voir la correction</summary>

- **Dotation aux amortissements** (250) : perte de valeur annuelle des immobilisations (usure, obsolescence). Charge **calculée**, non décaissée et irréversible. Elle réduit l'IS et les dividendes aujourd'hui pour permettre de réinvestir demain : la dotation est à la fois une charge et une ressource.
- **Dotation aux provisions** (5) : perte probable (risque, créance douteuse). Réversible.
- **Reprise** (5) : annulation d'une provision devenue inutile. Produit calculé.
- **VCEAC et PCEA** : l'entreprise a cédé une machine. Elle passe en charge exceptionnelle sa valeur nette comptable (VCEAC = 150 − 120 = 30) et en produit exceptionnel son prix de vente (PCEA = 45). Le prix va dans les « cessions » du T1, pas dans la CAF.
- **Quote-part de subvention virée** (10) : la Région a versé 50. La subvention est mise en capitaux propres (c/13), puis virée au résultat au rythme de l'amortissement de la machine. C'est un produit calculé, donc on le retire de la CAF. Au bilan : 50 − 10 = 40.

</details>

## 5 · Analyse

<details class="corr"><summary>Voir la correction</summary>

**Partage de la VA (1 155)**

| Acteur | Montant | % de la VA |
| --- | --- | --- |
| Personnel (salaires + charges) | 640 | 55 % |
| Équipements (dotations) | 250 | 22 % |
| État (impôts et taxes 40 + IS 60) | 100 | 9 % |
| Banques (intérêts) | 22 | 2 % |
| Actionnaires et entreprise (résultat net) | 180 | 16 % |

Le total (1 192) dépasse la VA de 37 : la subvention d'exploitation (10), les produits financiers (2) et le résultat exceptionnel (25) s'y ajoutent. VA / CA = 1 155 / 2 400 = **48 %** : Atelier Cyclo fait elle-même près de la moitié de ce qu'elle vend.

**Composition de la CAF** : le résultat pèse 180 / 405 = **44 %**, les dotations 255 / 405 = **63 %** (les autres lignes retirent 7 %). Le poids des dotations montre une entreprise qui investit et renouvelle son outil. CAF / CA = 17 %.

Croissance : CA +9 % (2 200 → 2 400), résultat +20 % (150 → 180).

</details>
