# Ex 1 : requêtes du TD7 (UTC, Ballon d'Or, Ligue)

Le TD SPARQL / SWRL (TD6 sur Moodle, TD7 dans le document). Corrigé officiel repris, avec les corrections nécessaires et les notes de TD. Écris chaque requête sur papier avant d'ouvrir.

Préfixes communs : `rdf:`, `rdfs:`, `owl:`, `xsd:` (voir le mémo).

## 1 · Gestion d'étudiants (UTCterms.owl)

Préfixe `utcterms: <http://www.utc.fr/UTCterms#>`. Classes Etudiant, UV, Professeur ; données nom, prenom (Etudiant/Professeur, xsd:string), intitule (UV, xsd:string) ; objets enseigne (Professeur, UV), inscrit (Etudiant, UV). Individus : Etudiant1 (Dupont Jean), Etudiant2 (Durand Marie), UV1 « Programmation Web », UV2 « Bases de Données », Professeur1 (Dubois Jean-Paul).

1. Toutes les classes.
2. Toutes les propriétés.
3. Tous les étudiants et leurs nom et prénom.
4. Les UV de l'étudiant Dupont Jean.
5. Les noms des étudiants inscrits à « Programmation Web ».
6. Le nombre d'étudiants inscrits à « Bases de Données ».
7. Le nom du professeur responsable de « Programmation Web ».
8. Règle SWRL : « si une personne enseigne des UV, elle est un professeur ».

<details class="corr"><summary>Voir la correction</summary>

```sparql
# 1
SELECT DISTINCT ?classe WHERE { ?classe rdf:type owl:Class }

# 2
SELECT DISTINCT ?prop ?type WHERE {
  ?prop rdf:type ?type .
  { ?prop a owl:ObjectProperty } UNION { ?prop a owl:DatatypeProperty }
}

# 3
SELECT ?etudiant ?nom ?prenom WHERE {
  ?etudiant rdf:type utcterms:Etudiant ;
            utcterms:nom ?nom ;
            utcterms:prenom ?prenom .
}

# 4
SELECT ?uv WHERE {
  ?etudiant rdf:type utcterms:Etudiant ;
            utcterms:nom "Dupont"^^xsd:string ;
            utcterms:prenom "Jean"^^xsd:string ;
            utcterms:inscrit ?uv .
}

# 5
SELECT ?nom ?prenom WHERE {
  ?uv utcterms:intitule "Programmation Web"^^xsd:string .
  ?etudiant utcterms:inscrit ?uv ;
            utcterms:nom ?nom ;
            utcterms:prenom ?prenom .
}

# 6
SELECT (COUNT(DISTINCT ?etudiant) AS ?nbEtudiants) WHERE {
  ?uv utcterms:intitule "Bases de Données"^^xsd:string .
  ?etudiant rdf:type utcterms:Etudiant ;
            utcterms:inscrit ?uv .
}

# 7
SELECT ?nomProf ?prenomProf WHERE {
  ?uv utcterms:intitule "Programmation Web"^^xsd:string .
  ?prof utcterms:enseigne ?uv ;
        utcterms:nom ?nomProf ;
        utcterms:prenom ?prenomProf .
}
```

```
# 8 (SWRL)
Personne(?x) ^ enseigne(?x, ?y) ^ UV(?y) -> Professeur(?x)
```

Remarques :
- Le corrigé écrit chaque triplet en entier, `;` donne la même chose en plus court.
- `COUNT(DISTINCT …)` évite de compter deux fois un étudiant s'il y a plusieurs chemins.
- Dans l'ontologie du TD, la classe Personne n'existe pas (le schéma des notes de TD a Étudiant et Professeur « is-a » Personne) : sans elle, `Personne(?x)` ne correspond à rien. Dans ce fichier, la règle s'écrirait `enseigne(?x, ?y) ^ UV(?y) -> Professeur(?x)`.

</details>

## 2 · Ballon d'Or (BallonDOr.owl)

Préfixes `football: <http://www.francefootball.fr/terms#>` et `owllist: <http://www.co-ode.org/ontologies/list.owl#>`.

Ce qu'il faut savoir du fichier : un événement (`football:événement`) a un `rdfs:label` (« Ballon d'Or 2023 »), une `football:date_événement` (xsd:dateTime) et deux listes `football:a_concurent_femme` / `football:a_concurent_homme` (range `owllist:OWLList`). Dans ces listes « sac » (BagFemme…), **toutes** les joueuses sont rattachées directement par `owllist:hasContents`, et `owllist:isFollowedBy` pointe vers une liste vide (EmptyList). Les classements (SeqFemme…) sont, eux, des vraies listes chaînées par `owllist:hasNext`.

1. Que renvoie `SELECT ?subject ?object WHERE { ?subject rdf:type ?object }` ?
2. Que fait `GROUP BY ?subject` dans `SELECT ?subject WHERE { ?subject rdf:type owl:Class } GROUP BY ?subject` ?
3. Différence entre `rdfs:subClassOf` et `rdfs:subClassOf*` ?
4. Toutes les sous-classes de `football:sport` (et l'effet des variantes).
5. Toutes les propriétés, puis les ObjectProperty seules, puis les DatatypeProperty seules.
6. Tous les types de données.
7. Les joueurs du PSG (`football:joue football:eqPSG`).
8. Les joueuses en lice pour le Ballon d'Or 2023.
9. Même chose pour 2025.
10. Règle SWRL : « si un joueur ou une joueuse est dans la liste des concurrent(e)s, il ou elle est un(e) concurrent(e) » (classe `football:concurrent`).

<details class="corr"><summary>Voir la correction</summary>

1. Tous les triplets `rdf:type` : chaque ressource avec son type (classes, propriétés, individus, restrictions).
2. Il regroupe les lignes qui ont la même valeur de ?subject : chaque classe n'apparaît **qu'une fois** (comme DISTINCT ici). On voit aussi les classes importées d'OWLList et des nœuds blancs (restrictions anonymes).
3. `subClassOf` : sous-classes **directes** seulement ; `subClassOf*` : toutes les sous-classes à toutes les profondeurs, **et la classe elle-même** (zéro pas) ; `subClassOf+` : toutes sauf elle-même.

```sparql
# 4
SELECT ?sousClasse WHERE { ?sousClasse rdfs:subClassOf+ football:sport }

# 5
SELECT DISTINCT ?prop ?type WHERE {
  ?prop a ?type .
  FILTER (?type IN (owl:ObjectProperty, owl:DatatypeProperty))
}
SELECT ?prop WHERE { ?prop a owl:ObjectProperty }
SELECT ?prop WHERE { ?prop a owl:DatatypeProperty }

# 6 (les types de données = les ranges des DatatypeProperty)
SELECT DISTINCT ?type WHERE {
  ?prop a owl:DatatypeProperty ;
        rdfs:range ?type .
}

# 7
SELECT ?joueur ?nom WHERE {
  ?joueur a football:joueur ;
          football:joue football:eqPSG ;
          football:nom ?nom .
}

# 8 (9 : remplacer 2023 par 2025)
SELECT ?joueuse WHERE {
  ?event a football:événement ;
         football:date_événement ?date ;
         football:a_concurent_femme ?liste .
  ?liste owllist:hasContents ?joueuse .
  FILTER (year(?date) = 2023)
}
```

```
# 10 (SWRL) : une règle par sorte de liste
événement(?e) ^ a_concurent_femme(?e, ?l) ^ hasContents(?l, ?j) -> concurrent(?j)
événement(?e) ^ a_concurent_homme(?e, ?l) ^ hasContents(?l, ?j) -> concurrent(?j)
```

Remarques :
- SWRL n'a pas de « ou » dans le corps : « joueur **ou** joueuse » se fait avec **deux règles**.
- Filtrer sur l'année avec `year(?date) = 2023` ou un intervalle fermé (`?date >= "2023-01-01T00:00:00"^^xsd:dateTime && ?date < "2024-01-01T00:00:00"^^xsd:dateTime`). Un simple `?date > "2023-01-01…"` prend aussi 2025.
- On peut aussi passer par le label : `?event rdfs:label "Ballon d'Or 2023"`. Attention, l'apostrophe passe sans souci entre guillemets doubles.
- Ici la liste est un « sac » : un seul nœud avec plusieurs `hasContents`. Dans une vraie liste chaînée (SeqFemme), chaque maillon a **un** `hasContents` et un `hasNext` : on parcourt alors avec `?liste owllist:hasNext*/owllist:hasContents ?x` (chemin de propriétés).

</details>

## 3 · La ligue (ligue.owl + FOAF)

Préfixes `foaf: <http://xmlns.com/foaf/0.1/>`, `ligue: <http://www.ligue1.fr/terms#>`. Arbitre ⊑ foaf:Person, Équipe ⊑ foaf:Group, Ligue ⊑ foaf:Organization.

1. Toutes les instances qui ont `foaf:name`.
2. Les prénoms des arbitres.
3. Les noms des équipes locales des matchs joués.
4. Les noms des équipes visiteuses des matchs **à venir** (pas encore joués).
5. Le nombre de buts des équipes locales aux matchs joués.
6. Règle SWRL : « les buts des équipes visiteuses aux matchs joués sont doublés dans le score final » (après ajout de scoreFinalDomicile et scoreFinalVisiteuse, xsd:nonNegativeInteger, sur MatchJoué). Corrigée en détail dans l'exercice 6 (règles SWRL).

<details class="corr"><summary>Voir la correction</summary>

```sparql
# 1
SELECT ?x ?nom WHERE { ?x foaf:name ?nom }

# 2
SELECT ?arbitre ?prenom WHERE {
  ?arbitre a ligue:Arbitre ;
           foaf:firstName ?prenom .
}

# 3
SELECT ?match ?nom WHERE {
  ?match a ligue:MatchJoué ;
         ligue:ÉquipeLocale ?equipe .
  ?equipe foaf:name ?nom .
}

# 4
SELECT ?match ?nom WHERE {
  ?match a ligue:Match ;
         ligue:EquipeVisiteuse ?equipe .
  ?equipe foaf:name ?nom .
  FILTER NOT EXISTS { ?match a ligue:MatchJoué }
}

# 5
SELECT ?match ?buts WHERE {
  ?match a ligue:MatchJoué ;
         ligue:ÉquipeLocale ?equipe .
  OPTIONAL { ?match ligue:ButsDomicile ?buts }
}
```

Corrections du corrigé officiel :
- 4 : il prend tous les `ligue:Match`, donc aussi les matchs joués (un MatchJoué est un Match). « À venir » exige d'**exclure** les matchs joués : `FILTER NOT EXISTS`. Il utilise aussi `ligue:ÉquipeHôte`, qui n'existe pas dans le fichier : c'est `ligue:EquipeVisiteuse`.
- 5 : le OPTIONAL des notes de TD et du corrigé garde les matchs dont le score n'est pas saisi ; si l'on veut le **total** : `SELECT (SUM(?buts) AS ?total)` sans OPTIONAL.

</details>
