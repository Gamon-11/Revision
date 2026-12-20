# Ex 6 : écrire et corriger des règles SWRL

Au final, une ou trois règles (A24 : 3 règles, dont 2 corrigés officiels faux). Le barème regarde trois choses : les **atomes** bien écrits, une règle **sûre**, et **pas de négation**. Rappels dans le [mémo](/fiche.html?src=%2Fai11%2Fsparql%2Fexercices%2Fmemo-sparql-swrl.md).

Forme : `corps -> tête`, atomes séparés par `^`, variables `?x`. `Classe(?x)`, `propriété(?x, ?y)`, constantes permises (`connaîtLangue(?t, EN)`).

## Partie A · Écrire

1. (TD, UTC) Si une personne enseigne des UV, elle est professeur.
2. (TD, Ballon d'Or) Si un joueur ou une joueuse est dans la liste des concurrent(e)s d'un événement, il ou elle est un(e) concurrent(e). Propriétés : `a_concurent_femme`, `a_concurent_homme` (événement → OWLList), `hasContents` (OWLList → joueur), classe `concurrent`.
3. (TD, Ligue) Les buts des équipes visiteuses aux matchs joués sont doublés dans le score final. Données : `ButsDomicile`, `ButsVisiteuse` (MatchJoué → entier) ; à remplir : `scoreFinalDomicile`, `scoreFinalVisiteuse` (xsd:nonNegativeInteger).
4. Le frère d'un parent est un oncle : `aParent(?x, ?y)`, `aFrère(?y, ?z)` → `aOncle`.
5. Une personne de 18 ans ou plus est un Adulte (`aÂge` entier).
6. Deux personnes qui ont le même numéro de sécurité sociale sont la même personne.
7. Un guide qui maîtrise la langue d'une visite guidée est qualifié pour cette visite (A24 b, version juste).

## Partie B · Trouver l'erreur

Pour chaque règle, dis si elle est valide ; sinon, pourquoi, et corrige-la.

8. `Guide(?g) ^ maîtriseLangue(?g, ?l) -> organise(?g, ?v) ^ estLangue(?v, ?l)`
9. `connaîtLangue(?x, ?l) ^ NOT(Touriste(?x)) -> reserve(?x, Visite_0901_1)`
10. `MatchJoué(?match) ^ ButsVisiteuse(?match, ?butsVisiteuse) ^ swrlb:multiply(?scoreFinal, ?butsHôte, 2) -> ScoreFinal(?match, ?scoreFinal)`
11. `Personne(?x) ^ (Etudiant(?x) v Professeur(?x)) -> Adulte(?x)`
12. `Article(?a) ^ annee(?a, ?y) ^ swrlb:greaterThan(?y, 2020) -> Récent(?a)`
13. « Un étudiant qui n'est inscrit à aucune UV est en césure. »

<details class="corr"><summary>Voir la correction</summary>

### Partie A

```
1.  enseigne(?x, ?y) ^ UV(?y) -> Professeur(?x)
```
Le corrigé du TD écrit `personne(?x) ^ …` : la classe Personne n'existe pas dans UTCterms.owl, l'atome ne serait jamais vrai. Écris les noms de classe **exactement** comme dans l'ontologie (majuscule comprise).

```
2.  événement(?e) ^ a_concurent_femme(?e, ?l) ^ hasContents(?l, ?j) -> concurrent(?j)
    événement(?e) ^ a_concurent_homme(?e, ?l) ^ hasContents(?l, ?j) -> concurrent(?j)
```
« ou » dans la condition → **deux règles** (pas de disjonction dans le corps). Le corrigé officiel écrit `Joueur(?x) ^ OWLList(?y) ^ hasContents(?y, ?x) → Concurrent(?x)` : valide et plus court (toute liste convient, donc les deux genres d'un coup), mais il prendrait aussi les listes de classement ; et dans le fichier les classes s'écrivent `joueur` et `concurrent`, en minuscules.

```
3.  MatchJoué(?m) ^ ButsDomicile(?m, ?b) -> scoreFinalDomicile(?m, ?b)
    MatchJoué(?m) ^ ButsVisiteuse(?m, ?b) ^ swrlb:multiply(?s, ?b, 2) -> scoreFinalVisiteuse(?m, ?s)
```
Dans `swrlb:multiply`, le **résultat vient en premier** : `multiply(?s, ?b, 2)` veut dire ?s = ?b × 2. Le score domicile est recopié tel quel, sinon il reste vide.

```
4.  aParent(?x, ?y) ^ aFrère(?y, ?z) -> aOncle(?x, ?z)
```
Le cas typique qu'OWL ne sait pas dire en restriction simple (en OWL 2 il faudrait une chaîne de propriétés `aParent o aFrère SubPropertyOf aOncle`).

```
5.  Personne(?p) ^ aÂge(?p, ?a) ^ swrlb:greaterThanOrEqual(?a, 18) -> Adulte(?p)
```

```
6.  Personne(?x) ^ Personne(?y) ^ numSécu(?x, ?n) ^ numSécu(?y, ?n) -> sameAs(?x, ?y)
```
Équivalent OWL : déclarer `numSécu` comme **InverseFunctional** (pour une propriété de données, une clé `HasKey`). Rappel : OWL n'a pas l'hypothèse du nom unique, conclure sameAs est donc légitime.

```
7.  Guide(?g) ^ maîtriseLangue(?g, ?l) ^ VisiteGuidée(?v) ^ estLangue(?v, ?l) -> qualifiéPour(?g, ?v)
```

### Partie B

8. **Invalide** (corrigé A24). `?v` n'apparaît que dans la tête : règle **non sûre**. SWRL ne crée pas d'individu ; et « qualifié pour » n'est pas « organise ». Correction : la règle 7.
9. **Invalide** (corrigé A24). Pas de `NOT` en SWRL : le langage est **monotone** et le raisonneur est en **monde ouvert**, l'absence de `Touriste(Alice)` ne prouve pas qu'Alice n'est pas touriste. Correction : partir d'une classe positive, `Visiteur(?x) -> peutRéserver(?x, Visite_0901_1)` ; ou classe `NonTouriste ≡ not Touriste` avec `Visiteur DisjointWith Touriste` ; ou une requête SPARQL `FILTER NOT EXISTS`.
10. **Invalide** (corrigé officiel du TD). Deux fautes : `?butsHôte` n'est lié nulle part (la variable liée s'appelle `?butsVisiteuse`), et la propriété `ScoreFinal` n'existe pas, l'énoncé fait créer `scoreFinalVisiteuse`. L'ordre des arguments de multiply, lui, est bon. Correction : `MatchJoué(?m) ^ ButsVisiteuse(?m, ?b) ^ swrlb:multiply(?s, ?b, 2) -> scoreFinalVisiteuse(?m, ?s)`.
11. **Invalide** : pas de « ou » (`v`) dans le corps. Deux règles : `Etudiant(?x) -> Adulte(?x)` et `Professeur(?x) -> Adulte(?x)`. Remarque : ici, ce sont de simples subClassOf, OWL/RDFS suffit sans règle.
12. **Valide** : ?y est lié par `annee`, le builtin compare, ?a est dans le corps. (Si les années sont typées `xsd:gYear`, la comparaison numérique peut échouer selon l'outil : utilise un entier.)
13. **Impossible en SWRL** : « aucune » est une négation / un quantificateur universel. Monde fermé → SPARQL :
```sparql
SELECT ?e WHERE {
  ?e a ex:Etudiant .
  FILTER NOT EXISTS { ?e ex:inscrit ?uv }
}
```
En OWL on peut définir `EnCésure ≡ Etudiant and (inscrit max 0 UV)`, mais en monde ouvert le raisonneur ne classera personne tant qu'on ne lui a pas dit qu'il n'y a pas d'autres inscriptions.

**À retenir pour la copie** : quand une règle demandée est impossible, **dis-le et explique pourquoi** (monotonie, monde ouvert), puis propose l'alternative. C'est exactement ce que le correcteur attend sur A24 c.

</details>
