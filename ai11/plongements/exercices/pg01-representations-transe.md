# Ex 1 : représenter un graphe, puis TransE (TD8, exercices 1 et 2)

## Partie A · Représentations

Mini-graphe G = (V, E) :

- Louis enseigne IA09.
- Marie enseigne IA09.
- IA09 est_un Cours.
- Louis travaille_à UTC.

V = {Louis, Marie, IA09, Cours, UTC}, indexées de 1 à 5.

1. Dessine le graphe orienté.
2. Donne la matrice d'adjacence (1 s'il existe une arête quelconque, 0 sinon).
3. Donne la liste des triplets (s, p, o) avec les index.
4. Pourquoi la liste de triplets est-elle plus adaptée que la matrice pour un graphe réel comme Wikidata ?

<details class="corr"><summary>Voir la correction</summary>

1. Cinq nœuds, quatre arcs étiquetés : Louis → IA09 (enseigne), Marie → IA09 (enseigne), IA09 → Cours (est_un), Louis → UTC (travaille_à).

2. Ligne = sujet, colonne = objet :

|  | 1 Louis | 2 Marie | 3 IA09 | 4 Cours | 5 UTC |
| --- | --- | --- | --- | --- | --- |
| **1 Louis** | 0 | 0 | 1 | 0 | 1 |
| **2 Marie** | 0 | 0 | 1 | 0 | 0 |
| **3 IA09** | 0 | 0 | 0 | 1 | 0 |
| **4 Cours** | 0 | 0 | 0 | 0 | 0 |
| **5 UTC** | 0 | 0 | 0 | 0 | 0 |

Quatre 1 sur 25 cases : la matrice est déjà **creuse**. La matrice n'est pas symétrique (graphe orienté).

3. En numérotant aussi les relations (1 enseigne, 2 est_un, 3 travaille_à) : (1, 1, 3), (2, 1, 3), (3, 2, 4), (1, 3, 5).

4. La matrice a **n²** cases (Wikidata : ~10⁸ entités, donc 10¹⁶ cases) presque toutes nulles, et elle **perd le type de relation** (il faudrait un tenseur par relation). La liste ne stocke que les faits existants (taille proportionnelle au nombre de triplets) et garde la relation : c'est le format RDF.

</details>

## Partie B · TransE

Hypothèse : pour un triplet valide (h, r, t), h + r ≈ t. Score f(h, r, t) = − ‖(h + r) − t‖. Dimension k = 2 :

- e_Alice = [0,2 ; 0,8]
- e_Paris = [0,5 ; 0,4]
- e_Lyon = [0,6 ; 0,2]
- r_habite_à = [0,3 ; −0,4]

1. Vecteur prédit pour (Alice, habite_à, ?).
2. Score (distance L1) de (Alice, habite_à, Paris).
3. Score (distance L1) de (Alice, habite_à, Lyon).
4. Paris ou Lyon ? Justifie.
5. Limite majeure de TransE pour les relations symétriques (est_marié_à) : démontre-la.

<details class="corr"><summary>Voir la correction</summary>

1. h + r = [0,2 + 0,3 ; 0,8 − 0,4] = **[0,5 ; 0,4]**.
2. [0,5 ; 0,4] − [0,5 ; 0,4] = [0 ; 0] → L1 = 0 → **score 0** (le maximum possible).
3. [0,5 ; 0,4] − [0,6 ; 0,2] = [−0,1 ; 0,2] → L1 = 0,1 + 0,2 = 0,3 → **score −0,3**.
4. **Paris** : son score (0) est plus élevé que celui de Lyon (−0,3), la prédiction tombe exactement sur Paris.
5. Si r est symétrique, (a, r, b) et (b, r, a) sont vrais : a + r ≈ b et b + r ≈ a. En additionnant : a + b + 2r ≈ a + b, donc **2r ≈ 0, r ≈ 0**, puis a ≈ b. La relation devient le vecteur nul et toutes les paires liées sont confondues au même point : TransE ne sait pas représenter la symétrie (ni les relations 1-N, N-1, N-N).

Pièges : le signe moins du score (plus proche de 0 = mieux) ; L1 = valeurs **absolues** (|−0,1| = 0,1).

</details>
