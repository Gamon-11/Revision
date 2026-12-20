# Ex 5 : la ligue de football et le raisonneur (TD6)

Le TD6 (TD5 sur Moodle) sur le fichier `ligue.owl`. C'est le meilleur entraînement aux questions « lire une ontologie » et « que conclut le raisonneur », qui suivent la logique de A22 et A23. J'ai relu le fichier `ligue.owl` du TD : les réponses ci-dessous sont celles du fichier, pas seulement du corrigé.

## Énoncé

> La ligue est le championnat annuel de football d'une nation. Elle se déroule sur plusieurs journées où chaque équipe rencontre deux fois chacune des autres (aller et retour), une fois comme équipe locale, une fois comme visiteuse. Chaque journée porte un code unique dans sa ligue, chaque match un code unique dans sa journée. Un match programmé devient un match joué lorsqu'il a eu lieu : il a alors une date et un score (buts à domicile et à l'extérieur). Chaque match est arbitré par un arbitre.

Le contenu de `ligue.owl`, en Manchester :

```
ObjectProperty: AppartientA   Domain: Journée  Range: Ligue
ObjectProperty: ArbitréPar    Domain: Match    Range: Arbitre
ObjectProperty: De            Domain: Ligue    Range: Nation
ObjectProperty: EquipeVisiteuse Domain: Match  Range: Équipe
ObjectProperty: ÉquipeLocale  Domain: Match    Range: Équipe
ObjectProperty: JouéDans      Domain: Match    Range: Journée
DataProperty: Année           Domain: Ligue    Range: xsd:positiveInteger
DataProperty: ButsDomicile    Domain: MatchJoué Range: xsd:nonNegativeInteger
DataProperty: ButsVisiteuse   Domain: MatchJoué Range: xsd:nonNegativeInteger
DataProperty: Code  Characteristics: Functional  Domain: Journée  Range: xsd:positiveInteger
DataProperty: JouéLe          Domain: MatchJoué Range: xsd:date

Class: Journée   SubClassOf: AppartientA exactly 1 Ligue, Code exactly 1 xsd:positiveInteger
Class: Ligue     SubClassOf: De exactly 1 Nation, Année exactly 1 xsd:positiveInteger
Class: Match     SubClassOf: ArbitréPar some Arbitre, EquipeVisiteuse exactly 1 Équipe,
                             JouéDans exactly 1 Journée, ÉquipeLocale exactly 1 Équipe,
                             Code exactly 1 xsd:positiveInteger
Class: MatchJoué SubClassOf: Match, ButsDomicile some xsd:nonNegativeInteger,
                             JouéLe exactly 1 xsd:date
Class: Arbitre, Nation, Équipe
```

## 1 · Classes, propriétés, types de données

1. Quelles sont les classes, les propriétés (d'objet et de données) et les types de données ?
2. Donnez la signature de chaque propriété.

<details class="corr"><summary>Voir la correction</summary>

**Classes** (7) : Ligue, Nation, Journée, Match, MatchJoué, Équipe, Arbitre.

**Propriétés d'objet** (6) et signature : AppartientA(Journée, Ligue), De(Ligue, Nation), JouéDans(Match, Journée), ÉquipeLocale(Match, Équipe), EquipeVisiteuse(Match, Équipe), ArbitréPar(Match, Arbitre).

**Propriétés de données** (5) : Année(Ligue, xsd:positiveInteger), Code(Journée, xsd:positiveInteger), JouéLe(MatchJoué, xsd:date), ButsDomicile(MatchJoué, xsd:nonNegativeInteger), ButsVisiteuse(MatchJoué, xsd:nonNegativeInteger).

**Types de données** : xsd:positiveInteger, xsd:nonNegativeInteger, xsd:date.

Remarque : le corrigé Moodle écrit `Code (Journée/Match, …)`, mais **dans le fichier, le domaine de Code est seulement Journée**. Voir la question 5, c'est le piège du TD.

Remarque : « match programmé », « aller », « retour », « score » de l'énoncé ne sont pas des classes du fichier. Le score est représenté par les deux propriétés de buts.

</details>

## 2 · Le tableau des restrictions

Complétez le tableau (classe / relation, type, énoncé en français). Les trois premières lignes sont données : Ligue (classe), MatchJoué SubClassOf Match (sous-classe, « un match joué est un match »), Match SubClassOf EquipeVisiteuse only Équipe (restriction universelle).

<details class="corr"><summary>Voir la correction</summary>

| Classe / relation | Type | Énoncé |
| --- | --- | --- |
| Journée SubClassOf AppartientA exactly 1 Ligue | cardinalité qualifiée exacte, propriété d'objet | une journée appartient à exactement une ligue |
| Journée SubClassOf Code exactly 1 xsd:positiveInteger | cardinalité exacte, propriété de données | une journée a exactement un code (entier positif) |
| Ligue SubClassOf De exactly 1 Nation | cardinalité exacte, objet | une ligue est celle d'exactement une nation |
| Ligue SubClassOf Année exactly 1 xsd:positiveInteger | cardinalité exacte, données | une ligue a exactement une année |
| Match SubClassOf ArbitréPar some Arbitre | restriction **existentielle** (∃) | tout match est arbitré par **au moins** un arbitre |
| Match SubClassOf EquipeVisiteuse exactly 1 Équipe | cardinalité exacte, objet | un match a exactement une équipe visiteuse |
| Match SubClassOf ÉquipeLocale exactly 1 Équipe | cardinalité exacte, objet | un match a exactement une équipe locale |
| Match SubClassOf JouéDans exactly 1 Journée | cardinalité exacte, objet | un match se joue dans exactement une journée |
| Match SubClassOf Code exactly 1 xsd:positiveInteger | cardinalité exacte, données | un match a exactement un code |
| MatchJoué SubClassOf ButsDomicile some xsd:nonNegativeInteger | existentielle, données | un match joué a au moins une valeur de buts à domicile |
| MatchJoué SubClassOf JouéLe exactly 1 xsd:date | cardinalité exacte, données | un match joué a exactement une date |
| Code : Functional | caractéristique de propriété | une entité a au plus un code |

Ce que le fichier **ne dit pas** (à remarquer) : rien sur ButsVisiteuse (alors que ButsDomicile a une restriction) ; « arbitré par **un** arbitre » est traduit par `some` (au moins un) et non `exactly 1` ; l'énoncé donné en exemple (`only Équipe`) n'est pas dans le fichier, qui a `exactly 1 Équipe` ; rien n'empêche l'équipe locale d'être aussi la visiteuse.

</details>

## 3 · Pourquoi Code est fonctionnelle

Expliquez pourquoi Code doit être fonctionnelle. Que se passe-t-il si on donne deux codes différents à un même match ?

<details class="corr"><summary>Voir la correction</summary>

Un code **identifie** une journée dans sa ligue (et un match dans sa journée) : une journée ne peut pas en avoir deux, sinon on ne saurait plus la désigner. Fonctionnelle = au plus une valeur par sujet.

Deux codes différents (`Code 1` et `Code 2`) : ce sont deux **littéraux distincts**, ils ne peuvent pas être « le même » : le raisonneur signale une **incohérence**. (Pour une propriété d'objet, il aurait conclu que les deux valeurs sont le même individu.)

Remarque : fonctionnelle dit « au plus un » ; la restriction `Code exactly 1` dit en plus « au moins un ». Les deux sont présentes dans le fichier, la fonctionnalité est donc redondante pour Journée et Match.

</details>

## 4 · Triplets d'une restriction

Donnez les triplets RDF qui encodent « Match SubClassOf EquipeVisiteuse only Équipe ». Quel rôle joue le nœud blanc ?

<details class="corr"><summary>Voir la correction</summary>

```
L:Match  rdfs:subClassOf     _:r .
_:r      rdf:type            owl:Restriction .
_:r      owl:onProperty      L:EquipeVisiteuse .
_:r      owl:allValuesFrom   L:Équipe .
```

Le nœud blanc `_:r` est une **classe anonyme** : l'ensemble des individus dont toutes les équipes visiteuses sont des équipes. Elle n'a pas de nom parce qu'on ne s'en sert qu'ici ; Match en est déclarée sous-classe. Pour `exactly 1 Équipe` (ce qu'il y a dans le fichier), on remplace la dernière ligne par `_:r owl:qualifiedCardinality "1"^^xsd:nonNegativeInteger . _:r owl:onClass L:Équipe .`

</details>

## 5 · Ce que conclut HermiT

a) L'ontologie est-elle cohérente ? Quelle hiérarchie est inférée ?
b) On crée m1 de type Match avec deux codes différents. Résultat ?
c) On crée m2 de type Match avec deux équipes visiteuses e1 et e2. Incohérence ? Et si e1 et e2 sont déclarés différents ?
d) Que vérifie le validateur RDF du W3C, et que ne vérifie-t-il pas ?

<details class="corr"><summary>Voir la correction</summary>

**a)** Elle est **cohérente**. Mais la hiérarchie inférée contient une surprise : **Match ⊑ Journée** (et donc MatchJoué ⊑ Journée). Pourquoi : tout Match a exactement un Code (restriction), et le **domaine** de Code est Journée. Le domaine est une règle d'inférence : tout ce qui a un code est une journée. Donc tout match est une journée, et hérite de « AppartientA exactly 1 Ligue ». Correction : `Domain: Journée or Match`, ou pas de domaine sur Code.

C'est exactement la leçon « domain et range infèrent, ils ne vérifient pas », sur un vrai fichier du cours.

**b)** **Incohérence** : Code est fonctionnelle (et `exactly 1`), deux littéraux différents ne peuvent pas être égaux. Protégé affiche l'ontologie comme inconsistante, avec l'explication.

**c)** **Pas d'incohérence** au départ : OWL n'a pas l'hypothèse du nom unique. Avec `EquipeVisiteuse exactly 1`, le raisonneur conclut que **e1 et e2 sont le même individu** (`e1 sameAs e2`). Si l'on déclare `DifferentIndividuals: e1, e2`, alors deux équipes visiteuses distinctes contredisent `exactly 1` : **incohérence**.

**d)** Le validateur vérifie la **syntaxe** RDF/XML (le fichier est bien formé) et affiche les **triplets** et le **graphe**. Il ne vérifie **pas** la sémantique OWL : ni la cohérence logique, ni les cardinalités, ni le respect des domaines. C'est le travail du raisonneur.

</details>

## 6 · À toi : SWRL et SPARQL sur la ligue

1. Écrivez une règle SWRL : « un match dont l'équipe locale a marqué plus de buts que la visiteuse est une victoire à domicile ».
2. Écrivez une requête SPARQL qui liste les matchs joués avec leur date, du plus récent au plus ancien.

<details class="corr"><summary>Voir la correction</summary>

```
MatchJoué(?m) ^ ButsDomicile(?m, ?d) ^ ButsVisiteuse(?m, ?v)
  ^ swrlb:greaterThan(?d, ?v) -> VictoireDomicile(?m)
```

```sparql
PREFIX ligue: <http://www.ligue1.fr/terms#>
SELECT ?match ?date
WHERE {
  ?match a ligue:MatchJoué ;
         ligue:JouéLe ?date .
}
ORDER BY DESC(?date)
```

</details>
