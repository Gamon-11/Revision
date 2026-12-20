# Ex 1 : du texte aux triplets

Le premier exercice de la partie 2 depuis A21 : « on souhaite modéliser les connaissances suivantes en RDF ; donnez les triplets et le graphe ». Trois textes de plus en plus riches : le TD3, A21 (2 points) et A23 (2 points).

Règles du jeu (celles du mémo) : seulement ce que dit le texte, un nœud blanc pour un individu inconnu, des littéraux typés pour les valeurs. Préfixe : `ex: <http://www.exemple.org/td#>`.

## 1 · Pierre et Marie (TD3)

> Pierre a 30 ans. Pierre connaît Marie. Pierre et Marie sont des étudiants. Les étudiants sont des adultes.

a) Donnez les triplets. b) Dessinez le graphe. c) Écrivez le RDF/XML.

<details class="corr"><summary>Voir la correction</summary>

**a) Triplets**

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Pierre | ex:aPourAge | "30"^^xsd:nonNegativeInteger |
| ex:Pierre | ex:connait | ex:Marie |
| ex:Pierre | rdf:type | ex:Etudiant |
| ex:Marie | rdf:type | ex:Etudiant |
| ex:Etudiant | rdfs:subClassOf | ex:Adulte |

**Le piège de la dernière ligne.** « Les étudiants sont des adultes » relie **deux classes**. La relation correcte est `rdfs:subClassOf` : elle permet de déduire que Pierre et Marie sont des adultes. Le corrigé Moodle du TD3 écrit `ex:Etudiant rdf:type ex:Adulte`, ce qui voudrait dire que la classe Étudiant est *un* adulte (une instance), et ne permet pas d'en déduire que Pierre est adulte.

Si l'énoncé dit explicitement « en RDF » (sans RDFS), deux réponses défendables : un prédicat à toi `ex:Etudiant ex:estUneSorteDe ex:Adulte`, ou `rdfs:subClassOf` en écrivant une ligne : « relation entre deux classes : j'utilise rdfs:subClassOf ». Évite `rdf:type` entre deux classes.

**b) Graphe** : ellipses Pierre, Marie, Etudiant, Adulte ; rectangle « 30 » (xsd:nonNegativeInteger). Arcs : Pierre → 30 (aPourAge), Pierre → Marie (connait), Pierre → Etudiant et Marie → Etudiant (rdf:type), Etudiant → Adulte (rdfs:subClassOf).

**c) RDF/XML**

```xml
<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns:ex="http://www.exemple.org/td#">
  <rdf:Description rdf:about="http://www.exemple.org/td#Pierre">
    <rdf:type rdf:resource="http://www.exemple.org/td#Etudiant"/>
    <ex:aPourAge rdf:datatype="http://www.w3.org/2001/XMLSchema#nonNegativeInteger">30</ex:aPourAge>
    <ex:connait rdf:resource="http://www.exemple.org/td#Marie"/>
  </rdf:Description>
  <rdf:Description rdf:about="http://www.exemple.org/td#Marie">
    <rdf:type rdf:resource="http://www.exemple.org/td#Etudiant"/>
  </rdf:Description>
  <rdf:Description rdf:about="http://www.exemple.org/td#Etudiant">
    <rdfs:subClassOf rdf:resource="http://www.exemple.org/td#Adulte"/>
  </rdf:Description>
</rdf:RDF>
```

Le corrigé Moodle imbrique les descriptions (`<rdf:type><rdf:Description …>`) et utilise le raccourci `<ex1:Etudiant rdf:about="…#Marie"/>` : c'est équivalent, mais la version à plat est plus facile à écrire sans erreur.

</details>

## 2 · L'Homme de deux mondes (A21, 2 points)

> L'Homme de deux mondes est un roman écrit par Frank Herbert et son fils Brian Herbert.

Donnez les triplets RDF et le graphe associé.

<details class="corr"><summary>Voir la correction</summary>

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:LHommeDeDeuxMondes | rdf:type | ex:Roman |
| ex:LHommeDeDeuxMondes | ex:ecritPar | ex:FrankHerbert |
| ex:LHommeDeDeuxMondes | ex:ecritPar | ex:BrianHerbert |
| ex:BrianHerbert | ex:estFilsDe | ex:FrankHerbert |

Quatre triplets, chacun dit par le texte : « est un roman », « écrit par Frank », « et (par) Brian », « son fils ». On n'ajoute **ni** `foaf:name`, **ni** `ex:FrankHerbert rdf:type ex:Personne` : le texte ne le dit pas.

Deux auteurs = **deux triplets** avec le même prédicat (pas de liste : l'ordre des auteurs n'a pas de sens ici).

Graphe : ellipse du roman au centre, deux flèches `ecritPar` vers Frank et Brian, une flèche `rdf:type` vers Roman, une flèche `estFilsDe` de Brian vers Frank.

</details>

## 3 · Marie et Anne (A23, 2 points)

> Marie a 40 ans. Marie connaît Anne. Marie et Anne sont professeures. Elles travaillent à l'université de technologie de Compiègne. L'université de technologie de Compiègne est une université. Marie enseigne à des étudiants. Anne enseigne aux mêmes étudiants. Les étudiants et les professeurs sont des adultes. Les adultes sont des personnes.

(1) Donnez les triplets de chaque phrase (1,5 point). (2) Donnez le graphe (0,5 point).

<details class="corr"><summary>Voir la correction</summary>

| Phrase | Sujet | Prédicat | Objet |
| --- | --- | --- | --- |
| 1 | ex:Marie | ex:aPourAge | "40"^^xsd:nonNegativeInteger |
| 2 | ex:Marie | ex:connait | ex:Anne |
| 3 | ex:Marie | rdf:type | ex:Professeur |
| 3 | ex:Anne | rdf:type | ex:Professeur |
| 4 | ex:Marie | ex:travailleA | ex:UTC |
| 4 | ex:Anne | ex:travailleA | ex:UTC |
| 5 | ex:UTC | rdf:type | ex:Universite |
| 6 | ex:Marie | ex:enseigneA | _:e |
| 6 | _:e | rdf:type | ex:Etudiant |
| 7 | ex:Anne | ex:enseigneA | _:e |
| 8 | ex:Etudiant | rdfs:subClassOf | ex:Adulte |
| 8 | ex:Professeur | rdfs:subClassOf | ex:Adulte |
| 9 | ex:Adulte | rdfs:subClassOf | ex:Personne |

**Les points qui font la différence** :
- « des étudiants » : on ne sait pas lesquels, c'est un **nœud blanc** `_:e` typé Étudiant. « Aux **mêmes** étudiants » : Anne pointe vers **le même** nœud blanc. Deux nœuds blancs différents perdraient l'information.
- Phrase 1 : l'âge est un **littéral typé**, pas une ressource.
- Phrases 8 et 9 : relations entre classes (même remarque que pour le TD3). Si tu t'en tiens au RDF pur, garde la cohérence sur toute la copie.
- « Marie connaît Anne » : un seul triplet. `connait` n'est pas symétrique en RDF, n'ajoute pas Anne connait Marie.

**Graphe** : Marie et Anne pointent vers Professeur (type), UTC (travailleA) et vers le même petit cercle `_:e` (enseigneA), lui-même typé Etudiant. Marie → « 40 » (rectangle), Marie → Anne (connait). En haut, Etudiant et Professeur → Adulte → Personne (subClassOf), UTC → Universite (type).

</details>

## 4 · À toi : la bibliothèque

> Hugo est un étudiant. Hugo emprunte « Dune » à la bibliothèque de l'UTC. Dune est un roman de Frank Herbert.

Donnez les triplets en RDF pur, sans rien inventer.

<details class="corr"><summary>Voir la correction</summary>

Version simple (accepté) :

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Hugo | rdf:type | ex:Etudiant |
| ex:Hugo | ex:emprunte | ex:Dune |
| ex:Dune | rdf:type | ex:Roman |
| ex:Dune | ex:ecritPar | ex:FrankHerbert |
| ex:Bibliotheque | ex:appartientA | ex:UTC |

Mais « emprunte Dune **à la bibliothèque** » qualifie l'emprunt : le lieu porte sur la relation, pas sur Dune. Mettre `ex:Dune ex:appartientA ex:Bibliotheque` dit autre chose (que le livre appartient à la bibliothèque). Pour garder le sens exact, on **réifie** l'emprunt (méthode du TD) :

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| _:x | rdf:type | rdf:Statement |
| _:x | rdf:subject | ex:Hugo |
| _:x | rdf:predicate | ex:emprunte |
| _:x | rdf:object | ex:Dune |
| _:x | ex:aLieuA | ex:Bibliotheque |
| ex:Bibliotheque | ex:appartientA | ex:UTC |

On garde les autres triplets (Hugo étudiant, Dune roman de Frank Herbert). « La bibliothèque de l'UTC » n'est pas nommée « BU » dans le texte : n'invente pas d'autre nom.

</details>
