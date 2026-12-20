# Mémo RDF et RDFS

Tout ce qu'il faut pour la partie 2 du final : modéliser un texte, dessiner le graphe, écrire et lire du RDF/XML, inférer avec RDFS. Les définitions viennent de la fiche de Maxime et du CM03.

## 1 · Le vocabulaire de base

| Mot | Définition (fiche de Maxime) | Exemple |
| --- | --- | --- |
| **Classe** | catégorie qui regroupe des éléments ayant des caractéristiques communes | Voiture |
| **Propriété** | information qui décrit une classe ou ses éléments | couleur, marque, modèle |
| **Instance** | élément concret appartenant à une classe | Peugeot208 |
| **Signature** d'une propriété | son domaine et son co-domaine (classe ou type de donnée) | couleur(Voiture, xsd:string) |
| **Littéral** | valeur brute (texte, nombre, date) sans URI, qu'on ne peut pas décrire davantage | "Dune", "21"^^xsd:integer |
| **URI** | identifiant unique d'une ressource sur le Web ; le prédicat est **toujours** une URI | `http://ex.org/td#Pierre` |
| **TBox** | le vocabulaire : classes, propriétés, leurs liens (le schéma) | Enseignant rdfs:subClassOf Personnel |
| **ABox** | les individus précis (les faits) | Marc rdf:type Enseignant |

## 2 · Le triplet

| Position | Peut être |
| --- | --- |
| Sujet | URI ou **nœud blanc** |
| Prédicat | **URI uniquement** |
| Objet | URI, nœud blanc ou **littéral** |

Un littéral n'est **jamais sujet**. Si tu as besoin de décrire une valeur (lui ajouter des propriétés), c'est une ressource avec une URI, pas un littéral.

Littéraux : simple `"Dune"`, avec langue `"Lillois"@fr`, typé `"40"^^xsd:nonNegativeInteger`, `"2025-01-09T14:00:00"^^xsd:dateTime`.

## 3 · Méthode : du texte aux triplets

1. Souligne les **entités** (sujets ou objets), encadre les **verbes** (prédicats), repère les **valeurs** (littéraux).
2. Une phrase « X est un Y » donne `X rdf:type Y` si X est un individu.
3. Une phrase « les Y sont des Z » (deux classes) donne `Y rdfs:subClassOf Z`. Si l'énoncé impose du **RDF pur**, le corrigé du TD3 écrit `Y rdf:type Z` : signale-le en une ligne (voir l'[Ex 1](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd01-texte-vers-triplets.md)).
4. **N'ajoute aucun triplet que le texte ne dit pas** (pas de `foaf:name` inventé, pas de type non mentionné).
5. Choisis des noms de prédicats verbaux et orientés : `aPourAge`, `travailleA`, `ecritPar`.
6. Un individu inconnu (« une voiture », « des étudiants ») devient un **nœud blanc** `_:x`.
7. Une phrase sur une phrase (« Jean croit que… ») devient une **réification**.

Triplets **explicites** (dits par le texte) et **implicites** (types que l'on ajoute parce qu'on modélise, comme `Paris rdf:type Ville`) : dans l'exemple de l'avion du TD3, les deux types de villes sont implicites. Ajoute-les seulement si l'énoncé le demande ou si le texte les dit.

## 4 · Dessiner le graphe

- Ressource (URI) : **ellipse** ; littéral : **rectangle** (avec son type à côté) ; nœud blanc : **petit cercle vide**.
- Prédicat : **flèche** orientée du sujet vers l'objet, étiquetée.
- Graphe RDFS : ajoute les nœuds `rdfs:Class` et `rdf:Property`, les arcs `rdf:type` vers eux, et les arcs `rdfs:domain`, `rdfs:range`, `rdfs:subClassOf`.

## 5 · RDF/XML : le squelette

Structure du fichier (fiche de Maxime) : 0. `rdf:RDF`, 1. déclarations, 2. classes, 3. propriétés, 4. individus.

```xml
<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns:xsd="http://www.w3.org/2001/XMLSchema#"
         xmlns:ex="http://www.exemple.org/td#"
         xml:base="http://www.exemple.org/td">

  <!-- 2. Classes -->
  <rdfs:Class rdf:ID="Personne"/>
  <rdfs:Class rdf:ID="Tuteur">
    <rdfs:subClassOf rdf:resource="#Personne"/>
  </rdfs:Class>

  <!-- 3. Propriétés -->
  <rdf:Property rdf:ID="encadre">
    <rdfs:domain rdf:resource="#Tuteur"/>
    <rdfs:range rdf:resource="#Stagiaire"/>
  </rdf:Property>
  <rdf:Property rdf:ID="aPourAge">
    <rdfs:range rdf:resource="http://www.w3.org/2001/XMLSchema#nonNegativeInteger"/>
  </rdf:Property>

  <!-- 4. Individus -->
  <rdf:Description rdf:ID="Pierre">
    <rdf:type rdf:resource="#Tuteur"/>
    <ex:encadre rdf:resource="#Jeanne"/>
    <ex:aPourAge rdf:datatype="http://www.w3.org/2001/XMLSchema#nonNegativeInteger">30</ex:aPourAge>
  </rdf:Description>
</rdf:RDF>
```

| Attribut | Rôle |
| --- | --- |
| `rdf:ID="X"` | **crée** la ressource `base#X` (une seule fois par fichier) |
| `rdf:about="URI"` | **désigne** une ressource existante, par son URI complète ou `#X` |
| `rdf:resource="URI"` | l'**objet** du triplet est une ressource |
| `rdf:datatype="URI"` | l'objet est un **littéral typé** (texte entre les balises) |
| `xml:lang="fr"` | langue d'un littéral |
| `rdf:parseType="Resource"` | l'objet est un **nœud blanc** décrit à l'intérieur |
| `<ex:Etudiant rdf:about="#Marie"/>` | raccourci : Marie `rdf:type` Etudiant |

## 6 · Nœud blanc et réification

**Nœud blanc** : « Pierre possède une voiture rouge ».

```
ex:Pierre  ex:possede  _:v .
_:v        rdf:type    ex:Voiture .
_:v        ex:couleur  "rouge" .
```

**Réification** (fiche de Maxime) : représenter un triplet comme une ressource pour pouvoir en parler. On crée une ressource x de type `rdf:Statement` et on décrit ses trois composants. Usage : ajouter une affirmation sur l'affirmation elle-même (qui l'a dit, quand, avec quelle certitude).

```
ex:Jean  ex:croit       _:x .
_:x      rdf:type       rdf:Statement .
_:x      rdf:subject    ex:Pascale .
_:x      rdf:predicate  ex:veut .
_:x      rdf:object     _:y .
_:y      rdf:type       rdf:Statement .
_:y      rdf:subject    ex:Pascale .
_:y      rdf:predicate  ex:voir .
_:y      rdf:object     ex:Jean .
```

**Quand réifier ?** Quand on doit qualifier une relation (le lieu ou la date d'un emprunt, une croyance, une source). Si la relation n'a pas besoin d'être qualifiée, un triplet simple suffit.

## 7 · Les quatre règles d'inférence RDFS

| Si | et | alors |
| --- | --- | --- |
| `C1 rdfs:subClassOf C2` | `x rdf:type C1` | `x rdf:type C2` |
| `P1 rdfs:subPropertyOf P2` | `x P1 y` | `x P2 y` |
| `P rdfs:domain C` | `x P y` | `x rdf:type C` |
| `P rdfs:range C` | `x P y` | `y rdf:type C` (si y est une ressource) |

Plus la **transitivité** : `subClassOf` et `subPropertyOf` sont transitives (`A ⊑ B`, `B ⊑ C` donc `A ⊑ C`).

**Méthode pour « donnez les triplets inférés »** : prends les triplets d'individus un par un, applique domain, range, subPropertyOf, puis fais remonter chaque type par subClassOf. Recommence avec les nouveaux triplets jusqu'à ce que rien ne bouge. Numérote les triplets et note la règle à côté de chacun. Ne recopie pas les triplets déjà déclarés.

## 8 · Pièges qui coûtent des points

- **domain et range ne vérifient rien** : ils ajoutent des types. Si `nbDeRoues rdfs:domain Vehicule` et `Man241 nbDeRoues 4`, RDFS conclut que Man241 est un véhicule (A21).
- **Plusieurs `rdfs:domain` = intersection** : `P domain A` et `P domain B` veut dire que tout sujet est A **et** B. Pour « A ou B », il faut une union OWL.
- **Domaine trop étroit** : si `reserve` a pour domaine Touriste, toute personne qui réserve devient touriste (A24).
- `rdf:type` relie un **individu** à une classe ; `rdfs:subClassOf` relie **deux classes**.
- `xsd:string` en minuscules (`xsd:String` n'existe pas, A23).
- `rdfs:range` d'une propriété de donnée : `rdf:resource="&xsd;string"`, pas `rdf:datatype` (A23).
- Listes : `rdf:Seq` (ordonnée, ex : un classement), `rdf:Bag` (non ordonnée), `rdf:Alt` (alternatives). En OWL elles n'existent pas : on utilise **OWLList** (`owllist:hasContents`, `owllist:hasNext`), comme au TD4.
