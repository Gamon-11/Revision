# Mémo SPARQL et SWRL

La partie 4 du final, celle qui rapporte le plus depuis A21. Une requête se construit en trois temps : **dessiner le chemin** dans le graphe, **écrire un triplet par arc** avec des variables, **choisir** ce qu'on affiche.

## 1 · Le squelette

```sparql
PREFIX rdf:  <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:  <http://www.w3.org/2002/07/owl#>
PREFIX xsd:  <http://www.w3.org/2001/XMLSchema#>
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX ex:   <http://www.exemple.org/onto#>

SELECT DISTINCT ?nom ?age
WHERE {
  ?p rdf:type ex:Etudiant .
  ?p foaf:name ?nom .
  OPTIONAL { ?p ex:age ?age }
  FILTER (?age >= 18)
}
ORDER BY ?nom
LIMIT 10
```

Écris **toujours les PREFIX** utilisés (ils comptent dans le barème), et un point `.` après chaque triplet.

## 2 · Les mots-clés

| Mot-clé | Rôle | Exemple |
| --- | --- | --- |
| `a` | raccourci de `rdf:type` | `?x a ex:Match` |
| `;` | même sujet, autre prédicat (astuce de Maxime : « pour garder le sujet ») | `?m a ex:Match ; ex:locale ?e .` |
| `,` | même sujet et prédicat, autre objet | `?x ex:parle ex:FR, ex:EN .` |
| `DISTINCT` | supprime les doublons | `SELECT DISTINCT ?x` |
| `OPTIONAL { }` | ajoute l'info **si elle existe**, sans éliminer la ligne | `OPTIONAL { ?a ex:annee ?an }` |
| `{ } UNION { }` | l'un **ou** l'autre motif | anglais connu ou maîtrisé (A24) |
| `FILTER ( )` | condition sur les valeurs | `FILTER (?d > "2023-01-01"^^xsd:date)` |
| `FILTER NOT EXISTS { }` | le motif ne doit **pas** exister (négation) | visite non guidée (A24) |
| `MINUS { }` | retire les solutions qui correspondent | variante de NOT EXISTS |
| `regex(?s, "motif", "i")` | expression régulière, `"i"` ignore la casse | `FILTER regex(?label, "Ballon d'Or")` |
| `lang(?l) = "fr"` | langue d'un littéral | `FILTER (lang(?abstract) = "fr")` |
| `COUNT`, `SUM`, `AVG`, `MAX` | agrégats, avec `AS` | `SELECT (COUNT(?e) AS ?nb)` |
| `GROUP BY ?x` | regroupe les lignes qui ont la même valeur de ?x | nombre d'étudiants par UV |
| `HAVING ( )` | filtre après regroupement | `HAVING (COUNT(?e) > 10)` |
| `ORDER BY ?x`, `DESC(?x)` | tri | |
| `LIMIT n` | n premiers résultats | |
| `ASK { }` | répond **vrai ou faux** | « Lille est-elle capitale de la Flandre ? » (A21) |
| `p*`, `p+` | chemin : 0 ou plusieurs / 1 ou plusieurs fois p | `?c rdfs:subClassOf* ex:Sport` |
| `^p` | p dans l'autre sens | `?ville ^dbo:birthPlace ?personne` |
| `p1/p2` | p1 puis p2 | `ex:a_une_coque/ex:a_un_ingrédient` |

## 3 · Les pièges

- **Un littéral se compare avec son type** s'il en a un : `"Dupont"^^xsd:string` (TD7). Si la donnée est sans type, écris `"Dupont"`. En cas de doute, `FILTER (str(?nom) = "Dupont")` marche dans les deux cas.
- **OPTIONAL** pour « s'il est disponible » (A22, A23) : sans OPTIONAL, les lignes sans valeur disparaissent. Et ajoute la variable au `SELECT`.
- **NOT EXISTS / MINUS** raisonnent en **monde fermé** sur les données présentes : c'est la seule négation disponible (pas en SWRL).
- `rdfs:subClassOf` ne donne que les sous-classes **directes** ; `rdfs:subClassOf*` (ou `+`) toutes les sous-classes, à toutes les profondeurs (`*` inclut la classe elle-même).
- `GROUP BY` regroupe les lignes qui ont la même valeur (Maxime : « renvoie la liste des classes, chacune une seule fois ») ; toute variable du SELECT doit être dans le GROUP BY ou dans un agrégat.
- SPARQL **n'infère rien** tout seul : `?x a ex:Personne` ne trouve pas un Étudiant si `Etudiant ⊑ Personne` n'a pas été matérialisé par un raisonneur. Pour être sûr : `?x a/rdfs:subClassOf* ex:Personne`.
- Le sens des propriétés : vérifie le domaine. `?prof ex:enseigne ?uv`, pas `?uv ex:enseigne ?prof`.

## 4 · Méthode pour « quel est le sens informel de cette requête ? »

1. Dessine le graphe de la requête : un nœud par variable ou constante, un arc par triplet.
2. Lis-le à partir de ce qui est **affiché** dans le SELECT.
3. Une phrase : « La requête renvoie les … qui … et qui ont … ». Mentionne DISTINCT, OPTIONAL et les FILTER.

## 5 · SWRL

Une règle = **antécédent** (corps) `->` **conséquent** (tête). Les atomes sont reliés par `^` (et).

```
Personne(?x) ^ enseigne(?x, ?y) ^ UV(?y) -> Professeur(?x)
```

| Atome | Forme | Exemple |
| --- | --- | --- |
| classe | `C(?x)` | `Touriste(?t)` |
| propriété d'objet | `p(?x, ?y)` | `connaîtLangue(?t, ndp:EN)` |
| propriété de données | `p(?x, ?v)` | `age(?p, ?a)` |
| individus égaux / différents | `sameAs(?x, ?y)`, `differentFrom(?x, ?y)` | |
| builtin | `swrlb:…` | `swrlb:greaterThan(?a, 17)` |

Builtins utiles : `swrlb:greaterThan`, `lessThan`, `equal`, `notEqual`, `add(?r, ?a, ?b)`, `subtract`, `multiply(?r, ?a, 2)` (le **résultat en premier**), `stringConcat`.

**Les règles à respecter** :
- **règle sûre** : toute variable de la tête doit apparaître dans le corps (A24 b est fausse sur ce point) ;
- **pas de négation** : SWRL est **monotone** et en monde ouvert, `NOT Touriste(?x)` n'existe pas (A24 c) ; pas de disjonction dans le corps (écrire deux règles) ;
- **pas de création d'individu** : une règle ne peut pas inventer une nouvelle visite ;
- elle ne peut pas exprimer « pour tous les prérequis » (quantification universelle) : il faut SPARQL avec `FILTER NOT EXISTS` (TD8).

Exemple qui croise tout (TD7, version corrigée de Maxime) :

```
MatchJoué(?m) ^ ButsVisiteuse(?m, ?b) ^ swrlb:multiply(?s, ?b, 2)
  -> scoreFinalVisiteuse(?m, ?s)
```
