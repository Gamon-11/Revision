# Ex 2 : interroger l'ontologie Macaron (final A22, question 2)

5 points. Fais d'abord l'exercice OWL [Macaron A22](/fiche.html?src=%2Fai11%2Fowl%2Fexercices%2Fow04-macaron-a22.md) : la requête porte sur cette ontologie (Macaron, Coque, Garniture, Ingrédients et ses sous-classes, `m:a_un_ingrédient`, `m:a_une_coque`, `m:a_une_garniture`, `dbo:weight`, `dbo:volume`).

```sparql
PREFIX rdf:  <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX m:    <http://hds.utc.fr/macaron#>
PREFIX dbc:  <http://dbpedia.org/resource/Category:>
PREFIX dbp:  <http://dbpedia.org/property/>
PREFIX owl:  <http://www.w3.org/2002/07/owl#>

SELECT DISTINCT ?l
WHERE {
  ?x rdf:type m:Macaron .
  ?x ?r ?l .
  ?r rdf:type owl:ObjectProperty .
  ?l rdf:type ?i .
  ?i rdfs:subClassOf m:Ingrédients .
  ?l dbp:weight ?c .
}
```

a) Sens informel de la requête ? (0,5 pt)
b) Dessine le graphe RDF correspondant au motif de la requête. (1 pt)
c) Modifie la requête pour obtenir le poids des ingrédients **s'il est disponible**. (0,5 pt)
d) Individus de l'ontologie : Arôme Café, Arôme Chocolat, Arôme Vanille, Colorant Beige, Colorant Blanc, Colorant Marron, Coque Beige, Coque Blanche, Coque Marron, Garniture au café, Garniture au chocolat au lait, Garniture à la vanille, Macaron au café, Macaron au chocolat au lait, Macaron à la vanille.
   - i. Requête : tous les colorants et arômes utilisés dans le macaron à la vanille. (1 pt)
   - ii. Requête : toutes les parties du macaron au café. (1 pt)
   - iii. Requête : le volume de l'arôme utilisé dans le macaron au chocolat au lait. (1 pt)

<details class="corr"><summary>Voir la correction</summary>

### a) Sens informel

« Les ingrédients (individus d'une **sous-classe directe** d'Ingrédients) reliés **directement** à un macaron par une propriété objet, **et dont le poids est renseigné**. » DISTINCT : chaque ingrédient une seule fois.

Méthode (voir le mémo) : lis la requête triplet par triplet, nomme chaque variable (`?x` un macaron, `?r` une propriété objet, `?l` un ingrédient, `?i` son type, `?c` son poids), puis fais une phrase.

Pièges à signaler, ils valent des points :
- `?i rdfs:subClassOf m:Ingrédients` ne prend que les sous-classes **directes** : SucreGlace (sous-classe de Sucre) est raté. Il faut `rdfs:subClassOf*` (ou `+`).
- `dbp:weight` (propriété DBpedia brute) alors que l'ontologie utilise `dbo:weight` : la requête ne renverrait **rien** telle quelle.
- `?x ?r ?l` ne suit qu'un arc : les ingrédients rattachés seulement à la coque ou à la garniture sont ratés.

### b) Le graphe du motif

```
?x ──rdf:type──▶ m:Macaron
?x ──?r──▶ ?l          ?r ──rdf:type──▶ owl:ObjectProperty
?l ──rdf:type──▶ ?i ──rdfs:subClassOf──▶ m:Ingrédients
?l ──dbp:weight──▶ ?c
```

Les variables sont des nœuds (ou un arc pour `?r`) ; dessine les constantes en ellipses et `?c` en rectangle (littéral).

### c) Le poids s'il existe

```sparql
SELECT DISTINCT ?l ?c
WHERE {
  ?x rdf:type m:Macaron .
  ?x ?r ?l .
  ?r rdf:type owl:ObjectProperty .
  ?l rdf:type ?i .
  ?i rdfs:subClassOf* m:Ingrédients .
  OPTIONAL { ?l dbo:weight ?c }
}
```

(ajouter `PREFIX dbo: <http://dbpedia.org/ontology/>`). Le cœur de la réponse : **OPTIONAL** et `?c` dans le SELECT.

### d) i. Colorants et arômes du macaron à la vanille

Les ingrédients peuvent être reliés au macaron, à sa coque ou à sa garniture : on couvre les trois chemins.

```sparql
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX m:   <http://hds.utc.fr/macaron#>

SELECT DISTINCT ?ing ?type
WHERE {
  { m:Macaron_à_la_vanille m:a_un_ingrédient ?ing }
  UNION
  { m:Macaron_à_la_vanille m:a_une_coque ?c . ?c m:a_un_ingrédient ?ing }
  UNION
  { m:Macaron_à_la_vanille m:a_une_garniture ?g . ?g m:a_un_ingrédient ?ing }
  ?ing rdf:type ?type .
  FILTER (?type IN (m:Colorant, m:Arôme))
}
```

Version courte avec un chemin : `m:Macaron_à_la_vanille (m:a_une_coque|m:a_une_garniture)?/m:a_un_ingrédient ?ing` (le `?` rend la première étape facultative).
Attendu : Arôme Vanille et le colorant rattaché à ce macaron (l'énoncé ne dit pas lequel : ne l'invente pas, la requête le trouvera).

### d) ii. Les parties du macaron au café

```sparql
SELECT DISTINCT ?partie
WHERE {
  { m:Macaron_au_café m:a_une_coque ?partie }
  UNION
  { m:Macaron_au_café m:a_une_garniture ?partie }
}
```

Attendu : la coque de ce macaron (l'énoncé ne précise pas sa couleur) et Garniture au café. Les « parties » sont la coque et la garniture, pas les ingrédients.

### d) iii. Volume de l'arôme du macaron au chocolat au lait

```sparql
PREFIX dbo: <http://dbpedia.org/ontology/>

SELECT ?arome ?volume
WHERE {
  m:Macaron_au_chocolat_au_lait m:a_une_garniture ?g .
  ?g m:a_un_ingrédient ?arome .
  ?arome rdf:type m:Arôme ;
         dbo:volume ?volume .
}
```

L'arôme est dans la **garniture** (recette). Si tu n'es pas sûr du rattachement, reprends l'UNION de la question i.

**Les IRI des individus** : l'énoncé ne donne que leurs libellés. Écris une convention (`m:Macaron_à_la_vanille`) et dis-la, ou passe par le libellé : `?mac rdfs:label "Macaron à la vanille"`.

</details>
