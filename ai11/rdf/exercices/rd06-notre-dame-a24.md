# A24 partie 2 : Notre-Dame en RDF / RDFS

Le sujet A24 contient son corrigé. Je le reprends question par question, avec ce qu'il faut corriger pour avoir tous les points.

## Énoncé (exercice 1)

> Une visite guidée de la cathédrale Notre-Dame de Paris est organisée par un guide nommé Jean Dupont, en anglais, le 9 janvier 2025 à 14 h. Jean maîtrise les langues française et anglaise. Une touriste, Emma Brown, participe à cette visite le 9 janvier 2025 à 14 h. Emma connaît l'anglais et l'espagnol. Une visite normale est réservée par une visiteuse nommée Alice Martin le 9 janvier 2025 à 11 h. Alice connaît uniquement le français.

(1) Fournissez au moins 15 triplets RDF et spécifiez les URI nécessaires. (2) Trouvez le graphe RDF correspondant.

<details class="corr"><summary>Voir la correction</summary>

Espace de noms : `ndp: <http://www.exemple.org/NDP#>`, plus `rdf:` et `xsd:`.

| # | Sujet | Prédicat | Objet |
| --- | --- | --- | --- |
| 1 | ndp:Jean_Dupont | rdf:type | ndp:Guide |
| 2 | ndp:Jean_Dupont | ndp:maîtriseLangue | ndp:FR |
| 3 | ndp:Jean_Dupont | ndp:maîtriseLangue | ndp:EN |
| 4 | ndp:Jean_Dupont | ndp:organise | ndp:Visite_0901 |
| 5 | ndp:Visite_0901 | rdf:type | ndp:VisiteGuidée |
| 6 | ndp:Visite_0901 | ndp:aDate | "2025-01-09T14:00:00"^^xsd:dateTime |
| 7 | ndp:Visite_0901 | ndp:aLangue | ndp:EN |
| 8 | ndp:Visite_0901 | ndp:aLieu | ndp:NotreDame |
| 9 | ndp:Emma_Brown | rdf:type | ndp:Touriste |
| 10 | ndp:Emma_Brown | ndp:participe | ndp:Visite_0901 |
| 11 | ndp:Emma_Brown | ndp:connaîtLangue | ndp:EN |
| 12 | ndp:Emma_Brown | ndp:connaîtLangue | ndp:ES |
| 13 | ndp:Alice_Martin | rdf:type | ndp:Visiteur |
| 14 | ndp:Alice_Martin | ndp:réserve | ndp:VisiteLibre_0901 |
| 15 | ndp:Alice_Martin | ndp:connaîtLangue | ndp:FR |
| 16 | ndp:VisiteLibre_0901 | rdf:type | ndp:VisiteLibre |
| 17 | ndp:VisiteLibre_0901 | ndp:aDate | "2025-01-09T11:00:00"^^xsd:dateTime |
| 18 | ndp:FR, ndp:EN, ndp:ES | rdf:type | ndp:Langue (3 triplets) |

**Ce que le corrigé officiel oublie** : la langue de la visite (« en anglais », triplet 7) et le lieu (Notre-Dame, triplet 8), pourtant dans le texte. Il écrit aussi la date sans type : mets `^^xsd:dateTime`.

**Ce qu'il ne faut pas faire** : « Jean Dupont » en sujet avec un espace. Une URI n'a pas d'espace : `ndp:Jean_Dupont`. Si tu veux garder le nom affiché, ajoute `ndp:Jean_Dupont ndp:nom "Jean Dupont"`, le texte dit bien « un guide nommé Jean Dupont ».

« Alice connaît **uniquement** le français » : en RDF (monde ouvert), un triplet ne dit pas « uniquement ». On ne peut l'exprimer qu'en OWL (restriction `connaîtLangue only {FR}` sur un individu, ou une cardinalité). Une ligne sur la copie suffit.

**Graphe** : ellipses pour les individus et les classes, rectangles pour les deux dates. Jean au centre gauche avec deux flèches maîtriseLangue (FR, EN) et organise vers Visite_0901 ; Emma à droite avec participe vers la même visite et connaîtLangue vers EN et ES ; Alice en bas avec réserve vers VisiteLibre_0901 et connaîtLangue vers FR. Les nœuds FR, EN, ES sont partagés : ne les dessine qu'une fois.

</details>

## Énoncé (exercice 2)

On donne ce fichier RDF incomplet :

```xml
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"
         xmlns="http://www.exemple.org/NDP#">
  <rdf:Description rdf:about="http://www.exemple.org/NDP#Emma_Brown">
    <rdf:type rdf:resource="http://www.exemple.org/NDP#Touriste"/>
    <connaîtLangue rdf:resource="http://www.exemple.org/NDP#EN"/>
    <reserve rdf:resource="http://www.exemple.org/NDP#Visite0901"/>
  </rdf:Description>
  <rdf:Description rdf:about="http://www.exemple.org/NDP#Jean_Dupont">
    <rdf:type rdf:resource="http://www.exemple.org/NDP#Guide"/>
    <maîtriseLangue rdf:resource="http://www.exemple.org/NDP#FR"/>
    <maîtriseLangue rdf:resource="http://www.exemple.org/NDP#EN"/>
    <organise rdf:resource="http://www.exemple.org/NDP#Visite0901"/>
  </rdf:Description>
  <rdf:Description rdf:about="http://www.exemple.org/NDP# Visite0901">
    <rdf:type rdf:resource="http://www.exemple.org/NDP#VisiteGuidée"/>
  </rdf:Description>
  <!-- Définition des classes -->
  <!-- Définition des propriétés -->
</rdf:RDF>
```

(1) Complétez la définition des classes et des propriétés avec les vocabulaires RDFS. (2) Modifiez le graphe RDF dans ce sens.

<details class="corr"><summary>Voir la correction</summary>

**Le corrigé officiel** déclare cinq classes et quatre propriétés, avec `reserve` et `connaîtLangue` de domaine **Touriste**, et `reserve` de range **VisiteGuidée**. Le problème : Alice (une Visiteur) réserve une VisiteLibre et connaît le français. RDFS en **déduit** qu'Alice est une Touriste et que VisiteLibre_0901 est une VisiteGuidée. Et `organise` a pour range `Visite`, une classe jamais déclarée.

**Version correcte** : une classe mère pour les visites et une pour les visiteurs.

```xml
<!-- Définition des classes -->
<rdfs:Class rdf:about="http://www.exemple.org/NDP#Guide"/>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#Visiteur"/>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#Touriste">
  <rdfs:subClassOf rdf:resource="http://www.exemple.org/NDP#Visiteur"/>
</rdfs:Class>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#Visite"/>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#VisiteGuidée">
  <rdfs:subClassOf rdf:resource="http://www.exemple.org/NDP#Visite"/>
</rdfs:Class>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#VisiteLibre">
  <rdfs:subClassOf rdf:resource="http://www.exemple.org/NDP#Visite"/>
</rdfs:Class>
<rdfs:Class rdf:about="http://www.exemple.org/NDP#Langue"/>

<!-- Définition des propriétés -->
<rdf:Property rdf:about="http://www.exemple.org/NDP#organise">
  <rdfs:domain rdf:resource="http://www.exemple.org/NDP#Guide"/>
  <rdfs:range rdf:resource="http://www.exemple.org/NDP#VisiteGuidée"/>
</rdf:Property>
<rdf:Property rdf:about="http://www.exemple.org/NDP#reserve">
  <rdfs:domain rdf:resource="http://www.exemple.org/NDP#Visiteur"/>
  <rdfs:range rdf:resource="http://www.exemple.org/NDP#Visite"/>
</rdf:Property>
<rdf:Property rdf:about="http://www.exemple.org/NDP#connaîtLangue">
  <rdfs:domain rdf:resource="http://www.exemple.org/NDP#Visiteur"/>
  <rdfs:range rdf:resource="http://www.exemple.org/NDP#Langue"/>
</rdf:Property>
<rdf:Property rdf:about="http://www.exemple.org/NDP#maîtriseLangue">
  <rdfs:domain rdf:resource="http://www.exemple.org/NDP#Guide"/>
  <rdfs:range rdf:resource="http://www.exemple.org/NDP#Langue"/>
</rdf:Property>
```

**Les fautes du fichier donné** (à signaler, une ligne chacune) :
- `"http://www.exemple.org/NDP# Visite0901"` contient une **espace** : ce n'est pas la même URI que `#Visite0901`. Le raisonnement ne relierait pas la visite organisée par Jean à son type.
- Emma `reserve` la visite alors que l'énoncé dit qu'elle y **participe**.
- Les langues `FR` et `EN` ne sont pas typées : avec le range `Langue` de connaîtLangue et maîtriseLangue, RDFS le déduira, mais on peut aussi les déclarer.

**(2) Graphe modifié** : ajoute les nœuds `rdfs:Class` et `rdf:Property` ; un arc `rdf:type` de chaque classe vers `rdfs:Class` et de chaque propriété vers `rdf:Property` ; les arcs `rdfs:subClassOf` (Touriste → Visiteur, VisiteGuidée → Visite, VisiteLibre → Visite) ; et pour chaque propriété un arc `rdfs:domain` et un arc `rdfs:range` vers ses classes.

</details>
