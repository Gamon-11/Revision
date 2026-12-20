# Ex 4 : visites de Notre-Dame (final A24, partie 4)

Le sujet le plus récent, et le plus proche de ce qui t'attend. Le corrigé officiel est intégré au PDF : il est repris ici **avec ses erreurs corrigées** (signalées).

## Les données (extrait du fichier)

Préfixe `ndp: <http://www.exemple.org/NDP#>`.

| Individu | Type | Propriétés |
| --- | --- | --- |
| Jean_Dupont | Guide | maîtriseLangue EN, FR ; organise Visite_0901 |
| Maria_Gomez | Guide | maîtriseLangue ES, FR ; organise Visite_1001 |
| Robert_Johnson | Touriste | connaîtLangue EN, ES ; reserve Visite_1001 |
| Emma_Brown | Touriste | connaîtLangue EN ; reserve Visite_0901 |
| Alice_Martin | Visiteur | connaîtLangue FR ; reserve Visite_0901_1 |
| EN, ES, FR | Langue | |
| Visite_0901 | VisiteGuidée | estDate « 2025-01-09T14:00:00 » |
| Visite_0901_1 | VisiteLibre | estDate « 2025-01-09T11:00:00 » |
| Visite_1001 | VisiteGuidée | estDate « 2025-01-10T10:00:00 » |

Attention : les dates sont des **littéraux non typés** (pas de `rdf:datatype`). Pour les comparer, il faut comparer la chaîne exacte ou la convertir.

## Questions

1. Requête : tous les individus qui participent à la visite guidée du 9 janvier 2025 à 14h00.
2. Requête : tous les individus qui connaissent **ou** maîtrisent l'anglais.
3. Requête : les individus qui effectueront une visite **non guidée**.
4. Règles SWRL :
   - a. Si un touriste connaît l'anglais, il peut participer à la visite du 9 janvier 2025 à 14h00.
   - b. Si un guide maîtrise une langue, il est qualifié pour organiser une visite dans la même langue.
   - c. Si un individu n'est pas un touriste, il peut réserver la visite libre du 9 janvier 2025 à 11h00.
5. (bonus) Donne le résultat de chaque requête sur l'extrait.

<details class="corr"><summary>Voir la correction</summary>

### 1 · Participants à la visite de 14h

```sparql
PREFIX ndp: <http://www.exemple.org/NDP#>
SELECT DISTINCT ?individu
WHERE {
  ?visite a ndp:VisiteGuidée ;
          ndp:estDate "2025-01-09T14:00:00" .
  ?individu ndp:reserve ?visite .
}
```

Le corrigé officiel écrit directement `?individu ndp:reserve ndp:Visite_0901` : accepté, mais retrouver la visite **par sa date** montre que tu utilises les données de l'énoncé. Si tu considères que le guide « participe » aussi, ajoute `{ ?individu ndp:reserve ?visite } UNION { ?individu ndp:organise ?visite }` et dis-le.

Résultat : **Emma_Brown** (et Jean_Dupont avec la variante UNION).

### 2 · Anglais connu ou maîtrisé

```sparql
PREFIX ndp: <http://www.exemple.org/NDP#>
SELECT DISTINCT ?individu
WHERE {
  { ?individu ndp:connaîtLangue ndp:EN }
  UNION
  { ?individu ndp:maîtriseLangue ndp:EN }
}
```

Variante plus courte : `?individu ndp:connaîtLangue|ndp:maîtriseLangue ndp:EN` (chemin « ou »).
Résultat : **Jean_Dupont, Robert_Johnson, Emma_Brown**. Le corrigé écrit `htp://` dans le PREFIX : avec cette faute, la requête ne renvoie rien.

### 3 · Visite non guidée

```sparql
PREFIX ndp: <http://www.exemple.org/NDP#>
SELECT DISTINCT ?individu
WHERE {
  ?individu ndp:reserve ?visite .
  FILTER NOT EXISTS { ?visite a ndp:VisiteGuidée }
}
```

Résultat : **Alice_Martin**. Variante positive : `?visite a ndp:VisiteLibre`. Les deux donnent ici la même chose ; la version NOT EXISTS colle mieux au mot « non ». SPARQL raisonne en **monde fermé sur le graphe** : ce qui n'est pas écrit est faux pour lui (contrairement au raisonneur OWL).

### 4 · Règles SWRL

**a.** Le corrigé :

```
ndp:Touriste(?t) ^ ndp:connaîtLangue(?t, ndp:EN) -> ndp:reserve(?t, ndp:Visite_0901)
```

La syntaxe est correcte (une constante est permise dans un atome). Mais « **peut** participer » n'est pas « a réservé » : la règle crée des réservations qui n'existent pas (Robert se retrouve inscrit à Visite_0901). Mieux, avec une nouvelle propriété :

```
ndp:Touriste(?t) ^ ndp:connaîtLangue(?t, ndp:EN) -> ndp:peutParticiper(?t, ndp:Visite_0901)
```

Elle conclut pour Emma et Robert.

**b.** Le corrigé est **faux** :

```
ndp:Guide(?g) ^ ndp:maîtriseLangue(?g, ?langue) -> ndp:organise(?g, ?visite) ^ ndp:estLangue(?visite, ?langue)
```

`?visite` n'apparaît que dans la tête : une règle SWRL doit être **sûre** (toute variable de la tête est liée dans le corps). SWRL ne crée pas d'individu nouveau. Il faut mettre la visite et sa langue dans le corps, et conclure une qualification, pas une organisation :

```
ndp:Guide(?g) ^ ndp:maîtriseLangue(?g, ?l) ^ ndp:VisiteGuidée(?v) ^ ndp:estLangue(?v, ?l) -> ndp:qualifiéPour(?g, ?v)
```

(`estLangue` et `qualifiéPour` ne sont pas dans l'extrait : il faut les déclarer, dis-le sur la copie.)

**c.** Le corrigé est **impossible** en SWRL :

```
ndp:connaîtLangue(?x, ?l) ^ NOT(ndp:Touriste(?x)) -> ndp:reserve(?x, ndp:Visite_0901_1)
```

SWRL est **monotone** et n'a **pas de négation** : en monde ouvert, « Alice n'est pas déclarée touriste » ne veut pas dire qu'elle n'en est pas une. Trois façons honnêtes de répondre :

1. Passer par une classe positive : `ndp:Visiteur(?x) -> ndp:peutRéserver(?x, ndp:Visite_0901_1)`.
2. En OWL, déclarer `NonTouriste ≡ not Touriste` **et** `Visiteur DisjointWith Touriste` ; le raisonneur classe alors Alice dans NonTouriste, et la règle `ndp:NonTouriste(?x) -> ndp:peutRéserver(?x, ndp:Visite_0901_1)` marche. Sans la disjonction, il ne peut rien conclure.
3. Faire le travail en SPARQL : `?x ndp:connaîtLangue ?l . FILTER NOT EXISTS { ?x a ndp:Touriste }` (monde fermé).

Résultat attendu sur l'extrait : **Alice_Martin**.

</details>
