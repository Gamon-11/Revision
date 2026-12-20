# Questions de cours : Web sémantique (CM03, CM04)

Les questions tirées des CM03 et CM04 et des annales. La question « RDF, RDFS, OWL, SPARQL » est tombée 4 fois sur 6 : connais-la par cœur.

## 1 · Du Web de documents au Web de données

### Q1. En quoi consiste le Web de documents ? Quelles en sont les limites ? (A18)

<details class="corr"><summary>Voir la réponse</summary>

Des **pages HTML** reliées par des **liens hypertextes**, conçues pour être lues par des humains.

Limites :
- HTML ne décrit que la **présentation** (mise en forme) : le sens du contenu est opaque pour la machine ;
- recherche par **mots-clés** : ambiguïté, synonymes, homonymes ;
- liens **non typés** (on ne sait pas ce qu'un lien veut dire) ;
- pas d'intégration automatique des données de plusieurs sites ;
- XML (et XML Schema) structure le document mais ne donne **aucune sémantique formelle** aux balises.

</details>

### Q2. Quel est l'objectif visé par la mise en place d'un Web de données ? (A18)

<details class="corr"><summary>Voir la réponse</summary>

Vision de **Tim Berners-Lee (2001)** : passer du Web des documents au Web des données. Publier des données **structurées**, identifiées par des **URI**, décrites en **RDF** et **liées entre elles**, pour qu'elles soient lisibles et exploitables par les machines.

Objectifs : interopérabilité et intégration de sources différentes, recherche plus précise, raisonnement automatique, réutilisation des données.

</details>

### Q3. Expliquez les 5 principes des Linked Data (données liées). (A23, 2,5 points)

<details class="corr"><summary>Voir la réponse</summary>

Les principes de **Tim Berners-Lee (2006)** :
1. Utiliser des **URI** pour nommer les choses (pas seulement les pages).
2. Utiliser des **URI HTTP** pour qu'on puisse les consulter (déréférencer).
3. Quand on consulte une URI, fournir des **informations utiles** avec les standards (**RDF**, **SPARQL**).
4. Inclure des **liens vers d'autres URI** pour découvrir d'autres données.

Le 5e point attendu est le modèle **5 étoiles** des données ouvertes, qui résume la démarche :
1 étoile, données en ligne sous licence ouverte ; 2, structurées (tableur) ; 3, format non propriétaire (CSV) ; 4, URI et RDF ; 5, **liées à d'autres données**.

Sur la copie : écris les 4 principes numérotés, puis le 5e « lier ses données à d'autres jeux de données (5 étoiles) », avec un exemple : DBpedia est relié à d'autres jeux par `owl:sameAs`.

</details>

### Q4. Qu'est-ce que DBpedia ? Comment est-il construit ? (A18)

<details class="corr"><summary>Voir la réponse</summary>

Une base de connaissances **RDF** construite par **extraction automatique des données structurées de Wikipédia** (infobox, catégories, liens). Chaque ressource a une URI (`http://dbpedia.org/resource/Lille`), les données sont interrogeables en **SPARQL**, et reliées aux autres jeux par `owl:sameAs`. C'est le pivot du nuage des Linked Open Data. Le chapitre français est une initiative du ministère de la Culture et de l'INRIA (A21).

</details>

### Q5. En quoi consiste l'annotation sémantique des ressources ? (A18)

<details class="corr"><summary>Voir la réponse</summary>

Associer à une ressource (document, image, page) des **métadonnées formelles** qui décrivent son contenu en se référant aux **concepts d'une ontologie** ou d'un vocabulaire, souvent en triplets RDF. But : rendre le contenu compréhensible par la machine pour la recherche, l'indexation, l'intégration et le raisonnement. Ex : annoter une page d'événement avec schema.org (date, lieu, organisateur).

</details>

### Q6. Qu'est-ce qu'un vocabulaire contrôlé ? Donnez un exemple. (A23)

<details class="corr"><summary>Voir la réponse</summary>

Une **liste organisée de termes normalisés**, choisis à l'avance (terme préféré, synonymes, relations plus large / plus étroit) pour indexer et rechercher l'information de façon cohérente et sans ambiguïté. C'est un vocabulaire **léger** : structure taxonomique, sémantique moins précise qu'une ontologie OWL. Types : liste de termes, taxonomie, thésaurus. On l'écrit en **SKOS** (`skos:prefLabel`, `skos:broader`).

Exemples : thésaurus **MeSH** (médecine), RAMEAU (bibliothèques), codes pays ISO 3166.

</details>

### Q7. Quel est l'objectif du vocabulaire GoodRelations ? (A19)

<details class="corr"><summary>Voir la réponse</summary>

Une ontologie pour le **commerce électronique** : décrire produits, offres, prix, vendeurs et conditions de vente, pour annoter les pages marchandes et les rendre exploitables par les moteurs de recherche. Elle a été intégrée à schema.org.

</details>

## 2 · Les technologies

### Q8. Quelles sont les couches de la pile du Web sémantique ?

<details class="corr"><summary>Voir la réponse</summary>

De bas en haut : **URI / IRI et Unicode** → **XML, XML Schema** (et namespaces) → **RDF** (modèle de données) → **RDFS** (vocabulaire) → **OWL** (ontologies), **SPARQL** (requêtes), **RIF / SWRL** (règles) → logique unifiante, preuve → **confiance** (signature, chiffrement) → interface utilisateur.

Chaque couche s'appuie sur celle du dessous : OWL est écrit en RDF, RDF utilise des URI.

</details>

### Q9. Quelle est la différence entre une URI et une URL ?

<details class="corr"><summary>Voir la réponse</summary>

Une **URI** identifie (nomme) sans ambiguïté n'importe quelle ressource, même sans emplacement réseau (`urn:isbn:978-2-07-036822-8`). Une **URL** est une URI particulière qui **localise** une ressource accessible sur le Web (`http://www.utc.fr`). Toute URL est une URI, l'inverse est faux. Après le `#`, l'identificateur de fragment désigne une partie du document (`http://ex.org/onto#Personne`).

</details>

### Q10. À quoi servent RDF, RDFS, OWL et SPARQL ? Liens, différences et points communs. (A19, A22, A23, A24)

<details class="corr"><summary>Voir la réponse</summary>

**Points communs** : standards du **W3C**, empilés dans la pile du Web sémantique, fondés sur les **URI** et le modèle de **triplets**, tous en **hypothèse du monde ouvert**. OWL et RDFS s'écrivent en RDF.

| | Rôle | Ce qu'il apporte | Limite |
| --- | --- | --- | --- |
| **RDF** | modèle de données | triplets sujet-prédicat-objet formant un **graphe orienté étiqueté** | aucun typage : rien ne dit ce qu'est une classe |
| **RDFS** | décrire un vocabulaire | `rdfs:Class`, `subClassOf`, `subPropertyOf`, `domain`, `range` : **inférences simples** (héritage de types) | pas de cardinalité, pas de disjonction, pas de transitivité, pas de contrainte locale |
| **OWL** | ontologies expressives | logique de description : **restrictions** (some, only, value), **cardinalités**, propriétés transitives, symétriques, fonctionnelles, inverses, **disjonction**, équivalence. Raisonneur : cohérence, classification | coût du raisonnement (OWL Full indécidable) |
| **SPARQL** | interroger | langage de **requête** (et protocole) par motifs de triplets | n'infère rien seul |

Résumé à écrire : **RDF décrit, RDFS structure le vocabulaire, OWL l'enrichit logiquement, SPARQL interroge.** Sépare bien RDFS et OWL : c'est la différence d'expressivité qui est notée.

</details>

### Q11. Donnez 3 technologies du Web sémantique et expliquez leur utilité. (A23, 2 points)

<details class="corr"><summary>Voir la réponse</summary>

En citer 3, chacune avec son utilité :
1. **URI** : identifier de façon unique et non ambiguë toute ressource du Web.
2. **RDF** : représenter les données en triplets formant un graphe lisible par la machine.
3. **RDFS** : définir un vocabulaire (classes, propriétés, hiérarchies, domain, range) qui permet des inférences simples.
4. **OWL** : construire des ontologies expressives (cardinalités, disjonction, propriétés transitives) pour raisonner.
5. **SPARQL** : interroger les graphes RDF.

</details>

### Q12. Quelles sont les limites de RDFS qui justifient OWL ?

<details class="corr"><summary>Voir la réponse</summary>

1. Pas de **contraintes locales** (le range de mange est Végétal pour une vache, Viande pour un lion).
2. Pas de **cardinalités** (exactement 2 parents).
3. Pas de propriétés **transitives, inverses, symétriques**.
4. Pas de **disjonction** de classes (Homme et Femme disjointes), ni union, ni complément.

</details>

### Q13. Quels sont les profils d'OWL ?

<details class="corr"><summary>Voir la réponse</summary>

Du plus au moins expressif : **OWL Full** (aucune restriction, une classe peut être une instance, indécidable), **OWL DL** (fragment décidable de la logique du premier ordre, les logiques de description), **OWL Lite** (sous-ensemble de DL : pas d'union ni de négation, cardinalités 0 ou 1). OWL est une recommandation W3C de 2004, OWL 2 de 2012. Ancêtres : DAML+OIL, frames, logiques de description.

</details>

### Q14. Monde ouvert, nom unique : qu'est-ce que ça change ?

<details class="corr"><summary>Voir la réponse</summary>

- **Hypothèse du monde ouvert** (RDF, RDFS, OWL) : ce qui n'est pas dit n'est pas faux, c'est **inconnu**. Opposé : monde fermé (bases de données, SPARQL sur les données présentes, Prolog) où ce qui n'est pas dans la base est faux.
- **Pas d'hypothèse du nom unique** : deux URI différentes peuvent désigner le même individu, sauf `owl:differentFrom` explicite.
- **domain et range** ne sont pas des contraintes mais des **règles d'inférence** : IBM emploie Jim, emploie a pour domaine Entreprise, donc IBM est une Entreprise, sans aucune erreur.
- Les classes ne sont **pas disjointes par défaut** : un individu à la fois Animal et Légume n'est pas une incohérence sans `owl:disjointWith`.

</details>
