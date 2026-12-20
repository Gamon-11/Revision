# Ex 3 : articles et auteurs (final A23, partie 4)

4 points. Pas de corrigé officiel : celui-ci est rédigé à partir du cours et des TD.

## Le fichier

```xml
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:owl="http://www.w3.org/2002/07/owl#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns:dc="http://purl.org/dc/elements/1.1/"
         xmlns:foaf="http://xmlns.com/foaf/0.1/"
         xmlns:xsd="http://www.w3.org/2001/XMLSchema#"
         xmlns:ex="http://example.org/CustomEntity/">
<owl:Class rdf:about=ex:Auteur>
    <owl:subClassOf rdf:resource=foaf:Person/>
</owl:Class>
<owl:Class rdf:about=ex:Publication>
    <owl:subClassOf>
        <owl:Restriction>
            <owl:onProperty rdf:resource="dc:title"/>
            <owl:datatype>&xsd;string</owl:datatype>
        </owl:Restriction>
    </owl:subClassOf>
</owl:Class>
<owl:Class rdf:about=ex:Article>
    <owl:subClassOf rdf:resource=ex:Publication/>
    <owl:subClassOf>
        <owl:Restriction>
            <owl:onProperty rdf:resource=ex:annee/>
            <owl:cardinality>1</owl:cardinality>
        </owl:Restriction>
    </owl:subClassOf>
</owl:Class>
<owl:Class rdf:about=ex:ArticleCongrès>
    <owl:subClassOf rdf:resource=ex:Article/>
</owl:Class>
<owl:ObjectProperty rdf:about=ex:aecrit>
    <rdfs:domain rdf:resource=ex:Auteur/>
    <rdfs:range rdf:resource=ex:Publication/>
</owl:ObjectProperty>
</rdf:RDF>
```

## Questions

1. Trouve les différentes assertions de l'ontologie. (1 pt)
2. Dessine le graphe RDF. (0,5 pt)
3. FOAF étant importée, requête : les **titres** des articles de congrès (`ex:ArticleCongrès`) écrits par l'auteur dont le `foaf:name` est « Jean ». (1 pt)
4. Que faut-il ajouter pour obtenir aussi l'**année** de publication si elle est disponible ? (0,5 pt)
5. Requête : l'auteur (`ex:Auteur`) de l'article de congrès dont le titre est « xxxxx ». (1 pt)

<details class="corr"><summary>Voir la correction</summary>

### 1 · Les assertions

Écris-les en phrases et en triplets :

| Assertion | Triplets |
| --- | --- |
| Auteur est une classe, sous-classe de foaf:Person | `ex:Auteur rdf:type owl:Class` ; `ex:Auteur rdfs:subClassOf foaf:Person` |
| Une Publication a un titre dc:title de type chaîne | `ex:Publication rdfs:subClassOf _:r1` ; `_:r1 rdf:type owl:Restriction` ; `_:r1 owl:onProperty dc:title` ; `_:r1 owl:allValuesFrom xsd:string` (intention) |
| Article est une sous-classe de Publication | `ex:Article rdfs:subClassOf ex:Publication` |
| Un Article a exactement une année | `ex:Article rdfs:subClassOf _:r2` ; `_:r2 owl:onProperty ex:annee` ; `_:r2 owl:cardinality 1` |
| ArticleCongrès est une sous-classe d'Article | `ex:ArticleCongrès rdfs:subClassOf ex:Article` |
| aecrit relie un Auteur à une Publication | `ex:aecrit rdf:type owl:ObjectProperty` ; `ex:aecrit rdfs:domain ex:Auteur` ; `ex:aecrit rdfs:range ex:Publication` |

Les erreurs du fichier, à signaler (ça montre que tu maîtrises) :
- `owl:subClassOf` **n'existe pas** : c'est `rdfs:subClassOf`.
- `owl:datatype` n'est pas un constructeur de restriction : on écrirait `owl:allValuesFrom rdf:resource="&xsd;string"` (ou plus simplement `dc:title` DatatypeProperty de range xsd:string).
- Les valeurs d'attributs doivent être entre guillemets et en URI complète (`rdf:about="http://example.org/CustomEntity/Auteur"`), un préfixe ne marche pas dans un attribut.
- Par héritage, un ArticleCongrès a un titre et exactement une année.

### 2 · Le graphe

Nœuds-classes : Auteur → foaf:Person (subClassOf) ; ArticleCongrès → Article → Publication (subClassOf). Deux **nœuds blancs** (restrictions) : Publication → _:r1 (onProperty dc:title), Article → _:r2 (onProperty ex:annee, cardinality 1). La propriété aecrit en nœud ovale avec domain → Auteur et range → Publication.

### 3 · Titres des articles de Jean

```sparql
PREFIX rdf:  <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX dc:   <http://purl.org/dc/elements/1.1/>
PREFIX ex:   <http://example.org/CustomEntity/>

SELECT DISTINCT ?titre
WHERE {
  ?auteur rdf:type ex:Auteur ;
          foaf:name "Jean" ;
          ex:aecrit ?article .
  ?article rdf:type ex:ArticleCongrès ;
           dc:title ?titre .
}
```

### 4 · L'année si elle existe

```sparql
SELECT DISTINCT ?titre ?annee
WHERE {
  ...  (comme en 3)
  OPTIONAL { ?article ex:annee ?annee }
}
```

**OPTIONAL** et pas un triplet simple : sans lui, les articles sans année disparaissent. Pense aussi à ajouter `?annee` au SELECT.

### 5 · L'auteur d'un titre donné

```sparql
SELECT DISTINCT ?auteur ?nom
WHERE {
  ?article rdf:type ex:ArticleCongrès ;
           dc:title "xxxxx" .
  ?auteur rdf:type ex:Auteur ;
          ex:aecrit ?article .
  OPTIONAL { ?auteur foaf:name ?nom }
}
```

Si les titres ont été saisis avec `^^xsd:string`, écris `dc:title "xxxxx"^^xsd:string` ou `FILTER (str(?t) = "xxxxx")` pour ne pas rater la correspondance.

</details>
