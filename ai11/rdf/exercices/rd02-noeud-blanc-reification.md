# Ex 2 : nœud blanc et réification

Deux outils pour ce que les triplets simples ne savent pas dire : un individu dont on ne connaît pas le nom (nœud blanc), et une affirmation sur une affirmation (réification). Exercices du TD3, plus deux à toi.

## 1 · « Pierre possède une voiture rouge » (TD3)

Proposez les triplets, le graphe et le RDF/XML.

<details class="corr"><summary>Voir la correction</summary>

La voiture n'a pas de nom : c'est un **nœud blanc**. On ne peut pas écrire `ex:Pierre ex:possede ex:VoitureRouge` (on inventerait un individu) ni `ex:Pierre ex:possede "voiture rouge"` (un littéral ne peut pas avoir de propriétés).

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Pierre | ex:possede | _:v |
| _:v | rdf:type | ex:Voiture |
| _:v | ex:aPourCouleur | "rouge" |

Graphe : Pierre → (petit cercle vide) par `possede` ; le cercle → Voiture par `rdf:type` ; le cercle → rectangle « rouge » par `aPourCouleur`.

RDF/XML, avec `rdf:parseType="Resource"` qui crée le nœud blanc :

```xml
<rdf:Description rdf:about="http://www.exemple.org/td#Pierre">
  <ex:possede rdf:parseType="Resource">
    <rdf:type rdf:resource="http://www.exemple.org/td#Voiture"/>
    <ex:aPourCouleur>rouge</ex:aPourCouleur>
  </ex:possede>
</rdf:Description>
```

Variante équivalente (corrigé Moodle) : une `<rdf:Description>` sans `rdf:about` imbriquée dans `<ex:possede>`. Une Description sans URI est un nœud blanc.

On peut aussi faire de « rouge » une ressource `ex:Rouge` (si l'on veut décrire la couleur ailleurs). Les deux sont acceptés, choisis et reste cohérent.

</details>

## 2 · « Jean croit que Pascale veut le voir » (TD3)

Représentez la phrase par un graphe RDF.

<details class="corr"><summary>Voir la correction</summary>

Deux affirmations imbriquées : Jean croit [Pascale veut [Pascale voir Jean]]. « Le » désigne Jean. Chaque affirmation dont on parle devient une ressource de type `rdf:Statement` : **réification**.

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:Jean | ex:croit | _:x |
| _:x | rdf:type | rdf:Statement |
| _:x | rdf:subject | ex:Pascale |
| _:x | rdf:predicate | ex:veut |
| _:x | rdf:object | _:y |
| _:y | rdf:type | rdf:Statement |
| _:y | rdf:subject | ex:Pascale |
| _:y | rdf:predicate | ex:voir |
| _:y | rdf:object | ex:Jean |

C'est exactement la version des notes de Maxime. Graphe : Jean → x (croit) ; x → Statement, Pascale, veut, y par les quatre arcs rdf:type, rdf:subject, rdf:predicate, rdf:object ; y → Statement, Pascale, voir, Jean. Il y a un **cycle** (Jean apparaît au début et à la fin) : c'est normal.

**Le piège** : écrire `ex:Pascale ex:veut ex:voir` ou `ex:Pascale ex:veutVoir ex:Jean` affirme que Pascale veut voir Jean, alors que c'est seulement ce que **Jean croit**. La réification n'affirme pas le triplet décrit.

Remarque : `ex:veut` et `ex:voir` sont ici des **objets** de `rdf:predicate`, ce sont bien des URI de propriétés.

</details>

## 3 · La réification en RDF/XML

Écrivez en RDF/XML l'affirmation x de la question 2 (Pascale veut y), y étant laissée de côté sous l'identifiant `#y`.

<details class="corr"><summary>Voir la correction</summary>

```xml
<rdf:Description rdf:about="http://www.exemple.org/td#Jean">
  <ex:croit rdf:resource="http://www.exemple.org/td#x"/>
</rdf:Description>

<rdf:Statement rdf:about="http://www.exemple.org/td#x">
  <rdf:subject rdf:resource="http://www.exemple.org/td#Pascale"/>
  <rdf:predicate rdf:resource="http://www.exemple.org/td#veut"/>
  <rdf:object rdf:resource="http://www.exemple.org/td#y"/>
</rdf:Statement>
```

`<rdf:Statement rdf:about="…">` est le raccourci de `<rdf:Description rdf:about="…"><rdf:type rdf:resource="…#Statement"/>`. Ici on a donné une URI à x pour pouvoir y faire référence ; un nœud blanc avec `rdf:nodeID="x"` marche aussi.

</details>

## 4 · À toi : la source d'une information

> D'après Le Monde, Paris a accueilli les Jeux olympiques en 2024.

Donnez les triplets. Faut-il réifier ?

<details class="corr"><summary>Voir la correction</summary>

Oui : « d'après Le Monde » porte sur l'affirmation, pas sur Paris.

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| ex:LeMonde | ex:affirme | _:s |
| _:s | rdf:type | rdf:Statement |
| _:s | rdf:subject | ex:Paris |
| _:s | rdf:predicate | ex:aAccueilli |
| _:s | rdf:object | ex:JO2024 |

« en 2024 » : soit dans le nom de l'individu `ex:JO2024` (l'édition 2024), soit `_:s ex:enAnnee "2024"^^xsd:gYear` si la date qualifie l'accueil. Les deux se défendent ; la première est plus simple et ne perd rien.

</details>

## 5 · À toi : nœud blanc ou réification ?

Pour chaque phrase, dis s'il faut un triplet simple, un nœud blanc ou une réification.

1. « Alice a un chat. »
2. « Alice a acheté son chat en 2020. »
3. « Bob pense qu'Alice a un chat. »
4. « Alice habite à Lyon. »

<details class="corr"><summary>Voir la correction</summary>

1. **Nœud blanc** : `ex:Alice ex:possede _:c . _:c rdf:type ex:Chat .` (chat sans nom).
2. **Réification** (ou nœud blanc n-aire) : la date qualifie l'achat. `_:a rdf:subject ex:Alice ; rdf:predicate ex:achete ; rdf:object _:c ; ex:date "2020"^^xsd:gYear`. Variante n-aire acceptée : un nœud `_:achat` avec `ex:acheteur`, `ex:objet`, `ex:date`.
3. **Réification** : c'est une croyance de Bob, le triplet n'est pas affirmé.
4. **Triplet simple** : `ex:Alice ex:habiteA ex:Lyon`.

</details>
