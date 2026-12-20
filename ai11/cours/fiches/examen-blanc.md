# Examen blanc AI11 (2 h)

Même format que A23 et A24, plus une partie plongements et RAG, comme annoncé pour le final. Sujet inédit. Mets-toi en conditions : **2 h**, ta fiche recto verso, deux copies (partie 1 d'un côté, parties 2 à 5 de l'autre). Corrige-toi ensuite avec le barème.

**Barème** : partie 1 : 5 pts · partie 2 : 4 pts · partie 3 : 4 pts · partie 4 : 5 pts · partie 5 : 2 pts.

---

## Partie 1 · Qu'avez-vous retenu du cours ? (5 points)

1. Donnez la pyramide des connaissances, la signification de chaque niveau, et un exemple pour chacun pris dans un festival de musique. (1,5 pt)
2. Selon Nonaka et Takeuchi, quels sont les modes de création des connaissances ? (1,5 pt)
3. Quels liens entretiennent RDF, RDFS et OWL ? À quoi servent-ils respectivement ? (1 pt)
4. Qu'est-ce qu'une ontologie ? Donnez la définition de Gruber et ses composants. (1 pt)

<details class="corr"><summary>Voir la correction</summary>

1. **Ackoff (1989)**. Données : faits bruts sans contexte (« 21:00 », « 35 »). Information : données mises en contexte, qui ont un sens (« le concert des Ondes commence à 21h, billet à 35 € »). Connaissance : information intégrée à l'expérience, qui permet d'agir (« les concerts de la Grande Scène finissent tard, je prévois le dernier train »). Sagesse : savoir quoi faire et pourquoi, juger (« programmer les têtes d'affiche tôt pour la sécurité »). 0,25 pt par niveau, 0,5 pt pour les exemples cohérents.
2. **SECI** (spirale tacite ↔ explicite) : **Socialisation** tacite → tacite (compagnonnage, observation) ; **Externalisation** tacite → explicite (écrire une procédure, une métaphore) ; **Combinaison** explicite → explicite (synthèse de documents, base de connaissances) ; **Internalisation** explicite → tacite (apprendre en faisant à partir d'un manuel). Citer la spirale et l'élargissement individu → groupe → organisation.
3. Pile du Web sémantique : RDF (triplets, graphe, **données**) en bas, RDFS au-dessus (**vocabulaire** : classes, propriétés, hiérarchies, domain, range), OWL au-dessus (**ontologies** expressives : restrictions, cardinalités, caractéristiques des propriétés, équivalences, raisonnement en logique de description). Chacun réutilise le précédent et s'écrit en RDF. Ne mélange pas RDFS et OWL dans la réponse.
4. Gruber (1993) : « spécification explicite d'une conceptualisation » (Borst : partagée, formelle). Composants : concepts (classes), relations (propriétés), axiomes et contraintes, instances. Utilité : partager un vocabulaire, raisonner, réutiliser, interopérer.

</details>

---

## Partie 2 · RDF / RDFS (4 points)

### Exercice 1 (2,5 pts)

> Le festival Rock en Oise 2025 a lieu à Compiègne le 14 juin 2025. Le groupe Les Ondes, composé de Léa Martin et Hugo Petit, y joue un concert à 21h sur la Grande Scène. Léa parle français et anglais. Tom Durand, un spectateur, a acheté un billet pour ce concert. L'organisatrice, Claire Roy, affirme que ce concert affichera complet.

1. Donnez au moins 14 triplets (préfixe `fest: <http://www.exemple.org/festival#>`). (1,5 pt)
2. Représentez l'affirmation de Claire Roy. (0,5 pt)
3. Dessinez le graphe. (0,5 pt)

### Exercice 2 (1,5 pt)

Donnez les triplets que l'on peut **inférer** :

```
fest:joueDans   rdfs:domain        fest:Artiste .
fest:joueDans   rdfs:range         fest:Concert .
fest:chanteDans rdfs:subPropertyOf fest:joueDans .
fest:Chanteur   rdfs:subClassOf    fest:Artiste .
fest:Artiste    rdfs:subClassOf    fest:Personne .
fest:Lea        rdf:type           fest:Chanteur .
fest:Lea        fest:chanteDans    fest:C21 .
fest:Hugo       fest:joueDans      fest:C21 .
```

<details class="corr"><summary>Voir la correction</summary>

**1.** Pas de subClassOf ici : c'est du RDF pur, on décrit les faits du texte et rien d'autre.

| Sujet | Prédicat | Objet |
| --- | --- | --- |
| fest:RockEnOise2025 | rdf:type | fest:Festival |
| fest:RockEnOise2025 | fest:aLieuA | fest:Compiegne |
| fest:RockEnOise2025 | fest:date | "2025-06-14"^^xsd:date |
| fest:Les_Ondes | rdf:type | fest:Groupe |
| fest:Les_Ondes | fest:aMembre | fest:Lea_Martin |
| fest:Les_Ondes | fest:aMembre | fest:Hugo_Petit |
| fest:C21 | rdf:type | fest:Concert |
| fest:C21 | fest:groupe | fest:Les_Ondes |
| fest:C21 | fest:faitPartieDe | fest:RockEnOise2025 |
| fest:C21 | fest:heure | "21:00:00"^^xsd:time |
| fest:C21 | fest:aLieuSur | fest:Grande_Scene |
| fest:Lea_Martin | fest:parle | fest:FR |
| fest:Lea_Martin | fest:parle | fest:EN |
| fest:Tom_Durand | rdf:type | fest:Spectateur |
| fest:Tom_Durand | fest:aBillet | fest:B001 |
| fest:B001 | fest:pourConcert | fest:C21 |
| fest:Claire_Roy | rdf:type | fest:Organisatrice |

Un nœud pour le billet (B001 ou un nœud blanc `_:b`) : « a acheté un billet pour ce concert » relie Tom au concert **via** le billet. Le nom de l'individu n'est pas dans le texte : un nœud blanc est le choix le plus fidèle.

**2.** Réification, comme au TD :

```
_:x rdf:type      rdf:Statement .
_:x rdf:subject   fest:C21 .
_:x rdf:predicate fest:affiche .
_:x rdf:object    fest:Complet .
fest:Claire_Roy fest:affirme _:x .
```

Ce n'est **pas** un fait (`fest:C21 fest:affiche fest:Complet` n'est pas affirmé), c'est une affirmation de Claire.

**3.** Ellipses pour les ressources, rectangles pour les littéraux (date, heure), un nœud blanc pour la déclaration réifiée, chaque arc étiqueté par son prédicat.

### Exercice 2

| # | Triplet inféré | Règle |
| --- | --- | --- |
| 1 | fest:Lea fest:joueDans fest:C21 | subPropertyOf |
| 2 | fest:Lea rdf:type fest:Artiste | subClassOf (Chanteur), et domain via 1 |
| 3 | fest:Lea rdf:type fest:Personne | subClassOf (Artiste) |
| 4 | fest:C21 rdf:type fest:Concert | range (via 1 ou Hugo) |
| 5 | fest:Hugo rdf:type fest:Artiste | domain |
| 6 | fest:Hugo rdf:type fest:Personne | subClassOf |
| 7 | fest:Chanteur rdfs:subClassOf fest:Personne | transitivité |

Ne recopie pas les triplets déclarés, et ne conclus pas que Hugo est Chanteur (rien ne le dit).

</details>

---

## Partie 3 · OWL (4 points)

> La Grande Scène est située dans le parc de Bayser, lui-même situé à Compiègne. Un concert a lieu sur une seule scène. Si Léa a joué avec Hugo, Hugo a joué avec Léa. Chaque billet porte un numéro unique.

1. Trouvez une propriété pour chaque caractéristique : transitive, symétrique, fonctionnelle, inverse fonctionnelle. Justifiez. (1 pt)
2. Donnez au moins 4 contraintes en syntaxe de Manchester (cardinalités, some, only, disjonction…). (1,5 pt)
3. Décrivez en vos mots, puis donnez la conséquence pour le raisonneur : (1,5 pt)

```xml
<owl:Class rdf:about="#TeteDAffiche">
  <owl:equivalentClass>
    <owl:Class>
      <owl:intersectionOf rdf:parseType="Collection">
        <owl:Class rdf:about="#Groupe"/>
        <owl:Restriction>
          <owl:onProperty rdf:resource="#joueSur"/>
          <owl:hasValue rdf:resource="#Grande_Scene"/>
        </owl:Restriction>
      </owl:intersectionOf>
    </owl:Class>
  </owl:equivalentClass>
</owl:Class>
```

<details class="corr"><summary>Voir la correction</summary>

1.
- **Transitive** : `fest:situéDans` (Grande Scène ⊂ parc ⊂ Compiègne, donc Grande Scène situéDans Compiègne).
- **Symétrique** : `fest:aJouéAvec` (Léa ↔ Hugo).
- **Fonctionnelle** : `fest:aLieuSur` (un concert, au plus une scène : deux valeurs → le raisonneur conclut qu'elles sont **la même** scène, pas d'erreur, faute d'hypothèse du nom unique).
- **Inverse fonctionnelle** : `fest:aNuméro` (un numéro identifie un seul billet). En OWL 2 DL, une propriété de **données** ne peut pas être inverse fonctionnelle : on écrit `Billet HasKey: aNuméro`, ou on fait du numéro une ressource.

2.
```
Class: fest:Groupe
    SubClassOf: fest:aMembre min 2 fest:Artiste
Class: fest:Concert
    SubClassOf: fest:aLieuSur exactly 1 fest:Scène
Class: fest:Billet
    SubClassOf: fest:pourConcert exactly 1 fest:Concert
Class: fest:Spectateur
    SubClassOf: fest:aBillet some fest:Billet
Class: fest:Scène
    DisjointWith: fest:Concert
```
Le sens se lit « tout X a… » : `SubClassOf` = condition **nécessaire**. `EquivalentTo` seulement pour une définition (nécessaire **et** suffisante).

3. « Une tête d'affiche est **exactement** un groupe qui joue sur la Grande Scène. » Intersection d'une classe nommée et d'une restriction `hasValue` (valeur individuelle imposée), en **équivalence** : condition nécessaire et suffisante. Conséquences : tout individu déclaré Groupe avec `joueSur Grande_Scene` est **classé** TeteDAffiche par le raisonneur ; inversement, toute TeteDAffiche est un Groupe qui joue sur la Grande Scène. Avec `SubClassOf` à la place, il n'y aurait **pas** de classement automatique.

</details>

---

## Partie 4 · SPARQL / SWRL (5 points)

Les données (Turtle, préfixe `fest:`) :

```turtle
fest:C21 a fest:Concert ; fest:groupe fest:Les_Ondes ; fest:aLieuSur fest:Grande_Scene .
fest:C18 a fest:Concert ; fest:groupe fest:Pixel ; fest:aLieuSur fest:Scene_Bois .
fest:Les_Ondes fest:aMembre fest:Lea_Martin, fest:Hugo_Petit .
fest:Pixel fest:aMembre fest:Nina_Roche .
fest:Lea_Martin a fest:Chanteur ; fest:parle fest:FR, fest:EN .
fest:Hugo_Petit a fest:Guitariste ; fest:parle fest:FR .
fest:Nina_Roche a fest:Chanteur ; fest:parle fest:DE .
fest:Tom_Durand a fest:Spectateur ; fest:aBillet fest:B001 .
fest:B001 fest:pourConcert fest:C21 ; fest:prix 35 .
fest:Sarah_Klein a fest:Benevole ; fest:parle fest:EN, fest:DE .
```

1. Les membres du groupe qui joue sur la Grande Scène. (0,75 pt)
2. Les personnes qui parlent anglais **ou** allemand. (0,75 pt)
3. Les concerts pour lesquels **aucun** billet n'a été vendu. (0,75 pt)
4. Le nombre de membres de chaque groupe. (0,75 pt)
5. Sens informel et résultat : (0,5 pt)
```sparql
SELECT DISTINCT ?p WHERE {
  ?c fest:groupe ?g . ?g fest:aMembre ?p .
  ?p a fest:Chanteur ; fest:parle fest:EN .
}
```
6. Règles SWRL : (1,5 pt)
   - a. Un spectateur qui a un billet pour un concert assiste à ce concert.
   - b. Un billet de moins de 20 € est un billet réduit.
   - c. Un bénévole qui ne parle pas français a besoin d'un interprète.

<details class="corr"><summary>Voir la correction</summary>

```sparql
PREFIX fest: <http://www.exemple.org/festival#>

# 1 → Lea_Martin, Hugo_Petit
SELECT ?membre WHERE {
  ?c fest:aLieuSur fest:Grande_Scene ;
     fest:groupe ?g .
  ?g fest:aMembre ?membre .
}

# 2 → Lea_Martin, Nina_Roche, Sarah_Klein
SELECT DISTINCT ?p WHERE {
  { ?p fest:parle fest:EN } UNION { ?p fest:parle fest:DE }
}

# 3 → C18
SELECT ?c WHERE {
  ?c a fest:Concert .
  FILTER NOT EXISTS { ?b fest:pourConcert ?c }
}

# 4 → Les_Ondes 2, Pixel 1
SELECT ?g (COUNT(?m) AS ?nb) WHERE {
  ?g fest:aMembre ?m .
}
GROUP BY ?g
```

2 : DISTINCT, sinon Sarah apparaît deux fois. Variante : `?p fest:parle ?l . FILTER (?l IN (fest:EN, fest:DE))`.
4 : toute variable du SELECT hors agrégat doit être dans le **GROUP BY**.

5. « Les chanteurs anglophones membres d'un groupe qui donne un concert. » Résultat : **Lea_Martin** (Nina est chanteuse mais ne parle pas anglais).

6.
```
a.  Spectateur(?s) ^ aBillet(?s, ?b) ^ pourConcert(?b, ?c) -> assiste(?s, ?c)
b.  prix(?b, ?p) ^ swrlb:lessThan(?p, 20) -> BilletRéduit(?b)
```
a conclut `assiste(Tom_Durand, C21)` ; b ne conclut rien sur les données (35 €).
**c est impossible en SWRL** : « ne parle pas » est une négation ; SWRL est monotone et le raisonneur en monde ouvert (Sarah pourrait parler français sans que ce soit écrit). Alternatives : une requête SPARQL `?b a fest:Benevole . FILTER NOT EXISTS { ?b fest:parle fest:FR }` (→ Sarah_Klein), ou une classe OWL `parle max 0 {FR}` qui ne classera personne en monde ouvert.

</details>

---

## Partie 5 · Plongements et RAG (2 points)

1. TransE (L1) : e_Lea = [0,3 ; 0,1], r_joueDans = [0,2 ; 0,5], e_C21 = [0,5 ; 0,7], e_C18 = [0,4 ; 0,4]. Quel concert le modèle prédit-il pour (Lea, joueDans, ?) ? Donnez les scores. (0,75 pt)
2. Rangs des bonnes réponses sur 4 requêtes : 2, 1, 1, 4. MRR et Hits@1 ? (0,5 pt)
3. Un assistant RAG recommande des concerts à partir de descriptions textuelles. Pourquoi peut-il proposer à Tom un concert complet, et comment l'éviter ? (0,75 pt)

<details class="corr"><summary>Voir la correction</summary>

1. h + r = [0,5 ; 0,6]. C21 : |0| + |−0,1| = 0,1 → score **−0,1**. C18 : |0,1| + |0,2| = 0,3 → score **−0,3**. Prédiction : **C21**.
2. MRR = (1/2 + 1 + 1 + 1/4)/4 = 2,75/4 = **0,6875** ; Hits@1 = 2/4 = **0,5**.
3. La similarité cosinus mesure la proximité de sujet, pas les **contraintes** (complet, déjà réservé) : l'information est dans le graphe, pas dans le texte. Solution : **pré-filtrer** par une requête SPARQL (concerts non complets) avant le classement par similarité ; taux de violation 0 par construction, et abstention si rien n'est admissible.

</details>
