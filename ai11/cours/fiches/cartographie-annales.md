# Cartographie des annales AI11 (ex-IA03)

J'ai relu les six sujets (A18, A19, A21, A22, A23, A24), le corrigé intégré au PDF A24, les corrigés Moodle des TD et les notes de TD d'Alae, Jean et Maxime. Cette fiche dit ce qui tombe, combien ça rapporte et dans quel ordre réviser.

## Format de l'épreuve

| | A18, A19 | A21 | A22 | A23, A24 |
| --- | --- | --- | --- | --- |
| Durée | 2 h | 1 h 30 | 2 h | 2 h |
| Documents | interdits | interdits | interdits | interdits |
| Forme | 10 questions de cours | 3 parties, 2 copies | 3 questions | **4 parties, 2 copies** |
| Cours | 9 questions sur 10 | 6 pts / 20 | 10 pts / 20 | **8 pts / 20** (A23) |

Pour le final de janvier 2027, tu m'as dit qu'**une feuille recto verso est autorisée** : c'est la [fiche PDF](/ai11/fiche/ai11-fiche-recto-verso.pdf) de la page AI11. Les annales disent toutes « documents non autorisés » : vérifie la consigne sur Moodle la veille.

**Barème A18-A19** (à garder en tête pour le style) : 2 points pour une réponse « montrant qu'un travail a été réalisé en dehors du cours », 1 point pour une réponse correcte, 0 pour insuffisante, **−1 pour une réponse contenant des erreurs grossières**. Réponds court et juste, avec un exemple à toi.

**Deux copies** depuis A21 : une pour la partie 1 (cours), une pour les parties 2 à 4. Ne mélange pas.

## Ce qui tombe, sujet par sujet

| Annale | Partie | Contenu | Section du site |
| --- | --- | --- | --- |
| A18 | 1 à 9 | pyramide, KM, SBC, ontologie, Web de documents, Web de données, DBpedia, annotation, MEMORAe | [Cours](/ai11/cours) |
| | 10 | lire du OWL : Humain, aPourPere, Ville, symétrique | [OWL Ex 1](/fiche.html?src=%2Fai11%2Fowl%2Fexercices%2Fow01-lire-restrictions.md) |
| A19 | 1 à 9 | 2e génération KM, enjeux, pyramide, Nonaka, représentation, ontologies et mémoire, GoodRelations, méthodologie, RDF/RDFS/OWL/SPARQL | [Cours](/ai11/cours) |
| | 10 | WWW, XXX, YYY, ZZZ (some, hasValue, union, intersection) | [OWL Ex 1](/fiche.html?src=%2Fai11%2Fowl%2Fexercices%2Fow01-lire-restrictions.md) |
| A21 | 1 (8 pts) | **6 requêtes SPARQL sur DBpedia** (Lille) | [A21](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fsp05-dbpedia-lille-a21.md) |
| | 2 (6 pts) | triplets + graphe (L'Homme de deux mondes), **7 inférences RDFS**, WWW/XXX/YYY/ZZZ | [RDF Ex 1](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd01-texte-vers-triplets.md), [Ex 5](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd04-inferences-rdfs.md) |
| | 3 (6 pts) | pyramide, Nonaka, mémoire d'entreprise | [Cours](/ai11/cours) |
| A22 | Q1 (5 pts) | **ontologie Macaron** : classes, signatures, RDF/XML OWL, graphe | [A22 Q1](/fiche.html?src=%2Fai11%2Fowl%2Fexercices%2Fow04-macaron-a22.md) |
| | Q2 (5 pts) | **SPARQL sur les macarons** | [A22 Q2](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fsp02-macaron-a22.md) |
| | Q3 (10 pts) | capitalisation, ontologie et capitalisation, base de connaissances, étapes, pyramide, Nonaka, RDF/RDFS/OWL | [Cours](/ai11/cours) |
| A23 | 1 (8 pts) | vocabulaire contrôlé, **5 principes des Linked Data**, Nonaka, 3 technologies, rôle d'une ontologie | [Web sémantique](/fiche.html?src=%2Fai11%2Fcours%2Ffiches%2Fqc-web-semantique.md) |
| | 2 (3,5 pts) | triplets Marie / Anne, RDF/XML : déclarés et déduits | [RDF Ex 1](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd01-texte-vers-triplets.md), [Ex 5](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd04-inferences-rdfs.md) |
| | 3 (4,5 pts) | **tableau des caractéristiques de propriétés**, 5 déclarations OWL à décrire | [OWL Ex 1, Ex 2](/ai11/owl) |
| | 4 (4 pts) | fichier OWL articles : assertions, graphe, 3 requêtes FOAF | [A23](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fsp03-articles-foaf-a23.md) |
| A24 | 1 | capitalisation, cycle d'Alavi, représentation, RDF/RDFS/OWL, pyramide | [Cours](/ai11/cours) |
| | 2 | Notre-Dame : 15 triplets, graphe, compléter un RDF/XML avec RDFS | [A24 partie 2](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd06-notre-dame-a24.md) |
| | 3 | une propriété par caractéristique, **4 contraintes en Manchester**, sous-classe de foaf:Person | [OWL Ex 2, Ex 3](/ai11/owl) |
| | 4 | **3 requêtes SPARQL et 3 règles SWRL** | [A24 partie 4](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fsp04-visites-ndp-a24.md) |

## Les questions de cours qui reviennent

| Question | Fréquence | Où |
| --- | --- | --- |
| Pyramide des connaissances (DIKW) avec exemples | **5/6** (A18, A19, A21, A22, A24) | [Gestion des connaissances](/fiche.html?src=%2Fai11%2Fcours%2Ffiches%2Fqc-gestion-connaissances.md) |
| Modes de création des connaissances (Nonaka, SECI) | **4/6** (A19, A21, A22, A23) | idem |
| RDF, RDFS, OWL (et SPARQL) : rôles, liens, différences | **4/6** (A19, A22, A23, A24) | [Web sémantique](/fiche.html?src=%2Fai11%2Fcours%2Ffiches%2Fqc-web-semantique.md) |
| Gestion des connaissances, enjeux, complexité | 3/6 | Gestion des connaissances |
| Capitalisation des connaissances | 2/6 (A22, A24) | Gestion des connaissances |
| Représentation des connaissances (2 étapes) | 2/6 (A19, A24) | [Représentation et ontologies](/fiche.html?src=%2Fai11%2Fcours%2Ffiches%2Fqc-representation-ontologies.md) |
| Étapes de construction d'une ontologie | 2/6 (A19, A22) | Représentation et ontologies |
| Ontologie : définition, rôle | 3/6 (A18, A19, A23) | Représentation et ontologies |
| Base de connaissances, SBC | 2/6 (A18, A22) | Représentation et ontologies |

## Ce qui est attendu en 2027

Dans ses notes du TD8, Maxime a noté ce que l'enseignant a annoncé pour l'examen : **RDF / RDFS, ontologie, requête et règle, plongement / RAG**. Le TD8 (plongements de graphes et RAG) n'a jamais été évalué en final : attends-toi à un exercice de calcul (TransE, DistMult, MRR, Hits@k) ou de raisonnement (pré-filtrage SPARQL, monde ouvert). Tout est dans la section [Plongements et RAG](/ai11/plongements).

## Erreurs dans les corrigés officiels

Le PDF A24 contient un corrigé, et Moodle ceux des TD. Ils ont des erreurs qu'un correcteur attentif ne laisserait pas passer sur ta copie :

- **TD3 (Moodle)** : « Etudiant rdf:type Adulte ». Étudiant est une classe : la relation entre deux classes est `rdfs:subClassOf`. Voir [RDF Ex 1](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd01-texte-vers-triplets.md).
- **A24, partie 2** : `reserve` a pour domaine `Touriste` et `connaîtLangue` aussi, alors qu'Alice (visiteuse) réserve et connaît le français : RDFS en déduit qu'Alice est une touriste.
- **A24, partie 3** : `organise` déclarée fonctionnelle (un guide ne pourrait organiser qu'une visite de toute sa vie) ; `VisiteGuidée SubClassOf organise exactly 1 Guide` est écrit à l'envers.
- **A24, partie 4** : la règle b a une variable `?visite` qui n'apparaît que dans la conclusion (règle non sûre), la règle c utilise `NOT`, qui n'existe pas en SWRL.
- **TD7, score doublé** : la règle utilise `?butsHôte` sans l'avoir liée. La version de Maxime est la bonne.

## Ordre de révision conseillé

1. **SPARQL** (tombe chaque année depuis A21, jusqu'à 8 points) : [Mémo](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fmemo-sparql-swrl.md), puis A24, A23, A22, A21.
2. **Questions de cours** DIKW, SECI, RDF/RDFS/OWL : par cœur, avec un exemple à toi.
3. **RDF** : texte vers triplets, réification, inférences RDFS.
4. **OWL** : lire des restrictions, tableau des propriétés, Manchester.
5. **Plongements et RAG** : refaire les calculs du TD8 une fois, puis l'entraînement chiffré.
6. **Examen blanc** en 2 h, puis relecture de la fiche recto verso.
