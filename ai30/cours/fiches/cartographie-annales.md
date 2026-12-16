# Cartographie des annales IA04 / AI30

J'ai relu les six sujets fournis (P18, P19, A21, A22, A23, A24). AI30 est l'ancienne IA04 : même responsable (Sylvain Lagrue), même structure. Cette fiche dit ce qui tombe, ce qui est déjà couvert par le site, et dans quel ordre réviser.

## Format de l'épreuve

| | P18, P19 | A21 | A22 à A24 |
| --- | --- | --- | --- |
| Durée | 2 h | 1 h 30 | 2 h |
| Documents | interdits | transparents + notes | **2 feuilles A4 recto-verso manuscrites** |
| Exercices | 4 | 4 | 5 ou 6, rendus sur **2 copies** séparées |

Le barème compte **0,5 point de présentation**, et l'énoncé insiste : « L'élégance, la précision et la concision des solutions fournies font partie intégrante des critères d'évaluation. » En A21 : « Pas plus de 5 lignes par question, *less is more* ». Rédige court, justifie toujours.

**Spécial FISA** : depuis A22, un exercice est réservé aux apprentis. A22 Ex 2b (ChatGPT et Condorcet), A24 Ex 5 (gouvernance par référendum, 5,5 points). Les deux portent sur le **vote** : ils sont corrigés dans la section [Vote](/ai30/vote).

## Ce qui tombe, sujet par sujet

| Annale | Exercices | Chapitre du cours |
| --- | --- | --- |
| P18 | 1 · cours : dimensions d'un environnement, représenter un état et une action, REST orienté ressources | Agents, Communication |
| | 2 · logique modale | (plus au programme) |
| | 3 · matrices de gain, stratégie dominante, Nash | Théorie des jeux |
| | 4 · concevoir un SMA (JADE) : énigmes par équipes | Agents, Communication |
| P19 | 1 · vrai/faux sur l'environnement ; adresser un service REST | Agents, Communication |
| | 2 · logique modale ; 3 · Nash avec paramètres x, y | (plus au programme) ; Jeux |
| | 4 · concevoir un SMA (JADE) : signalement de dangers de voirie | Agents, Communication |
| A21 | 1 · agent cognitif, jeux vidéo, formation | Agents |
| | 2 · **vote stratégique, Coombs** | **Vote (CM04)** |
| | 3 · fusion de croyances (Hamming) ; problème : jeu de Posner | Croyances ; Jeux |
| A22 | 1 · **électeur médian, réponse de ChatGPT** (non-apprentis) | **Vote** |
| | 2a · révision de croyances (Dalal) ; **2b · Condorcet, ChatGPT (apprentis)** | Croyances ; **Vote** |
| | 3 · copropriété : coalitions, Banzhaf, Shapley | Indices de pouvoir |
| | 4 · jeux normal et séquentiel ; 5 · marchands de glace ; 6 · Top Trading Cycle | Jeux ; Allocation |
| A23 | 1 · appariement stable ; 2 · jeu de la poule ; 3 · négociation | Appariements ; Jeux ; Négociation |
| | 4 · triumvirat, Banzhaf, Shapley | Indices de pouvoir |
| | 5 · **programme Go de ChatGPT pour Condorcet** | **Vote + Go** |
| | 6 · **SMA Pokémon : Ferber, UML, boucle perception/délibération/action** | **Agents, Simulation** |
| A24 | 1 · TTC, Gale-Shapley ; 2 · agent rationnel ; 3 · Nash | Appariements ; Jeux |
| | 4 · SARL, Banzhaf, Shapley | Indices de pouvoir |
| | 5 · **référendum (FISA)** ; 6 · fusion pondérée (FISE) | **Vote** ; Croyances |

## Ce qu'il faut en retenir

1. **Le vote tombe chaque année depuis A21**, et pour les FISA c'est même un exercice dédié. C'est la priorité n° 1 des chapitres déjà vus : section [Vote](/ai30/vote).
2. **Les questions de cours sur les agents** (définition, cognitif ou réactif, environnement, Ferber, boucle perception/délibération/action) reviennent en P18, P19, A21, A23. Fiche [Agents, SMA et simulation](/fiche.html?src=%2Fai30%2Fcours%2Ffiches%2Fqc-agents-sma-simulation.md).
3. **Go** apparaît dans un exercice d'analyse de code (A23) : lire un programme, prévoir son exécution, corriger. Fiche [Go et concurrence](/fiche.html?src=%2Fai30%2Fcours%2Ffiches%2Fqc-go-concurrence.md).
4. **REST et conception d'un SMA communicant** (P18, P19) : décrire les agents, les messages, l'API. Fiche [Communication](/fiche.html?src=%2Fai30%2Fcours%2Ffiches%2Fqc-communication-rest-json.md).
5. **Appariements, indices de pouvoir, théorie des jeux et négociation** pèsent environ la moitié des points de A22 à A24, et chacun tombe presque à chaque final : sections [Appariements](/ai30/appariements), [Indices de pouvoir](/ai30/pouvoir) et [Jeux, négociation, enchères](/ai30/jeux). Seules les **croyances et la fusion** (A21, A22, A24 FISE) restent à ajouter. La logique modale et JADE ne sont plus au programme.

## Ordre de révision proposé

1. Vote : exercices 3, 4, 5, 6 et 10 (calculs), puis 7, 8, 9 et 11 (propriétés, ChatGPT, FISA, relations).
2. Questions de cours sur les agents et la simulation (récitation).
3. Go : prévoir l'affichage d'un programme concurrent, data race, deadlock, channels.
4. REST/JSON et conception d'un SMA.
5. Appariements : Gale-Shapley et TTC pas à pas, stabilité (Ex 2, 4, 5 et 6).
6. Indices de pouvoir : treillis, arbre, Banzhaf et Shapley (Ex 1, 2 et 4).
7. Jeux : Nash pur et mixte, induction arrière, négociation, Vickrey (Ex 1 à 5).
8. Croyances et fusion dès qu'elles sont vues en cours.
