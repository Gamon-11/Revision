# A22 question 1 : l'ontologie Macaron (5 points)

La seule annale qui demande d'**écrire** une ontologie OWL complète en RDF/XML. Les questions a et b (classes, signatures) sont corrigées dans [RDF Ex 3](/fiche.html?src=%2Fai11%2Frdf%2Fexercices%2Frd05-modeliser-classes-proprietes.md) ; ici, les questions c et d.

## Énoncé

> Un macaron est divisé en 2 parties : la garniture et la coquille. Chacune a ses propres ingrédients ; chaque macaron contient tous les ingrédients énumérés. Il existe deux types de sucre distincts : le sucre en poudre et le sucre glace.
>
> Coque : 200 g de poudre d'amande, 200 g de sucre glace, 200 g de sucre en poudre, 150 g de blancs d'œufs, 50 ml d'eau, colorant (poudre en grammes). Garniture : 10 g de beurre, 150 g de chocolat, 75 ml de crème, arôme (liquide en millilitres), colorant.

**c)** Donnez la sérialisation OWL en RDF/XML de ces classes et propriétés, en tenant compte des assertions (2 points) :
- tous les macarons (m:Macaron) sont des dbc:Desserts ;
- le poids (dbo:weight) d'un ingrédient est réel (xsd:double) ;
- le volume (dbo:volume) d'un ingrédient est réel (xsd:double) ;
- un macaron, une coque, une garniture ont (m:a_un_ingrédient) plusieurs ingrédients (m:Ingrédients) ;
- un macaron possède (m:a_une_coque) exactement deux coques (m:Coque) ;
- un macaron possède (m:a_une_garniture) exactement une garniture (m:Garniture).

**d)** Complétez le graphe RDF de l'ontologie (1 point). Le graphe donné montre Macaron, Garniture, Coque, Ingrédients, un nœud en pointillés relié par des losanges à Macaron, Garniture et Coque, des arcs a_un_ingrédient marqués ∃, et weight (functional) et volume vers double.

<details class="corr"><summary>Voir la correction (c)</summary>

Préfixes : `m: <http://hds.utc.fr/macaron#>`, `dbc: <http://dbpedia.org/resource/Category:>`, `dbo: <http://dbpedia.org/ontology/>`.

```xml
<?xml version="1.0"?>
<!DOCTYPE rdf:RDF [
  <!ENTITY xsd "http://www.w3.org/2001/XMLSchema#">
]>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns:owl="http://www.w3.org/2002/07/owl#"
         xmlns:xsd="http://www.w3.org/2001/XMLSchema#"
         xmlns:dbo="http://dbpedia.org/ontology/"
         xmlns:m="http://hds.utc.fr/macaron#"
         xml:base="http://hds.utc.fr/macaron">

  <owl:Ontology rdf:about="http://hds.utc.fr/macaron"/>

  <!-- Classes -->
  <owl:Class rdf:about="http://dbpedia.org/resource/Category:Desserts"/>
  <owl:Class rdf:ID="Ingrédients"/>
  <owl:Class rdf:ID="Coque"/>
  <owl:Class rdf:ID="Garniture"/>

  <owl:Class rdf:ID="Macaron">
    <rdfs:subClassOf rdf:resource="http://dbpedia.org/resource/Category:Desserts"/>
    <rdfs:subClassOf>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#a_une_coque"/>
        <owl:qualifiedCardinality rdf:datatype="&xsd;nonNegativeInteger">2</owl:qualifiedCardinality>
        <owl:onClass rdf:resource="#Coque"/>
      </owl:Restriction>
    </rdfs:subClassOf>
    <rdfs:subClassOf>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#a_une_garniture"/>
        <owl:qualifiedCardinality rdf:datatype="&xsd;nonNegativeInteger">1</owl:qualifiedCardinality>
        <owl:onClass rdf:resource="#Garniture"/>
      </owl:Restriction>
    </rdfs:subClassOf>
    <rdfs:subClassOf>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#a_un_ingrédient"/>
        <owl:someValuesFrom rdf:resource="#Ingrédients"/>
      </owl:Restriction>
    </rdfs:subClassOf>
  </owl:Class>

  <!-- même restriction "a_un_ingrédient some Ingrédients" sur Coque et Garniture -->
  <owl:Class rdf:about="#Coque">
    <rdfs:subClassOf>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#a_un_ingrédient"/>
        <owl:someValuesFrom rdf:resource="#Ingrédients"/>
      </owl:Restriction>
    </rdfs:subClassOf>
  </owl:Class>
  <owl:Class rdf:about="#Garniture">
    <rdfs:subClassOf>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#a_un_ingrédient"/>
        <owl:someValuesFrom rdf:resource="#Ingrédients"/>
      </owl:Restriction>
    </rdfs:subClassOf>
  </owl:Class>

  <!-- Ingrédients -->
  <owl:Class rdf:ID="PoudreAmande"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Sucre"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="SucreGlace"><rdfs:subClassOf rdf:resource="#Sucre"/></owl:Class>
  <owl:Class rdf:ID="SucreEnPoudre">
    <rdfs:subClassOf rdf:resource="#Sucre"/>
    <owl:disjointWith rdf:resource="#SucreGlace"/>
  </owl:Class>
  <owl:Class rdf:ID="BlancsOeufs"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Eau"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Colorant"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Beurre"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Chocolat"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Creme"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>
  <owl:Class rdf:ID="Arome"><rdfs:subClassOf rdf:resource="#Ingrédients"/></owl:Class>

  <!-- Propriétés d'objet -->
  <owl:ObjectProperty rdf:ID="a_une_coque">
    <rdfs:domain rdf:resource="#Macaron"/>
    <rdfs:range rdf:resource="#Coque"/>
  </owl:ObjectProperty>
  <owl:ObjectProperty rdf:ID="a_une_garniture">
    <rdfs:domain rdf:resource="#Macaron"/>
    <rdfs:range rdf:resource="#Garniture"/>
  </owl:ObjectProperty>
  <owl:ObjectProperty rdf:ID="a_un_ingrédient">
    <rdfs:domain>
      <owl:Class>
        <owl:unionOf rdf:parseType="Collection">
          <owl:Class rdf:about="#Macaron"/>
          <owl:Class rdf:about="#Coque"/>
          <owl:Class rdf:about="#Garniture"/>
        </owl:unionOf>
      </owl:Class>
    </rdfs:domain>
    <rdfs:range rdf:resource="#Ingrédients"/>
  </owl:ObjectProperty>

  <!-- Propriétés de données -->
  <owl:DatatypeProperty rdf:about="http://dbpedia.org/ontology/weight">
    <rdf:type rdf:resource="http://www.w3.org/2002/07/owl#FunctionalProperty"/>
    <rdfs:domain rdf:resource="#Ingrédients"/>
    <rdfs:range rdf:resource="&xsd;double"/>
  </owl:DatatypeProperty>
  <owl:DatatypeProperty rdf:about="http://dbpedia.org/ontology/volume">
    <rdfs:domain rdf:resource="#Ingrédients"/>
    <rdfs:range rdf:resource="&xsd;double"/>
  </owl:DatatypeProperty>
</rdf:RDF>
```

**Ce qui est noté, assertion par assertion** :

| Assertion | Traduction |
| --- | --- |
| tous les macarons sont des desserts | `Macaron rdfs:subClassOf dbc:Desserts` |
| poids réel | `dbo:weight` DatatypeProperty, range `xsd:double` (fonctionnelle : un poids par ingrédient, comme sur le graphe) |
| volume réel | `dbo:volume` DatatypeProperty, range `xsd:double` |
| plusieurs ingrédients | `a_un_ingrédient some Ingrédients` sur les trois classes ; domaine en **union** |
| exactement deux coques | `a_une_coque exactly 2 Coque` (`owl:qualifiedCardinality` + `owl:onClass`, ou `owl:cardinality` 2 non qualifiée) |
| exactement une garniture | `a_une_garniture exactly 1 Garniture` |

**Les deux erreurs classiques** :
- trois `<rdfs:domain>` séparés pour a_un_ingrédient : c'est l'**intersection**, un sujet devrait être à la fois macaron, coque et garniture ;
- « plusieurs » traduit par `minCardinality 2` : défendable, mais le graphe marque les arcs avec **∃**, donc `someValuesFrom` est la réponse attendue.

Manchester, pour vérifier ta lecture :

```
Class: m:Macaron
    SubClassOf: dbc:Desserts,
                m:a_une_coque exactly 2 m:Coque,
                m:a_une_garniture exactly 1 m:Garniture,
                m:a_un_ingrédient some m:Ingrédients
ObjectProperty: m:a_un_ingrédient
    Domain: m:Macaron or m:Coque or m:Garniture
    Range: m:Ingrédients
```

</details>

<details class="corr"><summary>Voir la correction (d)</summary>

Le **nœud en pointillés** est la classe anonyme **union** (Macaron ⊔ Coque ⊔ Garniture) : les trois losanges le relient à ses membres. On le complète ainsi :

- étiquette du nœud : `owl:unionOf (Macaron, Coque, Garniture)`, avec un arc `rdfs:domain` de `a_un_ingrédient` vers lui ;
- arc `a_un_ingrédient` du nœud union vers Ingrédients (déjà dessiné) ;
- arcs ∃ `a_un_ingrédient` de Macaron, Coque et Garniture vers Ingrédients (les restrictions some) ;
- `a_une_coque` de Macaron vers Coque avec la cardinalité **2** ; `a_une_garniture` vers Garniture avec **1** (les « 3 » sous les noms de classes sont le nombre d'individus dans l'outil de dessin, pas une cardinalité) ;
- un arc `rdfs:subClassOf` de Macaron vers **dbc:Desserts** (absent du graphe donné : c'est le point à ajouter) ;
- les sous-classes d'Ingrédients (PoudreAmande, Sucre → SucreGlace, SucreEnPoudre disjointes, BlancsOeufs, Eau, Colorant, Beurre, Chocolat, Crème, Arôme) avec des arcs `subClassOf` ;
- weight (functional) et volume vers `xsd:double` (déjà dessinés).

</details>
