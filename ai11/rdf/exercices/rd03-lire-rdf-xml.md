# Ex 4 : lire un fichier RDF/XML

« Donnez les triplets décrits par le code suivant » : tombé au TD3 et en A23. La méthode : chaque balise de propriété à l'intérieur d'une description donne un triplet dont le sujet est la description qui l'entoure.

## 1 · Les 10 triplets (TD3, exercice 4)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns:foaf="http://xmlns.com/foaf/0.1/#"
         xmlns:exo1="http://www.fil.univ-lille1.fr/~caronc/WS/exo1#"
         xml:base="http://www.fil.univ-lille1.fr/~caronc/WS/exo1">
  <rdfs:Class rdf:ID="Personne"/>
  <rdfs:Class rdf:ID="Stagiaire">
    <rdfs:subClassOf rdf:resource="#Personne"/>
  </rdfs:Class>
  <rdfs:Class rdf:ID="Tuteur">
    <rdfs:subClassOf rdf:resource="#Personne"/>
  </rdfs:Class>
  <rdf:Property rdf:ID="encadre">
    <rdfs:domain rdf:resource="#Tuteur"/>
    <rdfs:range rdf:resource="#Stagiaire"/>
    <rdfs:subPropertyOf rdf:resource="http://xmlns.com/foaf/0.1/knows"/>
  </rdf:Property>
  <rdf:Description rdf:ID="Pierre">
    <exo1:encadre rdf:resource="#Jeanne"/>
  </rdf:Description>
</rdf:RDF>
```

1. Donnez les 10 triplets décrits.
2. Quels sont les 5 triplets que l'on peut inférer grâce à RDFS ?

<details class="corr"><summary>Voir la correction</summary>

**Comment compter** : une balise `<rdfs:Class rdf:ID="X">` donne déjà le triplet `X rdf:type rdfs:Class` ; une balise `<rdf:Property rdf:ID="P">` donne `P rdf:type rdf:Property`. Puis une ligne par balise imbriquée.

`xml:base` vaut `…/exo1` et `rdf:ID="Personne"` crée `…/exo1#Personne`, c'est-à-dire `exo1:Personne`.

| # | Sujet | Prédicat | Objet |
| --- | --- | --- | --- |
| 1 | exo1:Personne | rdf:type | rdfs:Class |
| 2 | exo1:Stagiaire | rdf:type | rdfs:Class |
| 3 | exo1:Stagiaire | rdfs:subClassOf | exo1:Personne |
| 4 | exo1:Tuteur | rdf:type | rdfs:Class |
| 5 | exo1:Tuteur | rdfs:subClassOf | exo1:Personne |
| 6 | exo1:encadre | rdf:type | rdf:Property |
| 7 | exo1:encadre | rdfs:domain | exo1:Tuteur |
| 8 | exo1:encadre | rdfs:range | exo1:Stagiaire |
| 9 | exo1:encadre | rdfs:subPropertyOf | foaf:knows |
| 10 | exo1:Pierre | exo1:encadre | exo1:Jeanne |

La `<rdf:Description rdf:ID="Pierre">` ne donne **pas** de triplet `rdf:type` : Description ne type rien.

**5 inférences** :

| # | Triplet inféré | Règle |
| --- | --- | --- |
| 11 | exo1:Pierre rdf:type exo1:Tuteur | domain (7 + 10) |
| 12 | exo1:Jeanne rdf:type exo1:Stagiaire | range (8 + 10) |
| 13 | exo1:Pierre rdf:type exo1:Personne | subClassOf (5 + 11) |
| 14 | exo1:Jeanne rdf:type exo1:Personne | subClassOf (3 + 12) |
| 15 | exo1:Pierre foaf:knows exo1:Jeanne | subPropertyOf (9 + 10) |

Note le préfixe : la déclaration `xmlns:foaf` du fichier finit par `/0.1/#`, mais le `subPropertyOf` pointe vers `http://xmlns.com/foaf/0.1/knows` (sans #). C'est cette URI-là, la vraie URI FOAF, qui est l'objet.

</details>

## 2 · Déclarés et déduits (A23, exercice 2, 1,5 point)

```xml
<rdf:RDF xml:base="http://example.org/CustomEntity"
    xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
    xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema#"
    xmlns:ex="http://example.org/CustomEntity#">
  <rdfs:Class rdf:ID='Université'/>
  <rdfs:Class rdf:ID='Personnel'/>
  <rdfs:Class rdf:ID='Département'>
    <rdfs:subClassOf rdf:resource='#Université'/>
  </rdfs:Class>
  <rdfs:Class rdf:ID='Enseignant'>
    <rdfs:subClassOf rdf:resource='#Personnel'/>
  </rdfs:Class>
  <rdfs:Class rdf:ID='Professeur'>
    <rdfs:subClassOf rdf:resource='#Enseignant'/>
  </rdfs:Class>
  <rdf:Property rdf:ID='nom'>
    <rdfs:domain rdf:resource='#Personnel'/>
    <rdfs:range rdf:datatype='xsd:String'/>
  </rdf:Property>
  <rdf:Property rdf:ID='homepage'>
    <rdfs:domain rdf:resource='#Personnel'/>
    <rdfs:range rdf:datatype='xsd:URI'/>
  </rdf:Property>
  <rdf:Property rdf:ID='travaille'>
    <rdfs:domain rdf:resource='#Personnel'/>
    <rdfs:range rdf:resource='#Département'/>
  </rdf:Property>
  <rdf:Description rdf:ID='Marie'>
    <rdf:type rdf:resource='#Professeur'/>
    <ex:travaille rdf:resource='#GenieInf'/>
    <ex:nom rdf:datatype='xsd:String'>Marie</ex:nom>
    <ex:homepage rdf:datatype='xsd:URI'>http://utc.fr/~marie</ex:homepage>
  </rdf:Description>
  <rdf:Description rdf:ID='GenieInf'>
    <rdf:type rdf:resource='#Département'/>
  </rdf:Description>
</rdf:RDF>
```

Donnez les triplets déclarés et précisez ceux que l'on peut déduire.

<details class="corr"><summary>Voir la correction</summary>

`xml:base` + `rdf:ID` donne `http://example.org/CustomEntity#X`, le même espace que `ex:`. On écrit donc tout avec `ex:`.

**Déclarés** (22 triplets) :

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Université | rdf:type | rdfs:Class |
| ex:Personnel | rdf:type | rdfs:Class |
| ex:Département | rdf:type | rdfs:Class |
| ex:Département | rdfs:subClassOf | ex:Université |
| ex:Enseignant | rdf:type | rdfs:Class |
| ex:Enseignant | rdfs:subClassOf | ex:Personnel |
| ex:Professeur | rdf:type | rdfs:Class |
| ex:Professeur | rdfs:subClassOf | ex:Enseignant |
| ex:nom | rdf:type | rdf:Property |
| ex:nom | rdfs:domain | ex:Personnel |
| ex:nom | rdfs:range | (littéral, voir erreurs) |
| ex:homepage | rdf:type | rdf:Property |
| ex:homepage | rdfs:domain | ex:Personnel |
| ex:homepage | rdfs:range | (littéral, voir erreurs) |
| ex:travaille | rdf:type | rdf:Property |
| ex:travaille | rdfs:domain | ex:Personnel |
| ex:travaille | rdfs:range | ex:Département |
| ex:Marie | rdf:type | ex:Professeur |
| ex:Marie | ex:travaille | ex:GenieInf |
| ex:Marie | ex:nom | "Marie" |
| ex:Marie | ex:homepage | "http://utc.fr/~marie" |
| ex:GenieInf | rdf:type | ex:Département |

**Déduits** :

| Triplet | Règle |
| --- | --- |
| ex:Professeur rdfs:subClassOf ex:Personnel | transitivité (Professeur ⊑ Enseignant ⊑ Personnel) |
| ex:Marie rdf:type ex:Enseignant | subClassOf |
| ex:Marie rdf:type ex:Personnel | subClassOf, et aussi domain de travaille, nom, homepage |
| ex:GenieInf rdf:type ex:Université | subClassOf (Département ⊑ Université) |

`ex:GenieInf rdf:type ex:Département` se déduit aussi du range de `travaille`, mais il est déjà déclaré : ne le compte pas deux fois.

**Les erreurs du fichier** (bonus en une ligne chacune, c'est ce qui vaut le « travail en dehors du cours ») :
- `<rdfs:range rdf:datatype='xsd:String'/>` est incorrect : un range s'écrit `rdf:resource="http://www.w3.org/2001/XMLSchema#string"`, et le type s'appelle `xsd:string` (minuscule). `xsd:URI` n'existe pas : c'est `xsd:anyURI`.
- `Département rdfs:subClassOf Université` est une **erreur de modélisation** : un département est une *partie* d'une université, pas une *sorte* d'université. RDFS en déduit que GénieInf est une université. Il faudrait une propriété `ex:faitPartieDe`.

</details>

## 3 · À toi : un fichier avec des raccourcis

```xml
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:ex="http://www.exemple.org/bib#">
  <ex:Livre rdf:about="http://www.exemple.org/bib#Dune">
    <ex:titre xml:lang="fr">Dune</ex:titre>
    <ex:auteur>
      <ex:Personne rdf:about="http://www.exemple.org/bib#Herbert">
        <ex:nom>Frank Herbert</ex:nom>
      </ex:Personne>
    </ex:auteur>
    <ex:editeur rdf:parseType="Resource">
      <ex:ville>Paris</ex:ville>
    </ex:editeur>
  </ex:Livre>
</rdf:RDF>
```

Donnez tous les triplets.

<details class="corr"><summary>Voir la correction</summary>

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Dune | rdf:type | ex:Livre |
| ex:Dune | ex:titre | "Dune"@fr |
| ex:Dune | ex:auteur | ex:Herbert |
| ex:Herbert | rdf:type | ex:Personne |
| ex:Herbert | ex:nom | "Frank Herbert" |
| ex:Dune | ex:editeur | _:e |
| _:e | ex:ville | "Paris" |

Les deux raccourcis : `<ex:Livre rdf:about=…>` à la place de `<rdf:Description>` ajoute un `rdf:type ex:Livre` ; une description imbriquée dans une propriété en est l'objet. `parseType="Resource"` crée le nœud blanc `_:e`.

</details>
