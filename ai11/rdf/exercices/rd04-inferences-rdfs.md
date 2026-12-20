# Ex 5 : inférences RDFS

« Donnez les triplets que l'on peut inférer grâce à RDFS » : A21 (2 points), A23, TD3. Méthode du mémo : individu par individu, appliquer domain, range, subPropertyOf, puis remonter par subClassOf, et recommencer avec les nouveaux triplets.

## 1 · Les 7 triplets (A21, 2 points)

```
c:creator  rdfs:domain  c:Person
i:Man241   c:creator    i:Image262

c:author   rdfs:subPropertyOf  c:creator
c:author   rdfs:range          c:Document
i:Woman297 c:author            i:Book812

c:aSoutenu rdfs:domain  c:Docteur
c:aSoutenu rdfs:range   c:These
i:Woman297 c:aSoutenu   i:t217

c:nbDeRoues rdfs:domain c:Vehicule
i:Man241    c:nbDeRoues "4"^^xsd:integer
```

Donnez les 7 triplets que l'on peut inférer.

<details class="corr"><summary>Voir la correction</summary>

| # | Triplet inféré | Règle et triplets utilisés |
| --- | --- | --- |
| 1 | i:Man241 rdf:type c:Person | domain de creator |
| 2 | i:Woman297 c:creator i:Book812 | author subPropertyOf creator |
| 3 | i:Woman297 rdf:type c:Person | domain de creator, appliqué au triplet 2 |
| 4 | i:Book812 rdf:type c:Document | range de author |
| 5 | i:Woman297 rdf:type c:Docteur | domain de aSoutenu |
| 6 | i:t217 rdf:type c:These | range de aSoutenu |
| 7 | i:Man241 rdf:type c:Vehicule | domain de nbDeRoues |

**Les deux pièges** :
- Le triplet 3 n'apparaît qu'en **deuxième passe** : il faut d'abord inférer 2, puis lui appliquer le domain de creator. C'est le plus souvent oublié.
- Le triplet 7 est absurde (un homme est un véhicule) mais **RDFS l'infère quand même** : domain n'est pas une contrainte, c'est une règle d'inférence. Écris-le, et ajoute une ligne : « RDFS ne vérifie pas, il déduit : le domaine de nbDeRoues est mal choisi ou la donnée est fausse ». C'est la remarque qui fait passer de 1 à 2 points.

Il n'y a pas de range pour creator : rien à déduire sur i:Image262. Et i:Book812 n'est pas typé par creator (pas de range sur creator).

</details>

## 2 · Mini-cas : vrai ou faux ?

Pour chaque cas, dis ce que RDFS infère, ou rien.

1. `ex:mange rdfs:range ex:Aliment` et `ex:Paul ex:mange "pomme"`.
2. `ex:enseigne rdfs:domain ex:Enseignant`, `ex:enseigne rdfs:domain ex:Chercheur`, `ex:Luc ex:enseigne ex:AI11`.
3. `ex:Chat rdfs:subClassOf ex:Animal`, `ex:Animal rdfs:subClassOf ex:EtreVivant`, `ex:Tom rdf:type ex:Chat`.
4. `ex:pereDe rdfs:subPropertyOf ex:parentDe`, `ex:parentDe rdfs:domain ex:Personne`, `ex:Jean ex:pereDe ex:Paul`.
5. `ex:Paul ex:parentDe ex:Jean` avec les déclarations du cas 4. Peut-on inférer `ex:Paul ex:pereDe ex:Jean` ?

<details class="corr"><summary>Voir la correction</summary>

1. **Rien d'utile** : l'objet est un littéral. La règle range voudrait typer « pomme » comme Aliment, mais un littéral ne peut pas être sujet d'un triplet. En pratique, c'est un signe de modélisation incohérente (range = classe, objet = littéral).
2. `ex:Luc rdf:type ex:Enseignant` **et** `ex:Luc rdf:type ex:Chercheur`. Deux domaines = **intersection** : tout sujet de enseigne est les deux à la fois. Si l'on voulait « Enseignant ou Chercheur », il fallait une union OWL.
3. `ex:Tom rdf:type ex:Animal`, `ex:Tom rdf:type ex:EtreVivant`, et `ex:Chat rdfs:subClassOf ex:EtreVivant` (transitivité).
4. `ex:Jean ex:parentDe ex:Paul` (subPropertyOf), puis `ex:Jean rdf:type ex:Personne` (domain de parentDe, deuxième passe).
5. **Non**. subPropertyOf ne marche que dans un sens : tout pereDe est un parentDe, pas l'inverse. Paul peut être la mère.

</details>

## 3 · À toi : une chaîne complète

```
ex:Musicien   rdfs:subClassOf     ex:Artiste
ex:Artiste    rdfs:subClassOf     ex:Personne
ex:joueDe     rdfs:domain         ex:Musicien
ex:joueDe     rdfs:range          ex:Instrument
ex:Guitare    rdfs:subClassOf     ex:Instrument
ex:composeur  rdfs:subPropertyOf  ex:auteurDe
ex:auteurDe   rdfs:range          ex:Oeuvre

ex:Ana        ex:joueDe     ex:G1
ex:G1         rdf:type      ex:Guitare
ex:Ana        ex:composeur  ex:Sonate3
```

Donnez tous les triplets inférés sur les individus et les classes, avec la règle.

<details class="corr"><summary>Voir la correction</summary>

| Triplet inféré | Règle |
| --- | --- |
| ex:Musicien rdfs:subClassOf ex:Personne | transitivité |
| ex:Ana rdf:type ex:Musicien | domain de joueDe |
| ex:Ana rdf:type ex:Artiste | subClassOf |
| ex:Ana rdf:type ex:Personne | subClassOf |
| ex:G1 rdf:type ex:Instrument | range de joueDe (et aussi subClassOf de Guitare) |
| ex:Ana ex:auteurDe ex:Sonate3 | composeur subPropertyOf auteurDe |
| ex:Sonate3 rdf:type ex:Oeuvre | range de auteurDe, sur le triplet précédent |

Dix déclarations, sept inférences : compte-les et vérifie que chacune a sa règle.

</details>
