# Ex 4 : entraînement calculs (nouvelles valeurs)

Mêmes types de calculs que le TD8, avec d'autres nombres, pour vérifier que la méthode est acquise. Chrono : 25 minutes.

## 1 · TransE, L1 contre L2

e_Paul = [0,1 ; 0,5], r_travaille_à = [0,4 ; 0,2], e_UTC = [0,5 ; 0,6], e_UTT = [0,6 ; 0,9], e_INSA = [0,2 ; 0,7].

a) Vecteur prédit pour (Paul, travaille_à, ?).
b) Distances L1 vers les trois écoles, classement.
c) Même chose en L2. Qu'est-ce qui change ?

## 2 · DistMult

e_A = [1, 2, 0], e_B = [0, 1, 3], e_C = [2, 1, 1], r = [1 ; 0,5 ; 2].

a) f(A, r, B) et f(A, r, C). Quel objet est le plus probable pour (A, r, ?) ?
b) Sans calculer, donne f(C, r, A). Pourquoi ?

## 3 · ComplEx (dimension 1)

h = 1 + i, r = i, t = 1. Score f(h, r, t) = Re(h · r · conj(t)).

a) Calcule f(h, r, t) puis f(t, r, h).
b) Conclus sur la symétrie.

## 4 · Métriques

Quatre requêtes de test ; rangs des bonnes réponses : 1, 2, 4, 10.

Calcule MR, MRR, Hits@1, Hits@3, Hits@10. Quelle métrique est la plus abîmée par la requête au rang 10 ?

## 5 · RAG

Vecteurs normalisés, q = (0,6 ; 0,8). D1 = (1 ; 0), D2 = (0,8 ; 0,6), D3 = (0 ; 1), D4 = (0,6 ; 0,8). Pour cet utilisateur, seuls D1 et D2 sont admissibles ; la bonne réponse est D2.

a) Classement par cosinus.
b) RAG classique, k = 2 : rang de la bonne réponse, RR, taux de violation.
c) Post-filtrage avec k = 1. Pré-filtrage avec k = 1.

## 6 · Cosinus non normalisé

q = (3, 4), d₁ = (1, 0), d₂ = (2, 2). Calcule cos(q, d₁) et cos(q, d₂).

## 7 · Questions de cours (une phrase chacune)

a) Pourquoi le score TransE est-il négatif ?
b) Une relation 1-N (un prof enseigne plusieurs UV) pose-t-elle problème à TransE ?
c) Un raisonneur OWL et une requête ASK donnent-ils la même réponse sur un fait absent ?
d) Quand a-t-on le droit de raisonner en monde fermé ?

<details class="corr"><summary>Voir la correction</summary>

### 1

a) [0,1 + 0,4 ; 0,5 + 0,2] = **[0,5 ; 0,7]**.
b) L1 : UTC |0| + |0,1| = **0,1** ; UTT 0,1 + 0,2 = **0,3** ; INSA 0,3 + 0 = **0,3**. Classement : UTC, puis UTT et INSA **à égalité**.
c) L2 : UTC √0,01 = **0,1** ; UTT √(0,01 + 0,04) = √0,05 ≈ **0,224** ; INSA √0,09 = **0,3**. UTC, UTT, INSA : la norme L2 départage l'égalité (elle pénalise plus un gros écart sur une seule composante). Lis toujours quelle norme est demandée.

### 2

a) f(A, r, B) = 1·1·0 + 2·0,5·1 + 0·2·3 = 0 + 1 + 0 = **1**. f(A, r, C) = 1·1·2 + 2·0,5·1 + 0·2·1 = 2 + 1 + 0 = **3**. **C** est le plus probable.
b) f(C, r, A) = **3** : DistMult est symétrique, Σ cᵢ rᵢ aᵢ = Σ aᵢ rᵢ cᵢ.

### 3

a) h · r · conj(t) = (1 + i) · i · 1 = i + i² = −1 + i → **f(h, r, t) = −1**.
t · r · conj(h) = 1 · i · (1 − i) = i − i² = 1 + i → **f(t, r, h) = 1**.
b) Les deux scores diffèrent : ComplEx **distingue le sens** de la relation (antisymétrie possible), ce que DistMult ne peut pas faire.

### 4

- MR = (1 + 2 + 4 + 10)/4 = 17/4 = **4,25**.
- MRR = (1 + 0,5 + 0,25 + 0,1)/4 = 1,85/4 = **0,4625**.
- Hits@1 = 1/4 = **0,25** ; Hits@3 = 2/4 = **0,5** ; Hits@10 = 4/4 = **1**.
- Le **MR** est le plus abîmé : sans la requête au rang 10, il vaudrait 7/3 ≈ 2,33. Le MRR n'y perd que 0,1/4.

### 5

a) D4 : 0,36 + 0,64 = **1** ; D2 : 0,48 + 0,48 = **0,96** ; D3 : 0 + 0,8 = **0,8** ; D1 : 0,6 + 0 = **0,6**. Classement D4, D2, D3, D1.
b) Top 2 = {D4, D2} : bonne réponse au rang **2**, RR = **0,5** ; D4 n'est pas admissible → violation **1/2**.
c) Post-filtrage k = 1 : top 1 = D4, retiré → **rien**. Pré-filtrage k = 1 : on classe {D2 (0,96), D1 (0,6)} → **D2**, RR = 1, violation 0.

### 6

‖q‖ = √(9 + 16) = 5.
cos(q, d₁) = 3 / (5 × 1) = **0,6**.
cos(q, d₂) = (6 + 8) / (5 × √8) = 14 / (5 × 2,828) = 14 / 14,14 ≈ **0,99**.
Sans normalisation, il faut **diviser par les normes** ; le produit scalaire seul (14 contre 3) exagère l'écart.

### 7

a) Score = − distance : 0 est le meilleur score, et plus la prédiction h + r est loin de t, plus le score est négatif.
b) Oui : h + r ne vise qu'un point, toutes les UV enseignées sont tirées au même endroit.
c) Non : OWL répond « inconnu » (monde ouvert), ASK répond false (graphe tel quel).
d) Quand l'énoncé garantit que l'information est **complète** (« les dossiers sont réputés complets »).

</details>
