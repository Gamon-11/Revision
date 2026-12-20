# Ex 2 : transitive, symétrique, fonctionnelle ?

Tombé en A23 (tableau, 2 points) et A24 (trouver une propriété par type). Pour chaque propriété, pose les quatre questions du mémo, dans cet ordre :

1. **Transitive** : si A p B et B p C, a-t-on A p C ?
2. **Symétrique** : si A p B, a-t-on B p A ? (impossible si domaine ≠ range)
3. **Fonctionnelle** : un même sujet peut-il avoir deux valeurs différentes ? Si non, fonctionnelle.
4. **Inverse fonctionnelle** : deux sujets différents peuvent-ils avoir la même valeur ? Si non, inverse fonctionnelle.

## 1 · Le tableau de A23 (exercice 1)

```xml
<owl:ObjectProperty rdf:ID="ami">
  <rdf:type rdf:resource="owl:????????Property"/>
  <rdfs:domain rdf:resource="#chien"/>
  <rdfs:range rdf:resource="#chat"/>
</owl:ObjectProperty>

<owl:ObjectProperty rdf:ID="envoyé-à">
  <rdf:type rdf:resource="owl:????????Property"/>
  <owl:inverseOf rdf:resource="#envoyé-par"/>
</owl:ObjectProperty>

<owl:ObjectProperty rdf:ID="nombre_courrier_envoyé">
  <rdf:type rdf:resource="owl:????????Property"/>
  <rdfs:domain rdf:resource="#courrier"/>
  <rdfs:range rdf:resource="#Valeur"/>
</owl:ObjectProperty>

<owl:ObjectProperty rdf:ID="localisé-à">
  <rdf:type rdf:resource="owl:????????Property"/>
  <rdfs:domain rdf:resource="owl:Thing"/>
  <rdfs:range rdf:resource="#Région"/>
</owl:ObjectProperty>
<Région rdf:ID="Oise"><localisé-à rdf:resource="#Picardie"/></Région>
<Région rdf:ID="Picardie"><localisé-à rdf:resource="#Hauts-de-France"/></Région>
```

Classez (1) ami, (2) envoyé-à, (3) owl:inverseOf, (4) nombre_courrier_envoyé, (5) localisé-à dans une ou plusieurs des classes Transitive, Symmetric, Functional, InverseFunctional.

<details class="corr"><summary>Voir la correction</summary>

| | Transitive | Symmetric | Functional | InverseFunctional |
| --- | --- | --- | --- | --- |
| (1) ami | | | | |
| (2) envoyé-à | | | ✓ | |
| (3) owl:inverseOf | | ✓ | | |
| (4) nombre_courrier_envoyé | | | ✓ | |
| (5) localisé-à | ✓ | | | |

**Justifications** (une ligne par case, c'est ce qui est noté) :

1. **ami** (chien → chat) : l'amitié est symétrique dans la vie, mais ici **domaine ≠ range**. Déclarée symétrique, elle ferait de chaque chat ami un chien (et de chaque chien un chat). Pas transitive (les amis de mes amis…), pas fonctionnelle (un chien peut avoir plusieurs amis chats), pas inverse fonctionnelle. Réponse : **aucune**. Si tu coches Symmetric, écris pourquoi c'est un piège, sinon tu perds le point.
2. **envoyé-à** (courrier → destinataire) : un courrier est envoyé à **un** destinataire : **fonctionnelle**. Pas inverse fonctionnelle (une personne reçoit plusieurs courriers). Pas symétrique, pas transitive. Remarque bonus : l'inverse d'une propriété fonctionnelle est inverse fonctionnelle. Or l'inverse de « courrier envoyé-à personne » va de la personne au courrier (« a reçu ») ; « envoyé-par » (courrier → expéditeur) n'est pas vraiment son inverse, c'est une faute de nommage du sujet.
3. **owl:inverseOf** : si p inverseOf q, alors q inverseOf p : **symétrique**. (C'est d'ailleurs ainsi qu'elle est définie dans le vocabulaire OWL.)
4. **nombre_courrier_envoyé** (courrier → valeur) : une seule valeur par sujet : **fonctionnelle**. Remarque bonus : une valeur numérique devrait être une `owl:DatatypeProperty` vers `xsd:nonNegativeInteger`, pas une propriété d'objet.
5. **localisé-à** : Oise → Picardie → Hauts-de-France, donc Oise localisé-à Hauts-de-France : **transitive**. Elle ne peut pas être fonctionnelle (l'Oise aurait deux valeurs, Picardie et Hauts-de-France).

</details>

## 2 · Une propriété par type (A24, exercice 3 (1))

Connaissances : une visite guidée de Notre-Dame est organisée par Jean Dupont, qui maîtrise le français et l'anglais. Emma, touriste anglaise, connaît un autre touriste, David. Jean travaille pour l'agence Guides de Paris, affiliée à l'office du tourisme. Tous les guides d'une même agence sont collègues. Chaque visite a un identifiant unique (VISITE0901).

Trouvez une propriété pour chaque type.

<details class="corr"><summary>Voir la correction</summary>

**Ce que dit le corrigé officiel, et ce qu'il faut en penser** :

| Type | Corrigé officiel | Verdict |
| --- | --- | --- |
| Transitive | collègueDe | ✓ (A collègue de B, B de C ⇒ A de C, puisqu'ils sont dans la même agence). Elle est aussi **symétrique**. |
| Symmetric | connaît | ✓ accepté dans ce contexte (Emma connaît David ⇒ David connaît Emma). En réalité « connaître » n'est pas toujours réciproque : collègueDe est un meilleur exemple. |
| Functional | organise | ✗ fonctionnelle voudrait dire qu'un guide n'organise **qu'une seule visite** dans toute sa vie. « À un moment donné » ne s'exprime pas en OWL. |
| InverseFunctional | identifiantVisite | ✗ en OWL DL, InverseFunctional est réservé aux propriétés **d'objet** ; un identifiant est une donnée. |

**Réponse à donner** :
- Transitive : `ndp:collègueDe` (et symétrique), ou `ndp:affiliéeA` si l'on veut qu'une agence affiliée à un office affilié… soit affiliée.
- Symmetric : `ndp:collègueDe` ou `ndp:connaît`.
- Functional : `ndp:identifiantVisite` (une visite a un seul identifiant), ou `ndp:estOrganiséePar` (une visite a un seul guide), ou `ndp:aDate`.
- InverseFunctional : **`ndp:organise`** : une visite n'est organisée que par un seul guide, donc si g1 organise v et g2 organise v, alors g1 = g2. C'est exactement la définition. Attention, `ndp:travaillePour` ne l'est pas : une agence a plusieurs guides.

Pour l'identifiant unique, l'outil OWL 2 propre est `HasKey` : `Class: VisiteGuidée HasKey: identifiantVisite`.

</details>

## 3 · À toi : 8 propriétés

Classe chaque propriété (il peut y avoir plusieurs cases ou aucune) : aPourMère, ancêtreDe, mariéÀ, numéroÉtudiant (Étudiant → valeur), voisinDe, aPourCapitale (Pays → Ville), estPartieDe, auteurDe.

<details class="corr"><summary>Voir la correction</summary>

| Propriété | T | S | F | IF | Pourquoi |
| --- | --- | --- | --- | --- | --- |
| aPourMère | | | ✓ | | une seule mère biologique ; une mère a plusieurs enfants |
| ancêtreDe | ✓ | | | | l'ancêtre de mon ancêtre est mon ancêtre |
| mariéÀ | | ✓ | ✓ | ✓ | réciproque ; un seul conjoint (en France) dans les deux sens |
| numéroÉtudiant | | | ✓ | (✓) | un numéro par étudiant ; unique, mais IF interdit sur une donnée en OWL DL (HasKey) |
| voisinDe | | ✓ | | | réciproque, pas transitif (le voisin de mon voisin…) |
| aPourCapitale | | | ✓ | ✓ | une capitale par pays, une ville n'est capitale que d'un pays |
| estPartieDe | ✓ | | | | une pièce de la roue est une pièce de la voiture |
| auteurDe | | | | | plusieurs œuvres, plusieurs auteurs |

</details>
