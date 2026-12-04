# Questions de cours : agents, SMA et simulation

Les questions de cours tirées des CM00 (intro), CM03 (communication, rappels) et CM « Simulation multi-agent », et des annales P18, P19, A21 et A23. Réponds à voix haute ou sur papier, puis ouvre la réponse. Les réponses sont calibrées « 5 lignes max » comme l'exige le sujet.

## 1 · Agents

### Q1. Qu'est-ce qu'un agent ?

<details class="corr"><summary>Voir la réponse</summary>

Un agent est une **entité autonome**, **située** dans un environnement qu'elle **perçoit** (percepts, actions épistémiques) et sur lequel elle peut **agir**, dont elle a une vision **potentiellement partielle**, et qui agit de façon **rationnelle** (« autonome et flexible ») pour atteindre des **buts qui lui sont propres**.

Conséquences à citer : vision partielle ⇒ il faut modéliser ses **croyances** et leur évolution ; buts propres ⇒ il faut modéliser ses **préférences**.

</details>

### Q2. Qu'est-ce qu'un système multi-agent ? Pourquoi « au moins 3 » agents ?

<details class="corr"><summary>Voir la réponse</summary>

Un SMA est un système composé de **plusieurs agents qui interagissent** entre eux dans un **environnement commun**, selon des règles définies. Les agents peuvent avoir des perceptions, des actions et des buts différents, voire antagonistes, et les ressources peuvent être limitées.

« Plusieurs » = au moins 3 (jusqu'à des millions) : avec 1 ou 2 agents on parle plutôt d'interaction homme/machine ou machine/machine (Anne Nicole).

Problèmes propres aux SMA : partage et accès aux ressources, synchronisation, idéalement **sans point centralisateur**, donc besoin de **protocoles de communication**.

</details>

### Q3. Citer des types d'agents. Différence entre agent réactif et cognitif ?

<details class="corr"><summary>Voir la réponse</summary>

Types (CM00) : **réactifs/réflexes**, **fondés sur des buts**, **fondés sur l'utilité**, **rationnels**, **capables d'apprentissage**.

- **Réactif** : réagit directement aux perceptions par des règles stimulus → action, sans représentation explicite du monde ni raisonnement. Simple, rapide, robuste ; l'intelligence émerge du collectif (fourmis).
- **Cognitif** : possède une **représentation explicite** de son environnement et des autres (croyances), des **buts** ou désirs, et **délibère** (planifie, raisonne, communique) pour choisir ses actions. Plus riche, plus coûteux.

C'est un continuum : « autonomie et rationalité relatives, de l'agent réactif à l'agent cognitif ».

</details>

### Q4. (A21) Exemples d'agents cognitifs ou non dans le jeu vidéo. Les Sims sont-ils cognitifs ?

<details class="corr"><summary>Voir la réponse</summary>

- **Non cognitifs (réactifs)** : les fantômes de Pac-Man (règles de poursuite fixes), les gardes qui suivent un trajet et tirent quand ils voient le joueur, les ennemis de Space Invaders.
- **Plutôt cognitifs** : les compagnons ou PNJ qui planifient (F.E.A.R., planificateur GOAP), les adversaires de jeux de stratégie qui raisonnent sur l'état du jeu.
- **Les Sims** : ils ont des **besoins** (faim, sommeil, social) qui jouent le rôle de buts, et choisissent l'action dont l'**utilité** satisfait le mieux ces besoins, en tenant compte des objets de la maison. Ce sont des agents **fondés sur l'utilité**, avec une part cognitive (buts, choix), mais sans vraie planification à long terme ni croyances sur les autres : **cognitifs limités**. Ce qui compte est de justifier par ces critères.

</details>

### Q5. (A21) Pourquoi utiliser des agents cognitifs dans les environnements virtuels de formation ?

<details class="corr"><summary>Voir la réponse</summary>

Pour simuler des **comportements humains crédibles** (collègues, patients, clients) avec des buts, des croyances et parfois des émotions, qui **réagissent de façon cohérente aux actions de l'apprenant** et ne se contentent pas d'un script. Leur raisonnement est **explicable** (on peut dire pourquoi l'agent a agi ainsi, utile pour le débriefing) et permet de générer des **scénarios variés et adaptés** au niveau de l'apprenant. Exemple : formation au geste d'urgence, à la gestion de crise, à la relation client.

</details>

### Q6. (A24) Qu'est-ce qu'un agent rationnel ?

<details class="corr"><summary>Voir la réponse</summary>

Un agent est **rationnel** s'il choisit, parmi les actions possibles, celle qui **maximise son utilité espérée** (sa mesure de performance), compte tenu de ses perceptions et de ses connaissances. Il ne cherche que son propre intérêt (A23 : « ils cherchent uniquement à maximiser leur gain personnel »). Rationnel ne veut pas dire omniscient : il fait au mieux avec ce qu'il sait.

</details>

## 2 · Environnement

### Q7. (P18) Donner quatre dimensions de l'environnement d'un SMA.

<details class="corr"><summary>Voir la réponse</summary>

Chaque dimension est une paire à choisir (Russell & Norvig) :

| Dimension | Définition |
| --- | --- |
| **Entièrement / partiellement observable** | Les capteurs donnent-ils l'état complet ? |
| **Déterministe / stochastique** | L'état suivant est-il entièrement fixé par l'état courant et les actions des agents ? |
| **Épisodique / séquentiel** | Les actions d'un épisode influencent-elles les épisodes suivants ? |
| **Statique / dynamique** | L'environnement change-t-il pendant que l'agent délibère ? |
| **Discret / continu** | Nombre fini d'états, d'actions, de pas de temps ? |
| **Mono / multi-agent** | Y a-t-il d'autres agents (coopératifs, compétitifs) ? |

Exemple de réponse : un jeu d'échecs est entièrement observable, déterministe, séquentiel, statique (sans pendule), discret, multi-agent compétitif.

</details>

### Q8. (P19) Vrai ou faux ?

a. Un environnement est déterministe si son changement d'état peut dépendre d'événements extérieurs aux agents.
b. Un environnement est statique si sa structure peut changer.
c. Un environnement est continu si une de ses variables est de type réel.
d. Un environnement est épisodique si l'on peut déterminer des périodes où les actions des agents n'influent pas sur celles des autres périodes.
e. L'action d'un agent est toujours traduite par une modification de l'environnement.
f. Dans un environnement, il n'est pas possible d'avoir des actions simultanées.

<details class="corr"><summary>Voir la réponse</summary>

- a. **Faux** : c'est la définition (inverse) de **stochastique/dynamique** ; déterministe = l'état suivant ne dépend que de l'état courant et des actions des agents.
- b. **Faux** : statique = l'environnement **ne change pas** pendant que l'agent délibère.
- c. **Vrai** : une variable réelle (position, temps) rend l'espace des états continu.
- d. **Vrai** : c'est la définition d'épisodique (les épisodes sont indépendants).
- e. **Faux** : une action peut être **épistémique** (percevoir), une **communication** avec un autre agent, échouer, ou ne rien faire.
- f. **Faux** : dans un SMA les agents agissent **en parallèle** ; d'où les problèmes de concurrence et de synchronisation (goroutines, mutex, channels).

</details>

### Q9. (P18) Représenter l'état d'un environnement et une action qui le modifie.

<details class="corr"><summary>Voir la réponse</summary>

**État** : une structure qui regroupe tout ce qui peut changer, par exemple une grille de cases, la position et l'état de chaque objet et agent, le pas de temps.

**Action** : une **fonction de transition** état × action → état, avec des **préconditions** (quand l'action est possible) et des **effets** (ce qu'elle change).

Exemple Go (convoi de drones) :

```go
type Environment struct {
    Grille [20][20]Tuile
    Pos    map[AgentID]Position
    Step   int
}

// Move vérifie la précondition (case libre) puis applique l'effet
func (e *Environment) Move(id AgentID, d Direction) error {
    p := e.Pos[id].Add(d)
    if !e.Libre(p) {
        return ErrBloque
    }
    e.Pos[id] = p
    return nil
}
```

Dans le cours, l'agent agit via `Act(*Environment)` : c'est l'environnement qui applique (et valide) l'action, pour éviter qu'un agent « triche ».

</details>

## 3 · Modéliser un SMA

### Q10. (A23) Qu'est-ce qu'un SMA selon Ferber (1995) ?

<details class="corr"><summary>Voir la réponse</summary>

Un SMA est composé de :

- un **environnement E**, un espace (souvent métrique) ;
- un ensemble d'**objets O** situés dans E, qui peuvent être perçus, créés, détruits et modifiés par les agents ;
- un ensemble d'**agents A ⊆ O**, les entités **actives** du système ;
- un ensemble de **relations R** qui unissent des objets (donc des agents) entre eux ;
- (dans la version complète : des **opérations** pour percevoir, produire, consommer, transformer, et des **lois de l'univers** qui régissent leurs effets).

Point clé : **les agents sont des objets particuliers** (actifs, autonomes) ; les objets sont passifs.

</details>

### Q11. (A23) Agents, objets et environnement dans l'univers Pokémon. Comment gérer les évolutions ?

<details class="corr"><summary>Voir la réponse</summary>

- **Agents** : les **dresseurs** (se déplacent, capturent, combattent, vont au centre), les **Pokémon sauvages** (se déplacent seuls, attaquent), les **infirmières** et **champions d'arène** (comportement propre).
- **Objets** : Poké Balls, Pokédex, badges ; un Pokémon **capturé** n'agit plus seul, il devient un objet possédé (relation « appartient à ») activé par son dresseur.
- **Environnement** : la carte, avec ses lieux (Centres Pokémon, Arènes, hautes herbes).
- **Relations** : appartient à, a vaincu, est de type, est faible contre.

**Évolutions** : ne pas créer une classe par espèce. Une classe `Pokemon` avec une `Espece` (référence vers une table d'espèces : types, statistiques, liste des évolutions possibles avec leur condition de niveau). Évoluer = changer d'`Espece` quand l'expérience atteint le seuil ; Évoli a plusieurs évolutions possibles (liste). En UML : `Pokemon` → `Espece` (association), `Espece` → `Espece` (0..* « évolue en »).

</details>

### Q12. Qu'est-ce que la boucle perception / délibération / action ? Illustre-la.

<details class="corr"><summary>Voir la réponse</summary>

C'est le cycle de vie d'un agent, répété à chaque pas :

1. **Perception** : il lit (une partie de) l'environnement et ses messages, et met à jour ses croyances ;
2. **Délibération** : il choisit une action à partir de ses croyances et de ses buts ;
3. **Action** : il agit sur l'environnement (ou communique).

En Go (cours) : `Percept(Environment)`, `Deliberate()`, `Act(*Environment)`.

**Pokémon sauvage** (A23) : *percevoir* les dresseurs à portée et ses PV ; *délibérer* : si un dresseur est trop proche et que je suis en forme → attaquer, si mes PV sont bas → fuir, sinon → errer ; *agir* : se déplacer ou attaquer. Un diagramme d'états (Errance → Attaque → Fuite, transitions sur la distance et les PV) le représente bien.

Ton projet : drone = *percevoir* les cases dans son rayon de vision, *délibérer* = aller vers la case inconnue la plus proche (parcours en largeur), *agir* = se déplacer et envoyer un scan au convoi.

</details>

### Q13. Quel diagramme UML pour quoi ?

<details class="corr"><summary>Voir la réponse</summary>

| Ce qu'on modélise | Diagramme |
| --- | --- |
| Agents, objets, environnement | **classes** |
| Comportement d'un agent | **états-transitions** |
| Communication entre agents | **séquence** |
| Interaction avec l'utilisateur | **cas d'utilisation** |

</details>

### Q14. Les questions à se poser pour concevoir une simulation multi-agent.

<details class="corr"><summary>Voir la réponse</summary>

1. Quelle **question** veut-on résoudre ?
2. Quels sont les **agents** ?
3. Quel est l'**environnement** et quels **objets** le composent ?
4. Comment gérer l'**interaction agents / environnement** (et la concurrence) ?
5. Comment les agents **communiquent**-ils ?
6. Comment gérer la **simulation** (tour par tour, synchronisation…) ?

Exemple : ton projet répond à « Dans quelle mesure des drones autonomes améliorent-ils le guidage d'un convoi face au brouillage et à une vision limitée ? », en comparant navigation à l'aveugle, contrôle centralisé et modèle multi-agent.

</details>

## 4 · Simulation

### Q15. Qu'est-ce qu'une simulation ? Pourquoi simuler ? Quels types ?

<details class="corr"><summary>Voir la réponse</summary>

**Simulation** : démarche qui consiste à réaliser une reproduction artificielle (**modèle**) d'un phénomène réel (**système**), à observer son comportement quand on fait varier des paramètres, et à en induire ce qui se passerait dans la réalité. Le **logiciel de simulation** simule numériquement le modèle.

**Pourquoi** : **prédire** (comment le système va évoluer), **décrire** (comment il fonctionne), **prescrire** (quel comportement adopter) ; problème direct (état final à partir de l'état initial) ou inverse (retrouver les paramètres) ; aussi pédagogie et jeux.

**Types** : **continue** (équations différentielles), **discrète** (temps discrétisé, suite d'événements), **par agents** (entités qui interagissent).

</details>

### Q16. Écrire la boucle de simulation naïve. Quels sont ses avantages et défauts ? Comment y remédier ?

<details class="corr"><summary>Voir la réponse</summary>

```go
func (simu *SimulationMA) Run() {
    step := 0
    for {
        for _, agt := range simu.agts {
            agt.Percept(simu.env)
            agt.Deliberate()
            agt.Act(simu.env)
        }
        step++
        simu.log()   // sauvegarde de l'état
        simu.print() // affichage
    }
}
```

**Avantages** : extrêmement simple, **déterministe** donc reproductible, efficace.

**Défauts** : mono-thread, pas de parallélisme ; **biais d'ordre** (les mêmes agents jouent toujours en premier) ; ne gère pas la communication ; agents **omniscients** ; « triche » possible sur l'environnement.

**Remèdes** : **mélanger** les agents à chaque pas (`rand.Shuffle`) ; lancer chaque agent dans une **goroutine** avec des points de synchronisation (`WaitGroup`, **barrière**) en protégeant l'environnement ; donner aux agents des **copies locales** de l'environnement (perception partielle).

Propriétés d'une boucle de simulation : le **pas** de simulation, la **fréquence d'affichage**, la **latence** (avec une IHM).

</details>

### Q17. Qu'est-ce que le pattern barrière ? Différence avec un WaitGroup ?

<details class="corr"><summary>Voir la réponse</summary>

Une **barrière** permet à un groupe de goroutines d'attendre que **toutes** soient arrivées au même point avant de passer à l'étape suivante, de façon **décentralisée** : chacune appelle `Wait()`, un compteur protégé par un mutex est décrémenté, et la dernière arrivée **ferme un channel** que toutes attendent.

```go
func (b *Barrier) Wait() {
    b.Lock()
    b.count--
    if b.count == 0 {
        close(b.notify) // réveille tout le monde
    }
    b.Unlock()
    <-b.notify
}
```

Avec un **WaitGroup**, c'est un « contremaître » (souvent `main`) qui attend que ses « ouvriers » aient fini (`Add`, `Done`, `Wait`) ; les ouvriers, eux, n'attendent pas les autres. Pour une simulation pas à pas, la barrière synchronise les agents entre eux à chaque pas.

</details>

### Q18. Calcul de π multi-agent : principe et versions.

<details class="corr"><summary>Voir la réponse</summary>

On tire n points (x, y) au hasard dans le carré [0, 1]² ; on compte les m points tels que x² + y² ≤ 1 (dans le quart de cercle). Alors **π ≈ 4 m / n** (rapport des aires π/4).

Versions du dépôt : (1) boucle simple, (2) workers et goroutines, (3) agents = goroutines, (4) agents indépendants, (4-web) API vers un client web. Améliorations : environnement en microservice, plusieurs environnements, communication entre agents, front en direct.

</details>

## 5 · Concevoir un SMA communicant (P18, P19)

### Q19. (P19) Une application mobile signale des dangers de voirie à un SMA. Quels agents ? Comment transmettre l'information ? Quelles requêtes pour les administrateurs ?

<details class="corr"><summary>Voir la réponse</summary>

**Transmission** : l'application envoie une requête **HTTP POST** à un service **REST** (`POST /signalements`) avec un corps **JSON** : description, photo (encodée ou envoyée à part), latitude, longitude, date. Un **agent passerelle** reçoit la requête et la transforme en message interne (channel en Go). Réponse : code 201 + état (déjà signalé, travaux prévus).

**Agents** et rôles :

| Agent | Rôle |
| --- | --- |
| Passerelle (API) | Reçoit les requêtes de l'appli et des administrateurs, répond |
| Registre des défauts | Stocke les défauts, détecte les doublons (même lieu, même type) |
| Analyse image / texte | Évalue la gravité, détecte un danger immédiat |
| Travaux | Gère les dates de début/fin d'intervention par lieu |
| Statistiques | Agrège par quartier, type, durée |
| Alerte | Envoie un SMS aux administrateurs si danger immédiat |

**Séquence (situation 1)** : appli → Passerelle (POST) → Registre (déjà connu ?) → Analyse (gravité) → [si danger] Alerte → SMS ; Registre → Travaux (interventions prévues ?) → Passerelle → appli (réponse).

**Requêtes administrateurs** (exemples) : `GET /defauts?quartier=X&etat=ouvert` (liste filtrée) ; `GET /defauts/{id}` (détail) ; `PUT /defauts/{id}/travaux` (dates de début et fin) ; `GET /stats?periode=2025-03` (nombre de défauts par type) ; `DELETE /defauts/{id}` (clôturer) ; `GET /defauts/dangers` (dangers immédiats).

</details>
