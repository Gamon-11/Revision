# Ex 7 : pièges et variantes du projet

Dix questions courtes sur les variantes qui changent un calcul. Chacune se fait en deux minutes : c'est le bon entraînement la veille du final.

## Q1 · Subvention et quote-part virée

Dans le projet vélo cargo ([exercice 1](/fiche.html?src=%2Fsh30%2Fprojet%2Fexercices%2Fpr01-cr-differentiel-seuil.md)), on ne néglige plus la quote-part : la subvention de 100 porte sur les machines amorties en 5 ans. Recalcule le résultat net et la CAF de N+1 (RCAI sans quote-part : 116).

<details class="corr"><summary>Voir la correction</summary>

Quote-part virée = 100 / 5 = 20 par an, produit exceptionnel imposable.

- RCAI + 20 = 136 ; IS = 34 ; résultat net = **102** (au lieu de 87).
- CAF = 102 + 230 − **20** = **312** (au lieu de 317).

La CAF baisse de 5 : la quote-part est un produit calculé (on la retire), mais elle augmente l'IS, qui est bien décaissé (20 × 25 % = 5).

</details>

## Q2 · Premier établissement

Une entreprise est créée au 1er janvier N+1. Que change ce cas pour le plan de financement et pour ΔFRNG ?

<details class="corr"><summary>Voir la correction</summary>

Pas de CAF passée : en t0, tout l'investissement et le premier BFR viennent du capital, des emprunts, des subventions (et du crédit-bail). Pas de dividendes avant d'avoir un résultat. L'année de création, ΔFRNG = FRNG puisque le FRNG de départ est nul.

</details>

## Q3 · Mise au rebut

Une machine totalement amortie (brut 80) est mise au rebut. Effet sur le résultat, le FRNG, le T1 ?

<details class="corr"><summary>Voir la correction</summary>

VCEAC = 80 − 80 = 0, PCEA = 0 : **aucun** effet sur le résultat ni sur la CAF. On sort 80 des immobilisations brutes (ES) et 80 des A&P (RS) : le **FRNG ne bouge pas**. Rien au T1. Ça « nettoie » l'actif, mais le taux de vétusté baisse artificiellement : à signaler.

</details>

## Q4 · Crédit d'impôt recherche

L'entreprise obtient un CIR de 45 k€. Quel montant de dépenses de R&D éligibles cela suppose-t-il ? Où l'inscrire ?

<details class="corr"><summary>Voir la correction</summary>

CIR ≈ 30 % des dépenses éligibles : assiette = 45 / 0,3 = **150 k€**. Il s'inscrit en compte 69 en négatif : il **diminue l'IS**, donc augmente le résultat net et la CAF de 45. C'est l'État qui finance une partie de l'innovation.

</details>

## Q5 · ΔBFR en jours

Le BFR vaut 45 jours de CA. Le CA passe de 1 200 à 1 500. Puis l'énoncé dit « pas de variation de BFR » pour un autre projet. ΔBFR dans chaque cas ?

<details class="corr"><summary>Voir la correction</summary>

- ΔBFR = (1 500 − 1 200) × 45 / 360 = **37,5**.
- « Pas de variation de BFR » → **0** partout dans le plan. Ne pas l'inventer.

</details>

## Q6 · Taux de marge qui s'améliore

CA : 800, 1 000, 1 200. Le taux de MSCV est de 47 % et « s'améliore de 1 % par an ». MSCV de chaque année ?

<details class="corr"><summary>Voir la correction</summary>

Taux : 47 %, 48 %, 49 % (des points, pas 47 × 1,01). MSCV = 800 × 0,47 = **376** ; 1 000 × 0,48 = **480** ; 1 200 × 0,49 = **588**.

</details>

## Q7 · RCAI négatif

La première année, le RCAI du projet vaut − 40. Quel IS ?

<details class="corr"><summary>Voir la correction</summary>

**0** (pas d'IS sur une perte, dans l'approche simplifiée du cours). Résultat net = − 40, CAF = − 40 + dotations. Ne jamais écrire un IS négatif, sauf crédit d'impôt explicite.

</details>

## Q8 · Dividendes la première année

Le plan prévoit « distribuer 50 % du résultat ». Que mettre en N+1 ?

<details class="corr"><summary>Voir la correction</summary>

**Rien** : les dividendes de l'année N+1 sont versés en N+2, après l'approbation des comptes. On inscrit 50 % du résultat N+1 dans la colonne N+2, et ainsi de suite.

</details>

## Q9 · Charges fixes du seuil

Pour le seuil de rentabilité, faut-il compter l'IS dans les charges fixes ? Et les intérêts ?

<details class="corr"><summary>Voir la correction</summary>

Le seuil est le CA où le **RCAI** = 0 : on prend les charges fixes décaissables, les dotations et les intérêts, mais **pas l'IS** (il est nul quand le résultat est nul). LBO : SR = (200 + 500 + 90) / 0,8 = 987,5.

</details>

## Q10 · Compte courant d'associés

Pourquoi un apport en compte courant (c/455) est-il pratique, et pourquoi faut-il rester vigilant ?

<details class="corr"><summary>Voir la correction</summary>

C'est une ressource rapide, sans formalités d'augmentation de capital et sans banque. Mais les associés peuvent en demander le remboursement vite (A22 : « si le scénario se réalise, les associés pourraient demander assez vite le remboursement »). Il faut prévoir ce remboursement dans le plan et vérifier que la trésorerie cumulée le supporte.

</details>
