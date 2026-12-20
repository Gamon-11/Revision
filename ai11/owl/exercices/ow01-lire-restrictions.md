# Ex 1 : que représentent ces classes ?

La question la plus ancienne de l'UV (A18, A19, A21, A23) : on donne du RDF/XML OWL, tu dis ce qu'il représente. Méthode : traduis chaque bloc en Manchester, puis en une phrase française, puis **donne le nom** du concept quand il y en a un (Mère, Personne, Homme).

## 1 · A18, question 10

```xml
<owl:Class rdf:ID="Humain">
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="#aPourPere"/>
      <owl:cardinality rdf:datatype="&xsd;nonNegativeInteger">1</owl:cardinality>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
<owl:Class rdf:ID="Ville">
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="#seTrouveEn"/>
      <owl:cardinality rdf:datatype="&xsd;nonNegativeInteger">1</owl:cardinality>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
<owl:Class rdf:ID="Homme"><rdfs:subClassOf rdf:resource="#Humain"/></owl:Class>
<owl:Class rdf:ID="Pays"/>
<owl:ObjectProperty rdf:ID="habiteA">
  <rdfs:domain rdf:resource="#Humain"/><rdfs:range rdf:resource="#Ville"/>
</owl:ObjectProperty>
<owl:ObjectProperty rdf:ID="aPourPere">
  <rdfs:domain rdf:resource="#Humain"/><rdfs:range rdf:resource="#Homme"/>
</owl:ObjectProperty>
<owl:ObjectProperty rdf:ID="seTrouveEn">
  <rdfs:domain rdf:resource="#Ville"/><rdfs:range rdf:resource="#Pays"/>
</owl:ObjectProperty>
<owl:ObjectProperty rdf:ID="aUnLienDeFraternite">
  <rdf:type rdf:resource="&owl;SymmetricProperty"/>
  <rdfs:domain rdf:resource="#Humain"/><rdfs:range rdf:resource="#Humain"/>
</owl:ObjectProperty>
```

<details class="corr"><summary>Voir la correction</summary>

Une petite ontologie de la **famille et du lieu de vie** :

| Déclaration | Manchester | En français |
| --- | --- | --- |
| Humain | `Humain SubClassOf aPourPere exactly 1` | tout humain a **exactement un père** |
| Ville | `Ville SubClassOf seTrouveEn exactly 1` | toute ville se trouve dans **exactement un** pays |
| Homme | `Homme SubClassOf Humain` | un homme est un humain |
| Pays | `Class: Pays` | une classe sans contrainte |
| habiteA | domain Humain, range Ville | un humain habite dans une ville |
| aPourPere | domain Humain, range Homme | le père d'un humain est un homme |
| seTrouveEn | domain Ville, range Pays | une ville se trouve dans un pays |
| aUnLienDeFraternite | Symmetric, Humain → Humain | si A est frère/sœur de B, B l'est de A |

Remarques qui valent le 2e point :
- la cardinalité est **non qualifiée** : « exactement une valeur de aPourPere », c'est le range qui dit que ce père est un Homme ;
- avec Homme ⊑ Humain et Humain ⊑ aPourPere exactly 1, tout père a lui-même un père : la chaîne est infinie, ce qui est cohérent en monde ouvert ;
- `aPourPere` aurait pu être déclarée **fonctionnelle** (au plus un père), la cardinalité exactement 1 dit en plus qu'il y en a un ;
- `aUnLienDeFraternite` est bien symétrique car domaine = range.

</details>

## 2 · A19 et A21 : WWW, XXX, YYY, ZZZ

A19 (en anglais) :

```xml
<owl:Class rdf:ID="WWW">
  <rdfs:subClassOf rdf:resource="#Woman"/>
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="#hasChild"/>
      <owl:someValuesFrom rdf:resource="#Person"/>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
<owl:Class rdf:ID="XXX">
  <rdfs:subClassOf rdf:resource="#Person"/>
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="#hasParent"/>
      <owl:hasValue rdf:resource="#MARRY"/>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
<owl:Class rdf:ID="YYY">
  <owl:unionOf rdf:parseType="Collection">
    <owl:Class rdf:about="#Woman"/><owl:Class rdf:about="#Man"/>
  </owl:unionOf>
</owl:Class>
<owl:Class rdf:ID="ZZZ">
  <owl:intersectionOf rdf:parseType="Collection">
    <owl:Class rdf:about="#Person"/><owl:Class rdf:about="#Male"/>
  </owl:intersectionOf>
</owl:Class>
```

A21 (en français) : WWW pareil avec Femme / aEnfant / Personne ; **XXX ⊑ Personne et `aAnimal allValuesFrom Chien`** ; YYY = union de Homme et Femme ; ZZZ = intersection de Enseignant et Chercheur.

Que représentent ces classes ?

<details class="corr"><summary>Voir la correction</summary>

| Classe | Manchester | Ce que c'est |
| --- | --- | --- |
| WWW | `SubClassOf: Woman and hasChild some Person` | une **mère** : une femme qui a au moins un enfant |
| XXX (A19) | `SubClassOf: Person and hasParent value MARRY` | un **enfant de Marry** : une personne dont un parent est l'individu MARRY |
| XXX (A21) | `SubClassOf: Personne and aAnimal only Chien` | une personne dont **tous** les animaux sont des chiens |
| YYY | `EquivalentTo: Woman or Man` | une **personne** (humain) : homme ou femme |
| ZZZ (A19) | `EquivalentTo: Person and Male` | un **homme** (personne de sexe masculin) |
| ZZZ (A21) | `EquivalentTo: Enseignant and Chercheur` | un **enseignant-chercheur** |

Les points de précision attendus :
- **some** (∃) : au moins un enfant **qui est une personne** ; il peut en avoir d'autres.
- **hasValue** : la valeur est un **individu** précis (MARRY), pas une classe.
- **allValuesFrom** (∀), le piège de A21 : une personne **sans aucun animal** appartient aussi à XXX (monde ouvert, la condition est vraie à vide). XXX ne veut pas dire « propriétaire de chien ». Pour cela, il faudrait `aAnimal some Chien`.
- WWW et XXX utilisent `subClassOf` : conditions **nécessaires** seulement. Une femme qui a un enfant n'est pas automatiquement classée WWW par le raisonneur. YYY et ZZZ, définies directement par union / intersection, sont des **définitions** (équivalence).

</details>

## 3 · A23, exercice 2 (2,5 points) : décrivez dans vos mots

**1.**

```xml
<owl:ObjectProperty rdf:about="ex:situéEnRégion">
  <rdfs:subPropertyOf rdf:resource="owl:topObjectProperty"/>
  <rdfs:domain>
    <owl:Class>
      <owl:unionOf rdf:parseType="Collection">
        <rdf:Description rdf:about="ex:Montagne"/>
        <rdf:Description rdf:about="ex:Ville"/>
      </owl:unionOf>
    </owl:Class>
  </rdfs:domain>
  <rdfs:range rdf:resource="ex:Région"/>
</owl:ObjectProperty>
```

**2.**

```xml
<owl:Class rdf:about="ex:MontagneFrançaise">
  <owl:equivalentClass rdf:resource="ex:Montagne"/>
  <rdfs:subClassOf>
    <owl:Restriction>
      <owl:onProperty rdf:resource="ex:situéEnRégion"/>
      <owl:someValuesFrom rdf:resource="ex:RégionFrançaise"/>
    </owl:Restriction>
  </rdfs:subClassOf>
</owl:Class>
```

**3.**

```xml
<owl:Class rdf:ID="frere">
  <owl:equivalentClass>
    <owl:intersectionOf rdf:parseType="Collection">
      <owl:Class rdf:about="#homme"/>
      <owl:Restriction>
        <owl:onProperty rdf:resource="#frereSoeurDe"/>
        <owl:minCardinality>1</owl:minCardinality>
      </owl:Restriction>
    </owl:intersectionOf>
  </owl:equivalentClass>
</owl:Class>
<owl:ObjectProperty rdf:ID="frereSoeurDe">
  <rdf:type rdf:resource="owl:SymmetricProperty"/>
  <rdf:type rdf:resource="owl:TransitiveProperty"/>
  <rdfs:domain rdf:resource="#Personne"/>
  <rdfs:range rdf:resource="#Personne"/>
</owl:ObjectProperty>
```

**4.** `Enseignant` sous-classe de `EstAffecte cardinality 1`, avec `EstAffecte` de domaine Enseignant et range Departement.

**5.** `ÉquipeFootball` sous-classe de `AJoueur maxCardinality 11`, avec `AJoueur` de domaine ÉquipeFootball et range Joueur.

<details class="corr"><summary>Voir la correction</summary>

**1. situéEnRégion** : une propriété d'objet (sous-propriété de `topObjectProperty`, la propriété qui relie tout à tout : ça n'apporte rien) qui relie **une montagne ou une ville** (domaine en **union**) à **une région**. Tout ce qui est situé dans une région est inféré montagne ou ville. Manchester : `ObjectProperty: situéEnRégion Domain: Montagne or Ville Range: Région`.

**2. MontagneFrançaise** : intention : « une montagne française est une montagne située dans au moins une région française ». Mais la déclaration dit autre chose : `MontagneFrançaise EquivalentTo Montagne` rend les deux classes **égales**, donc le `SubClassOf situéEnRégion some RégionFrançaise` s'applique à **toutes les montagnes**. Le raisonneur conclut que l'Everest est dans une région française. La bonne écriture :

```
Class: MontagneFrançaise
    EquivalentTo: Montagne and (situéEnRégion some RégionFrançaise)
```

**3. frere** : un frère **est** (équivalence, donc définition) un homme qui a au moins un frère ou une sœur. `frereSoeurDe` relie deux personnes, elle est **symétrique** (si A est frère/sœur de B, B l'est de A) et **transitive** (les frères et sœurs de mes frères et sœurs sont les miens). Remarques : symétrique + transitive impose A frereSoeurDe A (on devient son propre frère) ; le fichier a une faute de syntaxe (`<owl:Class rdf:ID="frere"/>` fermée trop tôt, guillemet manquant dans `owl:SymmetricProperty`).

**4. Enseignant** : tout enseignant est affecté à **exactement un** département ; EstAffecte relie un enseignant à un département. Manchester : `Enseignant SubClassOf EstAffecte exactly 1 Departement` (le range donne le type, la cardinalité n'est pas qualifiée). EstAffecte pourrait aussi être fonctionnelle.

**5. ÉquipeFootball** : une équipe a **au plus 11** joueurs. Attention : ça n'impose pas d'en avoir 11, ni même un seul (une équipe vide satisfait `max 11`). Et la réalité (remplaçants) dépasse 11 : il faudrait parler de joueurs sur le terrain. En monde ouvert, le raisonneur ne détecte une 12e valeur que si les 12 joueurs sont déclarés tous différents.

</details>
