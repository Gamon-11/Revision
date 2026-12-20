# Ex 3 : classes, propriétés et signatures

« Quelles sont les classes, les propriétés et les instances ? Donnez la signature de chaque propriété » : TD3, TD4, TD6, A22 (2 points). La méthode : les **noms communs** deviennent des classes, les **noms propres** des instances, les **verbes** des propriétés d'objet, les **valeurs** (nom, date, nombre) des propriétés de données.

## 1 · Le concours annuel (TD3, exercice 3)

> Une association organise chaque année un événement pour élire le meilleur participant dans une catégorie donnée. L'événement de chaque année implique des concurrents (participants) pour chaque catégorie : le concurrent 1 nommé « Participant 1 » appartient à l'équipe 1, le concurrent 2 nommé « Participant 2 » à l'équipe 2, le concurrent 3 nommé « Participant 3 » à l'équipe 3. Le classement final est « Participant 1 », « Participant 3 », « Participant 2 ».

1. Quelles sont les classes et les propriétés ? 2. Donnez la signature de chaque propriété. 3. Comment représenter le classement ? 4. Donnez un exemple d'utilisation (FIFA, Cannes…).

<details class="corr"><summary>Voir la correction</summary>

**1. Classes** : Association, Événement, Catégorie, Participant (Concurrent), Équipe.

**Propriétés** et **2. signatures** (corrigé Moodle, complété) :

| Propriété | Domaine | Co-domaine |
| --- | --- | --- |
| organise | Association | Événement |
| aPourCategorie | Événement | Catégorie |
| aConcurrent | Événement | liste de Participants (rdf:Bag) |
| resultat | Événement | liste **ordonnée** de Participants (rdf:Seq) |
| appartientA | Participant | Équipe |
| nom | Participant | xsd:string |
| dateEvenement | Événement | xsd:date |
| butEvenement | Événement | xsd:string |

**3. Le classement** : l'ordre compte, donc **rdf:Seq** (`rdf:_1`, `rdf:_2`, `rdf:_3`). Les concurrents sans ordre : **rdf:Bag**. En OWL, ces conteneurs n'existent pas : on utilise **OWLList** (`owllist:hasContents`, `owllist:hasNext`), comme au TD4 et au TD7 (Ballon d'Or).

```
ex:Evt2022  ex:resultat  _:s .
_:s  rdf:type  rdf:Seq .
_:s  rdf:_1  ex:Participant1 .
_:s  rdf:_2  ex:Participant3 .
_:s  rdf:_3  ex:Participant2 .
```

**4. Exemple** (corrigé Moodle) : FIFA instance d'Association ; Messi, Mbappé, Benzema instances de Participant ; Événement 2022 ; PSG, Real Madrid instances d'Équipe ; Football instance de Catégorie.

</details>

## 2 · Le 100 m dos aux JO 2024 (TD4)

> Le CIO, créé par Pierre de Coubertin en 1894, organise les Jeux olympiques tous les quatre ans. Pour l'édition 2024, Paris a accueilli toutes les nations, qui s'affrontent dans des disciplines. La natation propose des épreuves à La Défense Arena, dont le 100 m dos féminin et masculin. Huit nageurs et huit nageuses, chacun représentant l'équipe de son pays. Résultats masculins : Ceccon (or), Xu (argent), Murphy (bronze).

Donnez classes, propriétés (avec signature) et instances. Combien d'instances de Personne ?

<details class="corr"><summary>Voir la correction</summary>

**Classes** : Organisation, Personne, Athlète (⊑ Personne), Événement, ÉvénementSportif, Édition, Ville, Nation, DisciplineSportive, Épreuve, Équipe, Lieu (ou Stade).

| Propriété | Domaine | Co-domaine |
| --- | --- | --- |
| aCree | Personne | Organisation |
| organise | Organisation | Événement |
| aPourEdition | Événement | Édition |
| accueille (lieuÉvénement) | Ville | Édition |
| participe | Nation | Édition |
| propose | DisciplineSportive | Épreuve |
| seDerouleA | Épreuve | Lieu |
| represente | Athlète | Équipe |
| aPartieDe | Équipe | Nation |
| aConcurrent | Épreuve | liste d'Athlètes |
| resultat | Épreuve | liste ordonnée d'Athlètes |
| nom | Personne | xsd:string |
| genre | Athlète | xsd:string |
| anneeCreation | Organisation | xsd:gYear |

**Instances** : CIO (Organisation), Pierre de Coubertin (Personne), Jeux olympiques (Événement), JO 2024 (Édition), Paris (Ville), Natation (Discipline), 100 m dos F et 100 m dos M (Épreuve), La Défense Arena (Lieu), 16 athlètes, les nations et les équipes.

**Personne** : 17 instances si Athlète ⊑ Personne (16 athlètes + Coubertin), 1 sinon. C'est la question que Maxime s'est posée dans ses notes : déclare Athlète sous-classe de Personne, c'est plus juste et ça permet de donner `nom` à Personne une seule fois.

Astuce des notes de Jean : une fois qu'on a mis des individus dedans, « ce n'est plus une ontologie, c'est une base de connaissances ».

</details>

## 3 · La recette du macaron (A22, questions a et b, 2 points)

> Un macaron est divisé en deux parties : la garniture et la coquille. Chacune a ses propres ingrédients. Coque : 200 g de poudre d'amande, 200 g de sucre glace, 200 g de sucre en poudre, 150 g de blancs d'œufs, 50 ml d'eau, colorant (poudre, en grammes). Garniture : 10 g de beurre, 150 g de chocolat, 75 ml de crème, arôme (liquide, en millilitres), colorant. Il existe deux types de sucre distincts : le sucre en poudre et le sucre glace.

a) Donnez les classes et les propriétés. b) Donnez la signature de chaque propriété.

<details class="corr"><summary>Voir la correction</summary>

**a) Classes**
- Macaron (⊑ dbc:Desserts), Coque, Garniture, Ingrédients ;
- sous-classes d'Ingrédients : PoudreAmande, Sucre, BlancsOeufs, Eau, Colorant, Beurre, Chocolat, Crème, Arôme ;
- sous-classes de Sucre : SucreGlace et SucreEnPoudre, **disjointes** (« deux types distincts »).

**Propriétés** : d'objet `a_une_coque`, `a_une_garniture`, `a_un_ingrédient` ; de données `dbo:weight`, `dbo:volume`.

**b) Signatures**

| Propriété | Domaine | Co-domaine |
| --- | --- | --- |
| m:a_une_coque | m:Macaron | m:Coque |
| m:a_une_garniture | m:Macaron | m:Garniture |
| m:a_un_ingrédient | m:Macaron **ou** m:Coque **ou** m:Garniture | m:Ingrédients |
| dbo:weight | m:Ingrédients | xsd:double |
| dbo:volume | m:Ingrédients | xsd:double |

Les grammes vont dans `weight`, les millilitres dans `volume` (eau, crème, arôme).

**Le piège du domaine** de `a_un_ingrédient` : trois `rdfs:domain` séparés voudraient dire « Macaron **et** Coque **et** Garniture à la fois ». Il faut un domaine en **union** (`owl:unionOf`) : c'est le nœud en pointillés du graphe de la question d. La suite est dans [A22 question 1](/fiche.html?src=%2Fai11%2Fowl%2Fexercices%2Fow04-macaron-a22.md).

</details>

## 4 · À toi : la médiathèque

> La médiathèque de Compiègne prête des livres et des DVD à ses adhérents. Chaque adhérent a un numéro de carte et une date d'inscription. Un prêt concerne un document, un adhérent, et a une date de retour.

Classes, propriétés, signatures. Que faire du « prêt » ?

<details class="corr"><summary>Voir la correction</summary>

Classes : Médiathèque, Document, Livre ⊑ Document, DVD ⊑ Document, Adhérent, **Prêt**.

| Propriété | Domaine | Co-domaine |
| --- | --- | --- |
| prete | Médiathèque | Prêt |
| concerneDocument | Prêt | Document |
| emprunteur | Prêt | Adhérent |
| dateRetour | Prêt | xsd:date |
| numeroCarte | Adhérent | xsd:string |
| dateInscription | Adhérent | xsd:date |

Le prêt relie trois choses et porte une date : on en fait une **classe** (relation n-aire réifiée en classe), plutôt qu'une propriété `emprunte(Adhérent, Document)` qui ne pourrait pas porter la date. C'est la même idée que la réification, en plus simple à interroger.

Instance : Compiègne n'est pas une classe ; « la médiathèque de Compiègne » est une instance de Médiathèque.

</details>
