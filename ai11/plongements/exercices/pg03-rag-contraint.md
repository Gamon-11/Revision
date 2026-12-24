# Ex 3 : RAG contraint par le graphe (TD8, exercice 5)

L'exercice qui réunit tout le cours : similarité, SPARQL, règles, monde ouvert, métriques, KGE. Prends 40 minutes.

## Les données

**Le graphe** (extrait). Toutes les UV sont des Cours. Les dossiers sont **réputés complets** : une UV absente d'un dossier n'a pas été validée.

- Prérequis : IA09 → IA01 ; IA10 → IA09 ; SY07 → SY02 (IA01 et SY02 n'en ont pas).
- Dossiers : Alice a validé IA01 ; Bob a validé IA01 et IA09.
- Thèmes : IA09 et IA10 portent sur les graphes de connaissances (GC).

**Le corpus indexé** (vecteurs normalisés, donc cos(q, d) = q₁d₁ + q₂d₂) :

| UV | Fragment | Plongement d |
| --- | --- | --- |
| IA01 | Introduction à l'IA : recherche, logique et apprentissage. | (0,6 ; 0,8) |
| IA09 | Plongements de graphes de connaissances : TransE, DistMult, prédiction de liens. | (0,8 ; 0,6) |
| IA10 | Ontologies et graphes de connaissances : OWL 2, SPARQL, raisonnement. | (1 ; 0) |
| SY02 | Statistique inférentielle : estimation et tests. | (0 ; 1) |
| SY07 | Apprentissage de représentations : plongements de mots, réseaux de neurones. | (0,28 ; 0,96) |

Alice et Bob demandent : « Quel cours sur les graphes de connaissances puis-je suivre ce semestre ? », q = (0,96 ; 0,28).

**Admissibilité** : une UV est admissible si l'étudiant ne l'a pas validée et a validé **tous** ses prérequis, directs et indirects. La bonne réponse est l'UV admissible qui porte sur GC.

## Partie A · RAG classique

1. Cosinus entre q et les cinq fragments, classement, et les k = 3 fragments transmis au LLM.

<details class="corr"><summary>Voir la correction</summary>

### 1 · Similarités

| UV | Calcul | cos |
| --- | --- | --- |
| IA10 | 0,96 × 1 + 0,28 × 0 | **0,96** |
| IA09 | 0,96 × 0,8 + 0,28 × 0,6 = 0,768 + 0,168 | **0,936** |
| IA01 | 0,96 × 0,6 + 0,28 × 0,8 = 0,576 + 0,224 | **0,8** |
| SY07 | 0,96 × 0,28 + 0,28 × 0,96 = 0,2688 × 2 | 0,5376 |
| SY02 | 0,96 × 0 + 0,28 × 1 | 0,28 |

Top 3 transmis : **IA10, IA09, IA01**.

</details>

2. UV admissibles d'Alice et de Bob, et bonne réponse de chacun.

<details class="corr"><summary>Voir la correction</summary>

### 2 · Admissibilité (corrigé officiel)

| UV | Alice (IA01) | Bob (IA01, IA09) |
| --- | --- | --- |
| IA01 | ✗ déjà validée | ✗ déjà validée |
| IA09 | ✓ IA01 validé | ✗ déjà validée |
| IA10 | ✗ IA09 non validé | ✓ IA09 validée, IA01 par transitivité |
| SY02 | ✓ aucun prérequis | ✓ aucun prérequis |
| SY07 | ✗ SY02 non validé | ✗ SY02 non validé |

ADMISSIBLE(Alice) = {IA09, SY02}, bonne réponse **IA09**. ADMISSIBLE(Bob) = {IA10, SY02}, bonne réponse **IA10**.

</details>

3. Rang de la bonne réponse pour chacun, Hits@1, Hits@3, MRR. Taux de violation (part des UV transmises non admissibles). Que remarques-tu pour Bob ?

<details class="corr"><summary>Voir la correction</summary>

### 3 · Évaluation

- Rangs : Alice → IA09 au rang **2** ; Bob → IA10 au rang **1**.
- Hits@1 = 1/2 = **0,5** ; Hits@3 = 2/2 = **1** ; MRR = (1/2 + 1)/2 = **0,75**.
- Violation : Alice reçoit IA10 ✗, IA09 ✓, IA01 ✗ → 2/3 ; Bob reçoit IA10 ✓, IA09 ✗, IA01 ✗ → 2/3. Taux global **4/6 = 2/3**.
- Pour Bob, les métriques sont parfaites (rang 1) mais **deux fragments sur trois sont illicites** : un bon classement ne garantit pas un contexte licite.

</details>

4. Pourquoi Alice et Bob reçoivent-ils le même contexte ? Quelles limites du RAG cela illustre-t-il ? Un meilleur encodeur corrigerait-il le problème ?

<details class="corr"><summary>Voir la correction</summary>

### 4 · Limites

Le score ne dépend que de q et des fragments : **le profil de l'étudiant n'entre pas dans le calcul**, donc même question = même contexte. Le RAG mesure la proximité de sujet, pas les contraintes (prérequis, déjà validé) ; le LLM peut alors recommander une UV interdite (hallucination « plausible »). Un meilleur encodeur **ne corrige rien** : l'information « Alice a validé IA01 » n'est pas dans le texte, elle est dans le **graphe**.

</details>

## Partie B · RAG symbolique

5. Avec `ex:aValide`, `ex:aPourPrerequis`, `ex:porteSur` (est_un = rdf:type), écris la requête SPARQL des UV admissibles pour ?etudiant. Quelle construction exprime « tous les prérequis sont validés » ? Pourquoi une règle SWRL ne le peut-elle pas ?

<details class="corr"><summary>Voir la correction</summary>

### 5 · Requête d'admissibilité

```sparql
PREFIX ex: <http://example.org/utc#>
SELECT ?uv WHERE {
  ?uv a ex:Cours .
  FILTER NOT EXISTS { ?etudiant ex:aValide ?uv }
  FILTER NOT EXISTS {
    ?uv ex:aPourPrerequis+ ?p .
    FILTER NOT EXISTS { ?etudiant ex:aValide ?p }
  }
}
```

(on fixe l'étudiant avec `VALUES ?etudiant { ex:Alice }`). « Tous les prérequis sont validés » = **il n'existe pas de prérequis non validé** : double `FILTER NOT EXISTS`, et `aPourPrerequis+` pour les indirects. Le monde fermé est légitime car les dossiers sont réputés complets. SWRL ne peut pas : il est **monotone**, sans négation ni quantification universelle ; il ne peut conclure que des choses positives à partir d'atomes présents.

</details>

6. a) Post-filtrage : résultat pour Alice avec k = 1, puis k = 2. b) Pré-filtrage : même question ; puis MRR et taux de violation du système pré-filtré (k = 2) sur Alice et Bob. Conclus.

<details class="corr"><summary>Voir la correction</summary>

### 6 · Post ou pré-filtrage

a) Post-filtrage, Alice : k = 1 → top 1 = IA10, non admissible, retirée → **rien** à transmettre. k = 2 → {IA10, IA09} → il reste **IA09**.
b) Pré-filtrage, Alice : on classe {IA09 (0,936), SY02 (0,28)} → k = 1 : **IA09** ; k = 2 : IA09, SY02. Bob : {IA10 (0,96), SY02 (0,28)}.
Système pré-filtré, k = 2 : bonne réponse au rang 1 pour les deux → **MRR = 1** ; aucun fragment illicite → **violation = 0**. Conclusion : le pré-filtrage garantit la licéité sans perdre la bonne réponse, le post-filtrage dépend de k.

</details>

7. Le graphe de l'exercice 1 contient (Louis, travaille_à, UTC) mais rien sur Marie. « Marie travaille-t-elle à l'UTC ? » Que répondent a) un raisonneur OWL, b) `ASK { ex:Marie ex:travailleA ex:UTC }`, c) un LLM qui reçoit « Louis et Marie enseignent IA09. Louis travaille à l'UTC. » ? Que doit répondre le système ?

<details class="corr"><summary>Voir la correction</summary>

### 7 · Marie et l'UTC

a) Raisonneur OWL : **inconnu**, monde ouvert, l'absence du triplet ne prouve rien (il ne conclut ni oui ni non).
b) ASK : **false**, SPARQL interroge le graphe tel qu'il est.
c) LLM : risque de répondre **oui** par association avec Louis (hallucination).
Le système doit **s'abstenir** : « le graphe ne permet pas de répondre ». Ici, contrairement aux dossiers, rien ne dit que le graphe est complet sur les lieux de travail.

</details>

## Partie C · Compléter le graphe

Dans la base déployée, l'annotation (IA09, porte_sur, GC) a été **oubliée**.

8. a) Que répond le système contraint (pré-filtrage + filtre thématique GC) à Alice, puis à Bob ? MRR sur les deux requêtes.
   b) Un TransE entraîné sur le graphe lacunaire donne e_IA09 = [0,4 ; 0,3], r_porte_sur = [0,2 ; 0,3], e_GC = [0,9 ; 0,4], e_APP = [0,5 ; 0,6], e_STAT = [0,1 ; 0,9]. Classe les trois thèmes pour (IA09, porte_sur, ?) en distance L1. Rang de GC ?

<details class="corr"><summary>Voir la correction</summary>

### 8 · L'annotation oubliée

a) Alice : son seul candidat GC était IA09, qui n'est plus annoté → **aucune réponse** (abstention, rang infini, RR = 0). Bob : **IA10** (RR = 1). MRR = (0 + 1)/2 = **0,5**.
b) e_IA09 + r = [0,6 ; 0,6].

| Thème | Différence | L1 |
| --- | --- | --- |
| APP | [0,1 ; 0] | **0,1** |
| GC | [−0,3 ; 0,2] | **0,5** |
| STAT | [0,5 ; −0,3] | 0,8 |

GC arrive au **rang 2**, derrière APP : le KGE ne répare pas.

</details>

9. Libellés SKOS des thèmes encodés : ℓ_GC = (0,96 ; 0,28), ℓ_APP = (0,28 ; 0,96), ℓ_STAT = (0 ; 1). Classe les thèmes par cosinus avec le fragment d'IA09. Pourquoi le texte réussit-il là où le KGE échoue ?

<details class="corr"><summary>Voir la correction</summary>

### 9 · Le texte répare

Cosinus avec d_IA09 = (0,8 ; 0,6) : GC = 0,768 + 0,168 = **0,936** ; APP = 0,224 + 0,576 = 0,8 ; STAT = 0,6. GC est **1ᵉʳ**.
Le KGE n'apprend que des triplets **présents** : l'annotation manquante, il n'a rien vu qui la suggère, et son vecteur prédit tombe plus près d'APP. Le **fragment** d'IA09 dit en toutes lettres « graphes de connaissances » : l'information absente du graphe est dans le texte. Les deux faces se complètent.

</details>
