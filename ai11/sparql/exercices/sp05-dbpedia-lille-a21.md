# Ex 5 : interroger DBpedia sur Lille (final A21, partie 1)

8 points, 6 requêtes. Tout se joue sur la **lecture de l'annexe** : chaque requête utilise une propriété qui y apparaît. Pas de corrigé officiel.

## L'annexe (extrait de la page fr.dbpedia.org de Lille)

Types : Location, Place, PopulatedPlace, Settlement.

| Propriété | Valeur(s) |
| --- | --- |
| dbpedia-owl:abstract | « Lille (prononcé [lil]) est une commune du nord de la France, préfecture du département du Nord et chef-lieu en région Nord-Pas-de-Calais… » |
| dbpedia-owl:country | dbpedia-fr:France |
| dbpedia-owl:department | dbpedia-fr:Nord_(département_français) |
| dbpedia-owl:geolocDepartment | dbpedia-fr:Métropole_européenne_de_Lille, dbpedia-fr:Nord_(département_français) |
| dbpedia-owl:peopleName | « Lillois »@fr |
| owl:sameAs | dbpedia-cs:Lille, dbpedia-de:Lille, … dbpedia:Lille |
| **is** dbpedia-owl:birthPlace **of** | Albert_Toris, Amandine_Henry, André_Houen, Julien_Brugnaut, Louis_Désiré_Blanquart-Evrard |
| **is** dbpedia-owl:city **of** | Challenge_international_du_Nord, Collège_doctoral_de_l'université_Lille_Nord_de_France, IÉSEG_School_of_Management… |
| **is** dbpedia-owl:locationCity **of** | L'Aéronef, Le_Prato_(théâtre), Opéra_de_Lille, Théâtre_du_Nord, Tri_Postal |
| **is** prop-fr:capitale **of** | dbpedia-fr:Flandre_française |
| **is** prop-fr:lieu **of** | Le_Printemps_de_la_Vieille_Bourse, Trophée_européen_FIRA…, Walter_Scott… |
| **is** prop-fr:lieuDeDécès **of** | Alphonse_Colas, François_Souchon, Jules_Batigny, Louis_Désiré_Blanquart-Evrard, Paul_Hallez |
| **is** dbpedia-owl:administrativeHeadCity **of** | Canton_de_Lille-Centre, Canton_de_Lille-Est… |

**« is P of »** veut dire que Lille est l'**objet** : `?x P dbr:Lille`, pas `dbr:Lille P ?x`. C'est LE piège du sujet.

## Préfixes

L'énoncé donne des préfixes **faux** (`dbo: <http://fr.dbpedia.org/rontology/>`, `rdfs:` et `owl:` en `22-rdfs-syntax-ns#`). Utilise les vrais et signale-le :

```sparql
PREFIX dbr:     <http://fr.dbpedia.org/resource/>
PREFIX dbo:     <http://dbpedia.org/ontology/>
PREFIX prop-fr: <http://fr.dbpedia.org/property/>
PREFIX rdf:     <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs:    <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:     <http://www.w3.org/2002/07/owl#>
```

(`dbpedia-owl:` de l'annexe = `dbo:`.)

## Requêtes à construire

1. Informations générales sur Lille : description, région, département, nom des habitants, géolocalisation. (1 pt)
2. Les personnalités **nées et décédées** à Lille qui ne sont **pas** des sportifs (`dbo:Athlete`). (2 pts)
3. Lille est-elle la capitale de la Flandre française ? (1 pt)
4. Les lieux à suggérer à un visiteur de Lille. (1 pt)
5. Les villes du département du Nord. (1,5 pt)
6. Le nombre d'organisations implantées à Lille. (1,5 pt)

<details class="corr"><summary>Voir la correction</summary>

### 1 · Informations générales

```sparql
SELECT ?description ?pays ?departement ?geoloc ?habitants
WHERE {
  dbr:Lille dbo:abstract ?description ;
            dbo:country ?pays ;
            dbo:department ?departement ;
            dbo:peopleName ?habitants .
  OPTIONAL { dbr:Lille dbo:geolocDepartment ?geoloc }
  FILTER (lang(?description) = "fr")
}
```

L'annexe n'a **pas de propriété région** : la région n'apparaît que dans le texte de l'abstract. Dis-le, et si tu veux la tenter, mets-la en `OPTIONAL { dbr:Lille dbo:region ?region }` en précisant que cette propriété n'est pas dans l'extrait. Même chose pour des coordonnées : la seule « géolocalisation » de l'annexe est `geolocDepartment`. Le FILTER sur la langue évite d'avoir l'abstract dans toutes les langues.

### 2 · Nés et morts à Lille, pas sportifs

```sparql
SELECT DISTINCT ?personne
WHERE {
  ?personne dbo:birthPlace dbr:Lille ;
            prop-fr:lieuDeDécès dbr:Lille .
  FILTER NOT EXISTS { ?personne rdf:type dbo:Athlete }
}
```

Deux triplets sur le **même sujet** = « et ». Dans l'extrait, seul **Louis_Désiré_Blanquart-Evrard** est dans les deux listes. Attention aux deux espaces de noms différents : `dbo:birthPlace` mais `prop-fr:lieuDeDécès`, recopie exactement l'annexe.

### 3 · Capitale de la Flandre française ?

```sparql
ASK { dbr:Flandre_française prop-fr:capitale dbr:Lille }
```

Question oui/non → **ASK**, qui renvoie true/false (ici true). Le sens : « is prop-fr:capitale of Flandre_française » = Flandre_française a pour capitale Lille.

### 4 · Lieux à visiter

```sparql
SELECT DISTINCT ?lieu
WHERE {
  { ?lieu dbo:locationCity dbr:Lille }
  UNION
  { ?lieu prop-fr:lieu dbr:Lille }
}
```

`locationCity` donne les salles et monuments (Opéra, Théâtre du Nord, Tri Postal…) ; `prop-fr:lieu` mélange lieux et événements (Printemps de la Vieille Bourse, un trophée de rugby). Pour un visiteur, `locationCity` seul est le plus propre : justifie ton choix.

### 5 · Villes du département du Nord

```sparql
SELECT DISTINCT ?ville
WHERE {
  ?ville dbo:department <http://fr.dbpedia.org/resource/Nord_(département_français)> ;
         rdf:type dbo:Settlement .
}
```

Les parenthèses sont interdites dans un nom préfixé : écris l'**IRI complète** entre chevrons (ou échappe-les : `dbr:Nord_\(département_français\)`). Le `rdf:type dbo:Settlement` (un des types de Lille) garde les communes et écarte le reste.

### 6 · Nombre d'organisations à Lille

```sparql
SELECT (COUNT(DISTINCT ?org) AS ?nbOrganisations)
WHERE {
  ?org dbo:city dbr:Lille ;
       rdf:type dbo:Organisation .
}
```

`is dbpedia-owl:city of` liste des organisations mais aussi un événement (Challenge international du Nord) : le filtre de type les écarte. `COUNT(DISTINCT …)` et l'alias `AS` entre parenthèses.

</details>
