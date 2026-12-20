# Ex 2 : DistMult et métriques d'évaluation (TD8, exercices 3 et 4)

## Partie A · DistMult

Score : f(h, r, t) = hᵀ · diag(r) · t = Σ hᵢ · rᵢ · tᵢ. Dimension k = 3 :

- e_Bob = [1, 0, 2]
- e_Alice = [2, 1, 1]
- r_est_ami_de = [0,5 ; 2 ; 1]

1. Score de (Alice, est_ami_de, Bob).
2. Score du triplet inverse (Bob, est_ami_de, Alice).
3. Que remarques-tu ? DistMult convient-il pour la relation orientée est_père_de ?
4. Quel modèle du cours règle ce problème en restant dans les factorisations tensorielles ?

<details class="corr"><summary>Voir la correction</summary>

1. 2 × 0,5 × 1 + 1 × 2 × 0 + 1 × 1 × 2 = 1 + 0 + 2 = **3**.
2. 1 × 0,5 × 2 + 0 × 2 × 1 + 2 × 1 × 1 = 1 + 0 + 2 = **3**.
3. Les deux scores sont égaux, et ce n'est pas un hasard : hᵢ rᵢ tᵢ = tᵢ rᵢ hᵢ (le produit commute), donc **f(h, r, t) = f(t, r, h) pour tous les vecteurs**. DistMult modélise bien est_ami_de (symétrique) mais **pas est_père_de** : il donnerait la même vraisemblance à « A père de B » et « B père de A ».
4. **ComplEx** : vecteurs complexes, score Re(Σ hᵢ rᵢ conj(tᵢ)). Le conjugué rend le score différent quand on échange h et t, donc les relations antisymétriques sont représentables.

</details>

## Partie B · Métriques

Prédiction de liens sur (Alice, aime, ?), 5 candidats (score élevé = probable) :

| Candidat | Score | Vérité |
| --- | --- | --- |
| Pommes | 0,2 | Faux |
| Bananes | 0,8 | **Vrai** |
| Fraises | 0,9 | Faux |
| Oranges | 0,4 | Faux |
| Raisins | 0,1 | Faux |

1. Rang de la bonne réponse (Bananes) ?
2. Sur un jeu de test de 3 requêtes, les rangs des bonnes réponses sont 3, 1 et 5. Calcule le MR, le MRR, et (bonus) Hits@1 et Hits@3.

<details class="corr"><summary>Voir la correction</summary>

1. Classement par score décroissant : Fraises (0,9), **Bananes (0,8)**, Oranges (0,4), Pommes (0,2), Raisins (0,1). Rang = **2**.
2.
   - MR = (3 + 1 + 5) / 3 = **3**.
   - MRR = (1/3 + 1/1 + 1/5) / 3 = (5/15 + 15/15 + 3/15) / 3 = (23/15) / 3 = **23/45 ≈ 0,511**.
   - Hits@1 = 1/3 ≈ 0,33 (seule la 2ᵉ requête a la bonne réponse en tête) ; Hits@3 = 2/3 ≈ 0,67 (rangs 3 et 1).

À dire en une phrase : MR plus bas = mieux, MRR plus haut = mieux ; le MRR pénalise moins un rang très mauvais (5 → 0,2) que le MR.

</details>
