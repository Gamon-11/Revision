# Ex 5 : VAN d'un projet d'investissement

La VAN est parfois demandée en fin de partie 2 : « le projet est-il rentable ? ». Elle compare l'investissement d'aujourd'hui aux CAF futures ramenées à leur valeur d'aujourd'hui. Formule du cours :

```latex
\text{VAN} = -I_0 + \sum_{t=1}^{n} \frac{\text{CAF}_t}{(1+i)^t}
```

Coefficients utiles : à 10 %, 1/(1,1)^t = 0,9091 ; 0,8264 ; 0,7513 ; 0,6830 ; 0,6209. À 8 % : 0,9259 ; 0,8573 ; 0,7938 ; 0,7350 ; 0,6806.

## Énoncé

**Partie A.** Deux projets coûtent chacun 500 k€. Taux d'actualisation : 10 %.

| CAF (k€) | Année 1 | Année 2 | Année 3 | Année 4 | Année 5 |
| --- | --- | --- | --- | --- | --- |
| Projet A | 150 | 180 | 200 | 200 | 150 |
| Projet B | 300 | 250 | 50 | – | – |

1. Calcule la VAN des deux projets.
2. Calcule le délai de récupération (non actualisé) de chacun. Lequel choisir ?
3. Que deviennent les VAN à 20 % ? Qu'en conclure ?

**Partie B.** Le projet vélo cargo d'Atelier Cyclo (exercices [1](/fiche.html?src=%2Fsh30%2Fprojet%2Fexercices%2Fpr01-cr-differentiel-seuil.md) et [4](/fiche.html?src=%2Fsh30%2Fprojet%2Fexercices%2Fpr04-bfr-plan-financement.md)) coûte 1 200 k€. CAF : 317, 500, 638, puis on suppose 640 en N+4 et N+5 (durée de vie des machines). Taux : 8 %.

4. Calcule la VAN sur 3 ans, puis sur 5 ans. Commente.
5. Pour aller plus loin : à quel taux la VAN sur 5 ans s'annule-t-elle (TRI) ?

## 1 · VAN à 10 %

<details class="corr"><summary>Voir la correction</summary>

| Année | Coefficient | A : CAF | A : actualisée | B : CAF | B : actualisée |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,9091 | 150 | 136,36 | 300 | 272,73 |
| 2 | 0,8264 | 180 | 148,76 | 250 | 206,61 |
| 3 | 0,7513 | 200 | 150,26 | 50 | 37,57 |
| 4 | 0,6830 | 200 | 136,60 | | |
| 5 | 0,6209 | 150 | 93,14 | | |
| **Somme** | | | **665,13** | | **516,91** |
| **VAN** | | | **+ 165,1** | | **+ 16,9** |

Les deux VAN sont positives : les deux projets créent de la valeur à 10 %. A en crée dix fois plus.

</details>

## 2 · Délai de récupération

<details class="corr"><summary>Voir la correction</summary>

- A : 150 + 180 = 330 après 2 ans, 530 après 3 ans → récupéré **pendant la 3ᵉ année** (2 ans + 170/200 ≈ 2,85 ans).
- B : 300 + 250 = 550 → récupéré **pendant la 2ᵉ année** (1 an + 200/250 = 1,8 an).

B rembourse plus vite (moins risqué si l'avenir est incertain), A crée plus de valeur. Avec une VAN de 165 contre 17, on choisit **A**, sauf si l'entreprise manque de trésorerie à court terme.

</details>

## 3 · À 20 %

<details class="corr"><summary>Voir la correction</summary>

VAN(A) = **+ 22,5**, VAN(B) = **− 47,5**.

Plus le taux est élevé, plus les flux lointains perdent de valeur. B devient non rentable : ses 50 de l'année 3 ne compensent plus. A reste rentable. Le choix du taux (coût du financement, exigence des actionnaires, risque) est donc décisif.

</details>

## 4 · VAN du projet vélo cargo

<details class="corr"><summary>Voir la correction</summary>

| Année | CAF | Coefficient 8 % | Actualisée |
| --- | --- | --- | --- |
| N+1 | 317 | 0,9259 | 293,5 |
| N+2 | 500 | 0,8573 | 428,7 |
| N+3 | 638 | 0,7938 | 506,5 |
| N+4 | 640 | 0,7350 | 470,4 |
| N+5 | 640 | 0,6806 | 435,6 |

- **VAN sur 3 ans** = − 1 200 + 293,5 + 428,7 + 506,5 = **+ 28,7**
- **VAN sur 5 ans** = 28,7 + 470,4 + 435,6 = **+ 934,6**

Commentaire : sur trois ans, le projet est tout juste rentable : l'horizon du plan de financement est trop court pour des machines qui durent cinq ans (et un terrain qui ne s'use pas). Sur la durée de vie réelle, la VAN est largement positive. Attention : cette VAN suppose que les CAF prévues se réalisent ; avec une première année plus lente, la VAN sur 3 ans devient négative.

</details>

## 5 · TRI

<details class="corr"><summary>Voir la correction</summary>

On cherche i tel que VAN = 0, par essais : VAN(20 %) = 346, VAN(30 %) = 27, VAN(31 %) ≈ 0. Le **TRI ≈ 31 %** : le projet reste rentable tant que le coût de son financement est inférieur à 31 %. Le cours ne demande que la VAN ; le TRI est un bonus utile pour comparer à un taux d'emprunt (ici 4 %).

</details>
