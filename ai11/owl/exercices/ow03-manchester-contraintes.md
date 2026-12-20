# Ex 3 : contraintes en syntaxe de Manchester

A24, partie 3 : « fournissez au moins 4 contraintes avec ces constructeurs dans la syntaxe de Manchester » (disjointWith, equivalentTo, maxCardinality, minCardinality, allValuesFrom, someValuesFrom, hasValue). Le modèle donné par le sujet :

```
Class: <Classe Y>
    SubClassOf: <Propriété X> <Cardinalité XY> <Classe Z>
```

**La règle d'or** : dans `Class: Y SubClassOf: p some Z`, la propriété p part de **Y** (Y est dans son domaine). Vérifie toujours le sens de p avant d'écrire.

## 1 · A24, exercice 3 (2) : quatre contraintes

Avec les classes Guide, Touriste, Visiteur, VisiteGuidée, Langue et les propriétés organise (Guide → VisiteGuidée), maîtriseLangue (Guide → Langue), connaîtLangue (Touriste → Langue), reserve, écrivez au moins 4 contraintes.

<details class="corr"><summary>Voir la correction</summary>

Le corrigé officiel donne :

```
Class: ndp:Guide        SubClassOf: ndp:maîtriseLangue some ndp:Langue      ✓
Class: ndp:VisiteGuidée SubClassOf: ndp:organise exactly 1 ndp:Guide        ✗
Class: ndp:Touriste     SubClassOf: ndp:connaîtLangue min 1 ndp:Langue      ✓
Class: ndp:Guide        DisjointWith: ndp:Touriste                           ✓
```

La 2e est **à l'envers** : organise va du guide vers la visite. Écrite ainsi, elle dit « toute visite guidée organise exactement un guide ». Deux corrections :

```
Class: ndp:VisiteGuidée
    SubClassOf: inverse (ndp:organise) exactly 1 ndp:Guide
```

ou, en déclarant la propriété inverse `estOrganiséePar` (`ObjectProperty: ndp:estOrganiséePar InverseOf: ndp:organise`) :

```
Class: ndp:VisiteGuidée
    SubClassOf: ndp:estOrganiséePar exactly 1 ndp:Guide
```

Pour viser large, ajoute une contrainte avec chacun des autres constructeurs demandés :

```
Class: ndp:VisiteGuidée
    SubClassOf: ndp:aLangue only ndp:Langue                 (allValuesFrom)
Class: ndp:VisiteAnglaise
    EquivalentTo: ndp:VisiteGuidée and (ndp:aLangue value ndp:EN)   (hasValue)
Class: ndp:VisiteGuidée
    SubClassOf: ndp:aParticipant max 25 ndp:Visiteur         (maxCardinality)
```

</details>

## 2 · A24, exercice 3 (3) : foaf:Person

Trouvez une classe équivalente ou des sous-classes de `foaf:Person` et donnez un individu avec `foaf:firstName` et `foaf:surname`, en RDF/XML.

<details class="corr"><summary>Voir la correction</summary>

Le corrigé officiel dit « classe équivalente : ndp:Touriste ». C'est faux : `EquivalentTo` voudrait dire que **toute personne est une touriste**. Touriste, Guide et Visiteur sont des **sous-classes** de foaf:Person :

```
Class: ndp:Touriste  SubClassOf: foaf:Person
Class: ndp:Guide     SubClassOf: foaf:Person
Class: ndp:Visiteur  SubClassOf: foaf:Person
```

Une classe équivalente défendable serait une union qui couvre tout le monde, ou rien : « aucune classe du domaine n'est équivalente à foaf:Person » est une bonne réponse.

```xml
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:foaf="http://xmlns.com/foaf/0.1/">
  <rdf:Description rdf:about="http://www.exemple.org/NDP#Emma_Brown">
    <rdf:type rdf:resource="http://www.exemple.org/NDP#Touriste"/>
    <foaf:firstName>Emma</foaf:firstName>
    <foaf:surname>Brown</foaf:surname>
  </rdf:Description>
</rdf:RDF>
```

Pense à **déclarer `xmlns:foaf`** (le corrigé l'oublie). Avec Touriste ⊑ foaf:Person, le raisonneur déduit qu'Emma est une foaf:Person : pas besoin de l'écrire, mais ce n'est pas faux de le faire.

</details>

## 3 · À toi : traduire 8 phrases

Écris chaque phrase en Manchester. Propriétés : aEnfant, aPourMère, enseigne (Personne → UV), aPourResponsable (UV → Personne), aAnimal, mange.

1. Tout enseignant enseigne au moins une UV.
2. Une UV a exactement un responsable.
3. Un parent est une personne qui a au moins un enfant.
4. Un végétarien ne mange que des végétaux.
5. Une famille nombreuse a au moins trois enfants.
6. Un étudiant suit au plus 7 UV.
7. Les hommes et les femmes sont disjoints.
8. Un Compiégnois est une personne qui habite Compiègne.

<details class="corr"><summary>Voir la correction</summary>

```
1. Class: Enseignant     SubClassOf: enseigne some UV
2. Class: UV             SubClassOf: aPourResponsable exactly 1 Personne
3. Class: Parent         EquivalentTo: Personne and (aEnfant some Personne)
4. Class: Vegetarien     SubClassOf: mange only Vegetal
5. Class: FamilleNombreuse EquivalentTo: Famille and (aEnfant min 3)
6. Class: Etudiant       SubClassOf: suit max 7 UV
7. Class: Homme          DisjointWith: Femme
8. Class: Compiegnois    EquivalentTo: Personne and (habiteA value Compiegne)
```

Remarques :
- 3, 5, 8 sont des **définitions** (« est ») : `EquivalentTo`. 1, 2, 4, 6 sont des conditions (« tout X… ») : `SubClassOf`.
- 4 : `only` laisse passer un végétarien qui ne mange rien. Pour « mange quelque chose et uniquement des végétaux » : `mange some Vegetal and mange only Vegetal`.
- 8 : `value` car Compiègne est un **individu**, pas une classe.
- 2 : version OWL 2 qualifiée (`exactly 1 Personne`) ; en OWL 1 on écrit `exactly 1` et on laisse le range dire Personne.

</details>
