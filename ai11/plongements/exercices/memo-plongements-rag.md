# Mémo plongements de graphes et RAG

Le dernier chapitre (TD8), annoncé au final dans les notes de Maxime : « RDF RDFS, Ontologie, requête règle, **plongement/rag** ». Ce sont des **calculs à la main** : pose chaque étape, le barème suit les étapes.

## 1 · Représenter un graphe

| Représentation | Principe | Pour / contre |
| --- | --- | --- |
| Matrice d'adjacence | n × n, case (i, j) = 1 s'il y a une arête i → j | simple, mais **n² cases** presque toutes à 0, et ignore le type de relation (il faudrait un tenseur n × n × nb relations) |
| Liste de triplets (s, p, o) | une ligne par fait, avec des index | **proportionnelle au nombre de faits**, garde la relation : la seule viable pour Wikidata (des millions d'entités, graphe très creux) |
| Plongement (embedding) | chaque entité et relation = un vecteur de dimension k | permet de **calculer** un score de vraisemblance pour un triplet jamais vu (prédiction de liens) |

Méthode matrice : numérote les entités, ligne = sujet, colonne = objet. Une ligne de zéros = entité qui n'est jamais sujet (Cours, UTC).

## 2 · Les fonctions de score

| Modèle | Famille | Score | Retenir |
| --- | --- | --- | --- |
| **TransE** | géométrique (translation) | f(h, r, t) = − ‖h + r − t‖ | « h + r ≈ t ». Score **0 = parfait**, plus c'est négatif, moins c'est probable |
| **DistMult** | tensoriel (bilinéaire diagonal) | f(h, r, t) = Σ hᵢ · rᵢ · tᵢ | plus c'est **grand**, plus c'est probable ; **symétrique** par construction |
| **ComplEx** | tensoriel, vecteurs complexes | f = Re(Σ hᵢ · rᵢ · conj(tᵢ)) | le conjugué casse la symétrie : modélise les relations **orientées** (est_père_de) |

Distances : **L1** = Σ |xᵢ| (somme des valeurs absolues, celle du TD) ; **L2** = √(Σ xᵢ²). Lis bien laquelle l'énoncé demande.

**Méthode TransE** : 1) vecteur prédit p = h + r ; 2) pour chaque candidat t, p − t composante par composante ; 3) norme ; 4) score = − distance ; 5) classe par distance **croissante**.

**Les limites à savoir démontrer** :
- TransE et la **symétrie** : si (a, r, b) et (b, r, a) sont vrais, a + r = b et b + r = a, donc en sommant 2r = 0, r = 0 et a = b. La relation est réduite à rien et les deux entités sont confondues.
- TransE et les relations **1-N** (Louis enseigne IA09 et IA10) : h + r ne peut viser qu'un point, IA09 et IA10 sont poussées au même endroit.
- DistMult et l'**antisymétrie** : Σ hᵢ rᵢ tᵢ = Σ tᵢ rᵢ hᵢ (la multiplication commute), donc f(h, r, t) = f(t, r, h). Il ne distingue pas « père de » et « fils de ». Remède dans la même famille : **ComplEx**.

## 3 · Les métriques d'évaluation

Pour une requête (h, r, ?), on classe tous les candidats par score décroissant (TransE : distance croissante).

| Métrique | Calcul | Sens |
| --- | --- | --- |
| Rang | position de la bonne réponse (1 = en tête) | |
| **MR** (Mean Rank) | moyenne des rangs | **plus bas = mieux** ; sensible aux valeurs extrêmes |
| **MRR** (Mean Reciprocal Rank) | moyenne des 1/rang | entre 0 et 1, **plus haut = mieux** ; écrase les mauvais rangs |
| **Hits@k** | proportion des requêtes où la bonne réponse est dans les k premiers | entre 0 et 1 |

Exemple du TD : rangs 3, 1, 5 → MR = 9/3 = **3** ; MRR = (1/3 + 1 + 1/5)/3 = (23/15)/3 = **23/45 ≈ 0,511** ; Hits@3 = **2/3**.

Astuce calcul : passe au dénominateur commun (15 ici) au lieu des décimales, puis donne les deux formes.

## 4 · Le RAG

**Pipeline** : question → encodeur → vecteur q → le récupérateur classe les fragments par **similarité cosinus** → top-k fragments donnés au LLM comme contexte → réponse.

**Cosinus** : cos(q, d) = (q · d) / (‖q‖ · ‖d‖). Si les vecteurs sont **normalisés** (‖·‖ = 1, l'énoncé le dit), c'est le simple produit scalaire q₁d₁ + q₂d₂. Vérifie : 0,6² + 0,8² = 1.

**Limites du RAG classique** (TD8, question 4) :
- la similarité mesure la **proximité de sujet**, pas la **licéité** (prérequis, déjà validé) ;
- même question → **même contexte** pour tout le monde : le profil de l'utilisateur n'entre pas dans le calcul ;
- le LLM peut **halluciner** ou suivre un fragment non admissible ;
- un meilleur encodeur n'y change rien : la contrainte est **symbolique** (dans le graphe), pas textuelle.

**Contraindre par le graphe** :

| | Post-filtrage | Pré-filtrage |
| --- | --- | --- |
| Principe | top-k par cosinus, **puis** on retire les non admissibles | on restreint **d'abord** aux admissibles (requête SPARQL), puis on classe par cosinus |
| Risque | si k est petit, il peut ne **rien** rester (Alice, k = 1) | aucun pour la licéité ; dépend de la qualité du graphe |
| Violation | 0 sur ce qui reste, mais on perd des réponses | **0** par construction |

**Taux de violation** = (nombre de fragments transmis non admissibles) / (nombre de fragments transmis). De bons Hits@k et MRR peuvent cacher une violation élevée (Bob : rang 1 mais 2 fragments sur 3 illicites).

**« Tous les prérequis sont validés »** en SPARQL : double négation, « il n'existe pas de prérequis non validé ».

```sparql
SELECT ?uv WHERE {
  ?uv a ex:Cours .
  FILTER NOT EXISTS { ?etudiant ex:aValide ?uv }
  FILTER NOT EXISTS {
    ?uv ex:aPourPrerequis+ ?p .
    FILTER NOT EXISTS { ?etudiant ex:aValide ?p }
  }
}
```

`+` pour les prérequis **indirects**. SWRL ne peut pas l'écrire : pas de négation, pas de quantificateur universel (monotone, monde ouvert).

## 5 · Monde ouvert, monde fermé, abstention

Question « Marie travaille-t-elle à l'UTC ? » quand aucun triplet ne le dit :

| Qui | Répond | Pourquoi |
| --- | --- | --- |
| Raisonneur OWL | **inconnu** (ni vrai ni faux) | monde **ouvert** : l'absence d'info ne prouve rien |
| `ASK { ex:Marie ex:travailleA ex:UTC }` | **false** | SPARQL regarde le graphe tel quel (monde fermé de fait) |
| LLM avec le fragment | risque de dire **oui** (hallucination par association avec Louis) | il complète au plus plausible |

Le système doit **s'abstenir** (« je ne sais pas ») : ni inventer, ni affirmer un faux non.

Le monde fermé est juste **quand l'énoncé le dit** : « les dossiers sont réputés complets » → une UV absente n'est pas validée, et FILTER NOT EXISTS est légitime.

## 6 · Compléter un graphe : KGE ou texte ?

- Un **KGE** apprend à partir des triplets **présents** : si l'annotation manque, il n'a rien vu qui la suggère, il peut classer le bon thème en 2ᵉ (TD8 : APP avant GC).
- Le **texte** du fragment (« Plongements de graphes de connaissances… ») contient l'information : la similarité entre le fragment et le libellé SKOS du thème retrouve GC en tête.
- Conclusion type : les deux faces se complètent, le graphe donne les **contraintes**, le texte apporte l'**information absente du graphe**.
