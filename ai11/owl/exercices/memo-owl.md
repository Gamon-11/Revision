# Mémo OWL

Ce qu'il faut pour la partie 3 : lire une déclaration OWL en RDF/XML, la dire en français, l'écrire en syntaxe de Manchester, classer une propriété. Sources : CM04, TD5 et TD6, annales A18 à A24.

## 1 · Classes et propriétés

| OWL | Rôle | Exemple |
| --- | --- | --- |
| `owl:Class` | une classe (remplace rdfs:Class) | Personne |
| `owl:ObjectProperty` | relie un individu à un **individu** | enseigne(Prof, UV) |
| `owl:DatatypeProperty` | relie un individu à une **valeur** (littéral) | age(Personne, xsd:integer) |
| `owl:NamedIndividual` | un individu | Marie |
| `owl:Thing` / `owl:Nothing` | classe de tout / classe vide | |

## 2 · Les constructeurs

| RDF/XML | Manchester | Logique | En français |
| --- | --- | --- | --- |
| `owl:someValuesFrom C` | `p some C` | ∃p.C | **au moins une** valeur de p est un C |
| `owl:allValuesFrom C` | `p only C` | ∀p.C | **toutes** les valeurs de p (s'il y en a) sont des C |
| `owl:hasValue v` | `p value v` | ∃p.{v} | p a la valeur v (un individu précis) |
| `owl:cardinality n` | `p exactly n` | =n p | exactement n valeurs |
| `owl:minCardinality n` | `p min n` | ≥n p | au moins n valeurs |
| `owl:maxCardinality n` | `p max n` | ≤n p | au plus n valeurs |
| `owl:qualifiedCardinality n` + `owl:onClass C` | `p exactly n C` | =n p.C | exactement n valeurs qui sont des C |
| `owl:intersectionOf (A B)` | `A and B` | A ⊓ B | à la fois A et B |
| `owl:unionOf (A B)` | `A or B` | A ⊔ B | A ou B |
| `owl:complementOf A` | `not A` | ¬A | tout ce qui n'est pas A |
| `owl:oneOf (a b)` | `{a, b}` | {a, b} | exactement ces individus |

## 3 · Axiomes de classe

| RDF/XML | Manchester | Sens |
| --- | --- | --- |
| `rdfs:subClassOf` | `SubClassOf:` | **condition nécessaire** : tout A vérifie la condition (mais vérifier la condition ne suffit pas pour être un A) |
| `owl:equivalentClass` | `EquivalentTo:` | **condition nécessaire et suffisante** : définition complète, le raisonneur classe automatiquement |
| `owl:disjointWith` | `DisjointWith:` | aucun individu n'est dans les deux |

Pour lire `WWW ⊑ Woman ⊓ ∃hasChild.Person` : « toute WWW est une femme qui a au moins un enfant ». Avec `EquivalentTo`, on dirait « une WWW, **c'est** une femme qui a au moins un enfant » : c'est la définition de Mère.

## 4 · Une restriction en RDF/XML

```xml
<owl:Class rdf:about="#Humain">
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="#aPourPere"/>
      <owl:cardinality rdf:datatype="&xsd;nonNegativeInteger">1</owl:cardinality>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
```

Manchester : `Class: Humain SubClassOf: aPourPere exactly 1`. La restriction est une **classe anonyme** (un nœud blanc en triplets) : « l'ensemble des choses qui ont exactement un père ». Humain en est une sous-classe.

Union ou intersection, avec `rdf:parseType="Collection"` :

```xml
<owl:Class rdf:about="#Personne">
  <owl:equivalentClass>
    <owl:Class>
      <owl:unionOf rdf:parseType="Collection">
        <owl:Class rdf:about="#Homme"/>
        <owl:Class rdf:about="#Femme"/>
      </owl:unionOf>
    </owl:Class>
  </owl:equivalentClass>
</owl:Class>
```

## 5 · Caractéristiques des propriétés

| Type | Définition | Test (pose-toi la question) | Exemple |
| --- | --- | --- | --- |
| `owl:TransitiveProperty` | x p y et y p z ⇒ x p z | « si A p B et B p C, a-t-on A p C ? » | ancêtreDe, localiséÀ, partieDe |
| `owl:SymmetricProperty` | x p y ⇒ y p x | « si A p B, a-t-on B p A ? » (domaine = range obligatoire) | marié, frèreOuSœurDe, voisinDe |
| `owl:FunctionalProperty` | au plus **une** valeur par sujet | « un sujet peut-il avoir deux valeurs différentes ? » si non : fonctionnelle | aPourMèreBiologique, dateDeNaissance |
| `owl:InverseFunctionalProperty` | au plus **un** sujet par valeur | « deux sujets peuvent-ils avoir la même valeur ? » si non : inverse fonctionnelle | numéroSécu, email, organise (une visite n'a qu'un organisateur) |
| `owl:inverseOf` | p(x,y) ⇔ q(y,x) | | enseigne / estEnseignéPar |

Conséquences utiles :
- fonctionnelle + deux valeurs a et b ⇒ le raisonneur conclut **a = b** (sameAs), pas une erreur. Erreur seulement si a et b sont déclarés différents (ou deux littéraux différents).
- une propriété **symétrique** avec domaine ≠ range : chaque objet devient aussi du type du domaine. C'est presque toujours une faute.
- **symétrique + transitive** : A p B donne B p A, puis A p A (réflexivité forcée).
- une propriété transitive ne peut pas être fonctionnelle de façon cohérente (A p B, B p C donne deux valeurs à A).
- InverseFunctional ne s'applique qu'aux propriétés **d'objet** en OWL DL.

## 6 · Ce qui surprend à l'examen

- **Monde ouvert** : `only` est satisfait par un individu qui n'a aucune valeur. `max 11` n'impose pas d'avoir des joueurs.
- **Pas de nom unique** : deux individus de noms différents peuvent être le même, sauf `owl:differentFrom` (ou `AllDifferent`).
- **domain et range infèrent**, ils ne vérifient pas (comme en RDFS).
- **Classes non disjointes par défaut** : il faut `DisjointWith` pour qu'un individu à la fois Homme et Femme soit une incohérence.
- `owl:equivalentClass` entre une classe et une classe plus générale rend les deux égales (A23 : MontagneFrançaise ≡ Montagne fait de toute montagne une montagne française).

## 7 · Syntaxe de Manchester (A24)

```
Class: ndp:Guide
    SubClassOf: ndp:maîtriseLangue some ndp:Langue
Class: ndp:VisiteGuidée
    SubClassOf: inverse (ndp:organise) exactly 1 ndp:Guide
Class: ndp:Guide
    DisjointWith: ndp:Touriste
ObjectProperty: ndp:connaît
    Characteristics: Symmetric
    Domain: foaf:Person
    Range: foaf:Person
```

## 8 · Raisonneur

Il vérifie la **cohérence** (consistance de l'ontologie, satisfiabilité des classes), **classe** (hiérarchie inférée) et **réalise** (types des individus). HermiT, Pellet, FaCT++. Le validateur RDF du W3C, lui, ne vérifie que la **syntaxe** RDF/XML et affiche les triplets et le graphe : il ne dit rien de la cohérence OWL.
