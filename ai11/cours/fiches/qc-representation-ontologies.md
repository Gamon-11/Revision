# Questions de cours : représentation, SBC et ontologies (CM01, CM02)

Les questions tirées des CM01 et CM02 et des annales A18, A19, A22, A23, A24.

## 1 · Représenter les connaissances

### Q1. À quoi sert la représentation des connaissances ? Précisez les 2 étapes de sa mise en œuvre. (A19, A24)

<details class="corr"><summary>Voir la réponse</summary>

**Utilité** (corrigé A24) : c'est le moyen indispensable pour dépasser la gestion des informations et entreprendre celle des connaissances. Pour échanger, transmettre ou traiter des connaissances, il faut les représenter sur un **support externe à notre cerveau**, sous une forme transmissible (à un humain) ou traitable (par une machine).

**Les 2 étapes** : définir un langage symbolique.
1. **Une syntaxe (grammaire)** : l'ensemble des expressions acceptables, construites en combinant les symboles d'un lexique. Ex : en français, l'alphabet et les mots, puis les règles de grammaire.
2. **Une sémantique** : une méthode qui donne un sens aux expressions de la grammaire.

Formule du cours : représentation symbolique = **langage de description + interprétation intentionnelle**. La machine manipule les symboles mécaniquement ; c'est l'humain qui leur donne du sens.

</details>

### Q2. Quelles sont les composantes d'un système formel ?

<details class="corr"><summary>Voir la réponse</summary>

1. Un **alphabet** ;
2. un procédé de construction des expressions (**grammaire**) ;
3. un ensemble d'**axiomes** ;
4. un ensemble de **règles d'inférence**.

</details>

### Q3. Qu'est-ce que le niveau connaissance de Newell ?

<details class="corr"><summary>Voir la réponse</summary>

**Newell (1982)** distingue :
- le **niveau connaissance** : le modèle conceptuel, la connaissance vue comme un objet manipulable, indépendamment du code ;
- le **niveau symbolique** : programmes, structures de données, code exécutable.

Principe de rationalité : un agent choisit une action s'il sait qu'elle lui permet d'atteindre un de ses buts.

</details>

## 2 · Bases de connaissances et SBC

### Q4. Qu'est-ce qu'une base de connaissances ? (A22)

<details class="corr"><summary>Voir la réponse</summary>

Un ensemble structuré de connaissances d'un domaine, en deux parties :
- la **TBox** (terminologie, le schéma) : les concepts, les propriétés et leurs liens, c'est l'ontologie. Ex : `Enseignant rdfs:subClassOf Personnel`, `enseigne rdfs:domain Enseignant` ;
- l'**ABox** (assertions, les faits) : les individus et leurs relations. Ex : `Marc rdf:type Enseignant`, `Marc enseigne AI11`, `Juli estAgé "34"^^xsd:integer`.

Astuce des notes de TD : une ontologie remplie d'individus n'est plus seulement une ontologie, c'est une **base de connaissances** (TBox + ABox).

</details>

### Q5. Qu'est-ce qu'un système à base de connaissances ? Composition et rôle de son modèle conceptuel. (A18)

<details class="corr"><summary>Voir la réponse</summary>

Un **SBC** est un système informatique qui exploite une base de connaissances **explicite et séparée du programme**, avec un **moteur d'inférence** qui raisonne dessus pour résoudre des problèmes d'un domaine (ex : système expert).

**Modèle conceptuel** :
- composition : **connaissances du domaine** (concepts, relations, faits) + **connaissances de raisonnement** (comment résoudre la tâche) ;
- rôle : **intermédiaire** entre les connaissances humaines (l'expertise) et le code. On modélise au niveau connaissance, puis on opérationnalise (méthode **KADS**, 1989-1993).

Les 3 verrous de conception d'un SBC : **élicitation** (recueillir l'expertise), **modélisation** (niveau connaissance), **opérationnalisation** (niveau programme).

</details>

### Q6. D'où viennent les connaissances et comment les recueille-t-on ?

<details class="corr"><summary>Voir la réponse</summary>

| Origine | Recueil |
| --- | --- |
| les **experts** (savoirs tacites, heuristiques) | observation, entretiens, analyse de l'activité |
| les **documents** (procédures, rapports) | analyse documentaire |
| les **données** accumulées | fouille de données (*data mining*) |

Acquisition (élicitation) : transfert méthodique de l'expertise humaine vers un programme. Apprentissage automatique : extraction automatique à partir des données.

</details>

## 3 · Ontologies

### Q7. Qu'est-ce qu'une ontologie ? De quoi est-elle composée ? À quoi sert-elle ? Illustrez. (A18, A23)

<details class="corr"><summary>Voir la réponse</summary>

**Définition** : « une spécification explicite d'une conceptualisation » (**Gruber, 1993**). Conceptualisation : un modèle abstrait d'une partie du monde. Spécification explicite : formalisée sans ambiguïté dans un langage formel. Studer (1998) ajoute : **formelle et partagée** par une communauté.

**Composition** : O = (Sc, H, Sr, A) : des **concepts** (classes), une **hiérarchie** de subsomption, des **relations** (propriétés), des **axiomes** (contraintes). On y ajoute des instances pour obtenir une base de connaissances.

**Utilité** :
- vocabulaire commun : **compréhension partagée** entre humains et entre machines ;
- **interopérabilité** et intégration de données ;
- **annotation et indexation** de ressources, recherche par concept plutôt que par mot-clé ;
- **raisonnement** : déduire de nouvelles connaissances, vérifier la cohérence ;
- réutilisation et capitalisation.

**Illustration** : classes Personne, Enseignant ⊑ Personne, Cours ; propriété enseigne(Enseignant, Cours) ; axiome « tout cours a au moins un enseignant ».

</details>

### Q8. Quelles sont les principales étapes pour construire une ontologie ? (A19, A22)

<details class="corr"><summary>Voir la réponse</summary>

Méthodologie d'**Uschold et Gruninger (1996)** :

1. **Identifier le but et la portée** : pourquoi, pour quels usages et quels utilisateurs. Écrire les **questions de compétence** (les questions en langage naturel auxquelles l'ontologie devra répondre).
2. **Construire** : **capture** (identifier concepts et relations, approche *middle-out* : partir des termes pivots puis généraliser et spécialiser), **codage** (dans un langage formel, OWL), **intégration** (réutiliser des ontologies existantes, ex : FOAF).
3. **Évaluer** : **vérification** (techniquement correcte) et **validation** (répond aux besoins et aux questions de compétence). Critères : cohérence, extensibilité, engagement ontologique minimal.
4. **Documenter** : définitions, hypothèses, choix de conception.

</details>

### Q9. Quels types d'ontologies distingue-t-on ?

<details class="corr"><summary>Voir la réponse</summary>

Selon l'**objet** : de haut niveau (*upper*, ex : BFO, SUMO), générique ou noyau (ex : CIDOC-CRM), de **domaine** (ex : TOVE), d'**application** (une tâche précise).

Selon le **degré de formalisation** : informelle, semi-informelle, semi-formelle, formelle.

Selon la **granularité** : légère (taxonomie, concepts clés) ou lourde (vocabulaire riche, contraintes logiques).

Paradoxe de la réutilisabilité : plus une ontologie est générale, plus elle est réutilisable, mais moins elle est directement utilisable.

</details>

### Q10. Quels rôles peuvent jouer les ontologies dans une mémoire organisationnelle ? (A19)

<details class="corr"><summary>Voir la réponse</summary>

- **Structurer** la mémoire : l'ontologie est son squelette conceptuel.
- **Indexer et annoter** les ressources (documents, personnes, projets) par ses concepts.
- Offrir un **vocabulaire commun** à tous les membres.
- Faciliter la **recherche et la navigation** par concepts, donc la diffusion vers les bonnes personnes.
- Permettre des **inférences** : retrouver une ressource indexée par un sous-concept.

Ex : MEMORAe (UTC).

</details>

### Q11. En quoi une ontologie peut-elle servir la capitalisation des connaissances ? (A22)

<details class="corr"><summary>Voir la réponse</summary>

Reprendre les 4 verbes de **Grundstein** :
- **repérer** : l'ontologie modélise les concepts clés et rend visibles les connaissances du domaine ;
- **préserver** : elle explicite et formalise la connaissance durablement, indépendamment des personnes ;
- **valoriser** : elle indexe les ressources, facilite l'accès et la réutilisation, permet le raisonnement ;
- **actualiser** : elle évolue avec son cycle de vie.

Elle sert de cadre à une mémoire d'entreprise.

</details>

### Q12. À quoi sert un raisonneur ? Citez-en.

<details class="corr"><summary>Voir la réponse</summary>

Il vérifie la **cohérence** logique (consistance, classes insatisfiables), **déduit** la hiérarchie implicite (classification) et l'appartenance des individus, et permet d'interroger l'ontologie. Exemples : **HermiT**, **Pellet**, FaCT++, RacerPro. Éditeurs : **Protégé** (Stanford), TopBraid Composer.

</details>
