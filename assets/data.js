/*
 * Contenu du site : c'est le SEUL fichier à modifier pour ajouter une UV,
 * une section ou une ressource. Voir README.md pour la marche à suivre.
 *
 * Types de ressources :
 *   atelier : page HTML interactive (lien direct vers le fichier .html)
 *   fiche   : fichier Markdown affiché par /fiche.html (tableaux, formules LaTeX)
 *   corrige : comme une fiche, mais rangé sous « Corrigé »
 */
window.SITE = {
  titre: "Révisions",
  sousTitre: "Fiches, ateliers interactifs et corrigés pour préparer les finaux UTC.",

  uvs: [
    {
      id: "ai09",
      code: "AI09",
      nom: "Recherche opérationnelle",
      examen: "Final RO06-AI09",
      resume: "PPC en GNU-Prolog, modélisation PLNE, TSP / VRP et heuristiques de tournées.",
      couleur: "#1f5fd1",

      sections: [
        {
          id: "metaheuristique",
          titre: "Métaheuristique",
          recherche: "Chercher (ex. Fletcher, A15, ratio)…",
          resume: "Tournées : théorie du TSP, Little, Beasley et Christofides, VRP (PPV, Gillett-Miller, Shamos, Fletcher), postier chinois et projet TOP. Rangé par familles d'exercices.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : ce qui tombe en copie 3 et dans quel ordre réviser.",
              items: [
                { type: "fiche", titre: "Cartographie des annales", resume: "Ce qui tombe dans la copie 3, annale par annale, et l'ordre de révision.", src: "/ai09/metaheuristique/fiches/cartographie-annales.md", tags: ["annales", "priorités"] }
              ]
            },
            {
              titre: "1 · Théorie du TSP : cycles, bornes, ratios, 2-opt",
              resume: "Les questions de cours : hamiltonien ou eulérien, prouver qu'un cycle est optimal, ratios du PPV, de Christofides et du 2-opt.",
              items: [
                { type: "fiche", titre: "Définitions à connaître par cœur", resume: "Tout le vocabulaire des 17 annales avec la formulation attendue et où il tombe : hamiltonien, eulérien, inégalité triangulaire, ratio, 2-opt, ACM, couplage, TSP/VRP/TOP, PSE, MTZ. Note courte sur PPC, PLNE et ordonnancement.", src: "/ai09/metaheuristique/fiches/definitions.md", tags: ["cours", "par cœur"] },
                { type: "atelier", titre: "Hamiltonien, eulérien + A11 Ex IV", resume: "La différence entre les deux, puis arbre couvrant minimum vs cycle hamiltonien et ratio du PPV (A11).", href: "/ai09/metaheuristique/ateliers/hamiltonien-eulerien.html", tags: ["A11", "bases"] },
                { type: "atelier", titre: "A21 Ex IV : optimalité, PPV + 2-opt", resume: "Cycle de 21, preuve que 19 est optimal sans méthode exacte, pourquoi PPV + 2-opt reste bloqué à 21.", href: "/ai09/metaheuristique/ateliers/a21-tsp-optimalite.html", tags: ["A21", "borne", "2-opt"] },
                { type: "atelier", titre: "Ratios et garanties", resume: "PPV et inégalité triangulaire, visites multiples, 2-opt et croisements (P18 = A05 = A09), O(n!), Christofides 3/2 et 2-opt (A12).", href: "/ai09/metaheuristique/ateliers/ratios-tsp.html", tags: ["P18", "A12", "ratio"] }
              ]
            },
            {
              titre: "2 · TSP exact : Little",
              resume: "Procédure par séparation et évaluation sur une matrice 6×6 (A11, A12, A14, A15).",
              items: [
                { type: "atelier", titre: "Little (PSE)", resume: "Réduction de matrice, regrets, arborescence avec/sans arc, coupes. TD PSE, A11, A14/A15.", href: "/ai09/metaheuristique/ateliers/little.html", tags: ["TSP", "exact"] },
                { type: "fiche", titre: "Little, Christofides, Beasley", resume: "La matrice 6×6 d'A14/A15 traitée de bout en bout, bornes inférieures, Dijkstra.", src: "/ai09/metaheuristique/fiches/little-christofides-beasley.md", tags: ["TSP", "VRP"] }
              ]
            },
            {
              titre: "3 · Beasley et Christofides",
              resume: "Ils tombent ensemble sur la même matrice (A14 = A15) : Christofides pour le TSP, Beasley pour découper le tour en tournées.",
              items: [
                { type: "atelier", titre: "Christofides", resume: "ACM, sommets impairs, couplage minimal, cycle eulérien, raccourcis. A14/A15.", href: "/ai09/metaheuristique/ateliers/christofides.html", tags: ["TSP", "ratio 3/2"] },
                { type: "atelier", titre: "Beasley (route first, cluster second)", resume: "Découpage optimal d'un tour géant par plus court chemin. A07, A12, A14, A15.", href: "/ai09/metaheuristique/ateliers/beasley.html", tags: ["VRP"] },
                { type: "fiche", titre: "Beasley et Christofides", resume: "Méthode, deux exemples complets (A15, A07), preuve du ratio 3/2 (A12) et pièges.", src: "/ai09/metaheuristique/fiches/beasley-christofides.md", tags: ["TSP", "VRP", "preuve"] }
              ]
            },
            {
              titre: "4 · VRP : PPV, Gillett-Miller, Shamos, Fletcher",
              resume: "Construire les tournées puis résoudre un TSP par secteur. Tombé 6 fois (minoterie et grille Q = 8).",
              items: [
                { type: "atelier", titre: "VRP minoterie", resume: "PPV tournée par tournée puis Gillett-Miller + Shamos. A08, A16, A21.", href: "/ai09/metaheuristique/ateliers/vrp-minoterie.html", tags: ["PPV", "Shamos"] },
                { type: "atelier", titre: "Gillett-Miller + Fletcher", resume: "Grille Q = 8 : balayage, Fletcher arête par arête, effet de l'axe et des ex æquo.", href: "/ai09/metaheuristique/ateliers/gillett-miller-fletcher.html", tags: ["Fletcher"] },
                { type: "fiche", titre: "VRP heuristique", resume: "PPV, Gillett-Miller, Shamos, Fletcher, Clarke & Wright, corrigé minoterie.", src: "/ai09/metaheuristique/fiches/vrp-heuristique.md", tags: ["VRP"] },
                { type: "corrige", titre: "Grille Q = 8 (A06, A18, A23)", resume: "Corrigé complet : deux axes de balayage, Fletcher, constat et deux améliorations.", src: "/ai09/metaheuristique/fiches/corrige-gillett-miller-fletcher.md", tags: ["VRP", "annale"] }
              ]
            },
            {
              titre: "5 · Postier chinois",
              resume: "Graphes eulériens : sommets impairs, couplage minimal, cycle eulérien. Tombé 6 fois.",
              items: [
                { type: "atelier", titre: "Postier chinois", resume: "Degrés, sommets impairs, appariements, cycle eulérien. Réseau A–K, quartiers Q, Q', Q''.", href: "/ai09/metaheuristique/ateliers/postier-chinois.html", tags: ["graphes eulériens"] },
                { type: "fiche", titre: "Postier chinois", resume: "Théorème d'Euler, méthode en 4 étapes, corrigés A15/A18/A25 et A13/A16.", src: "/ai09/metaheuristique/fiches/postier-chinois.md", tags: ["graphes eulériens"] }
              ]
            },
            {
              titre: "6 · Projet TOP",
              resume: "Ton projet : utile pour la PLNE du TSP (A23, A25) et l'idée du tour géant découpé.",
              items: [
                { type: "atelier", titre: "TOP pas à pas", resume: "Tournées sélectives : insertion gloutonne par ratio profit / détour sous la limite L, comparée à l'optimum PLNE.", href: "/ai09/metaheuristique/ateliers/top-pas-a-pas.html", tags: ["projet", "insertion"] }
              ]
            }
          ]
        },
        {
          id: "ppc",
          titre: "PPC (GNU-Prolog)",
          resume: "Programmation par contraintes : les 11 exercices du TD avec l'énoncé d'abord, la correction ensuite. Tous les programmes sont testés en GNU-Prolog.",
          recherche: "Chercher (ex. reines, disjonction, fd_minimize)…",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : la syntaxe à savoir écrire de tête et la méthode variables, domaines, contraintes.",
              items: [
                { type: "fiche", titre: "Mémo GNU-Prolog et méthode CSP", resume: "fd_domain, contraintes arithmétiques et booléennes, comptage, fd_labeling et ses options, fd_minimize, pièges.", src: "/ai09/ppc/fiches/memo-gnu-prolog.md", tags: ["syntaxe", "méthode"] }
              ]
            },
            {
              titre: "1 · Modéliser : les reines",
              resume: "Le même problème avec deux modèles : comment choisir ses variables pour réduire l'espace de recherche.",
              items: [
                { type: "exercice", titre: "Ex 1 à 3 : les reines", resume: "CSP et programme du modèle 1 (Li, Ci), modèle 2 (une reine par colonne), puis n reines.", src: "/ai09/ppc/exercices/ex01-reines.md", tags: ["CSP", "toutesDiff", "récursion"] }
              ]
            },
            {
              titre: "2 · Compter et calculer",
              resume: "Contraintes de comptage, une équation arithmétique, puis l'optimisation avec fd_minimize.",
              items: [
                { type: "exercice", titre: "Ex 4 : car sequencing", resume: "8 voitures, 3 couleurs, des quotas : fd_atmost, fd_exactly.", src: "/ai09/ppc/exercices/ex04-car-sequencing.md", tags: ["comptage"] },
                { type: "exercice", titre: "Ex 5 : SEND + MORE = MONEY", resume: "Cryptarithme : toutesDiff et une seule égalité linéaire.", src: "/ai09/ppc/exercices/ex05-send-more.md", tags: ["arithmétique"] },
                { type: "exercice", titre: "Ex 6 : retour de monnaie", resume: "CSP avec paramètres, puis le moins de pièces possible avec fd_minimize.", src: "/ai09/ppc/exercices/ex06-monnaie.md", tags: ["optimisation"] }
              ]
            },
            {
              titre: "3 · Grilles et graphes",
              resume: "Une contrainte par frontière ou par ligne, colonne et bloc ; effet de la consistance et des heuristiques.",
              items: [
                { type: "exercice", titre: "Ex 7 : coloriage de carte", resume: "Lister les frontières, une contrainte ≠ par frontière, pourquoi 3 couleurs ne suffisent pas.", src: "/ai09/ppc/exercices/ex07-coloriage.md", tags: ["coloration", "clique"] },
                { type: "exercice", titre: "Ex 9 : carré magique", resume: "Ordre 3, consistance partielle #= ou totale #=#, heuristiques de fd_labeling mesurées.", src: "/ai09/ppc/exercices/ex09-carre-magique.md", tags: ["consistance", "heuristiques"] },
                { type: "exercice", titre: "Ex 10 : sudoku", resume: "27 toutesDiff : lignes, colonnes, blocs. Version liste de listes et version X11…X99.", src: "/ai09/ppc/exercices/ex10-sudoku.md", tags: ["toutesDiff"] }
              ]
            },
            {
              titre: "4 · Ordonnancement",
              resume: "Précédences, disjonctions réifiées et objectifs Cmax ou somme des fins. Tombé en A16.",
              items: [
                { type: "exercice", titre: "Ex 8 : construire sa maison", resume: "Précédences sans ressource, minimiser la date de fin, vérifier par le chemin critique.", src: "/ai09/ppc/exercices/ex08-maison.md", tags: ["précédence"] },
                { type: "exercice", titre: "Ex 11 : ordonnancement (A16)", resume: "Une machine : ri, pi, di, disjonction, Cmax puis ΣCi. Version 2 machines de l'annale A16.", src: "/ai09/ppc/exercices/ex11-ordonnancement.md", tags: ["disjonction", "A16"] }
              ]
            }
          ]
        },
        {
          id: "pl",
          titre: "PL / PLNE (modélisation)",
          resume: "Copie 2 : modéliser en programmation linéaire. Méthode du prof (variables, objectif, contraintes, domaine), exercices du poly corrigés et exercices des finaux A16 à A25.",
          recherche: "Chercher (ex. min max, bin packing, A18)…",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : les 4 étapes, comment choisir min ou max, et les astuces de linéarisation.",
              items: [
                { type: "fiche", titre: "Méthode PL : modéliser comme le prof", resume: "Format de la copie 2 (30 min, question générale + spécifique), les 4 étapes en couleur, min ou max, min max, valeur absolue, big-M, forme standard, classiques.", src: "/ai09/pl/fiches/methode-pl.md", tags: ["méthode", "par cœur"] }
              ]
            },
            {
              titre: "1 · Exercices du poly",
              resume: "Chapitre 1 (forme standard, allocation de ressources, planification) et chapitre 2 (flots, ordonnancement, exercices supplémentaires).",
              items: [
                { type: "exercice", titre: "Chapitre 1 : forme standard et premiers modèles", resume: "Production A/B, forme standard, problème non borné, |x|, linéaire par morceaux, alliage, pièces, heures sup (et si c < b ?).", src: "/ai09/pl/exercices/ch1-exercices.md", tags: ["forme standard", "heures sup"] },
                { type: "exercice", titre: "Chapitre 2 : questions du cours", resume: "Centre de gravité, flot max de coût min, plus court chemin, papiers peints Tapisall, retard total et nombre de retards.", src: "/ai09/pl/exercices/ch2-cours.md", tags: ["flots", "big-M"] },
                { type: "exercice", titre: "Exercices supplémentaires (§2.4)", resume: "Cafétéria, fonderie, wagons (min max), disquettes (bin packing), caméras, barges, colis, transport combiné. Tes corrections au propre.", src: "/ai09/pl/exercices/ch2-additionnels.md", tags: ["min max", "bin packing"] }
              ]
            },
            {
              titre: "2 · Exercices des finaux",
              resume: "Tombés en copie 2, corrigés pas à pas avec les solutions numériques vérifiées au solveur.",
              items: [
                { type: "exercice", titre: "Affectation, partition, couverture (A25, A23, P19)", resume: "Affectation employés / tâches, partition équitable, couverture à 2 éléments, bin packing et sac à dos, ensemble intersectant.", src: "/ai09/pl/exercices/annales-affectation-couverture.md", tags: ["A25", "A23", "P19"] },
                { type: "exercice", titre: "Planification et ordonnancement (A18, A16, A21)", resume: "Rotation d'ingénieurs + heures sup moins chères (la question spécifique du prof), location d'avions, 3 tâches avec disjonction.", src: "/ai09/pl/exercices/annales-planification-ordonnancement.md", tags: ["A18", "A16", "A21"] }
              ]
            }
          ]
        }
        /*
         * Prochaine section : copier le bloc ci-dessus, changer id / titre / resume,
         * puis ajouter la page dans tools/pages.py (ou copier /ai09/ppc/index.html).
         */
      ]
    },
    {
      id: "ai30",
      code: "AI30",
      nom: "Systèmes multi-agents",
      examen: "Final AI30 (ex-IA04)",
      resume: "Agents et SMA, Go et concurrence, communication REST/JSON, simulation, vote, appariements, indices de pouvoir, jeux et négociation.",
      couleur: "#1f8a5b",
      prochaine: "Croyances (fusion et révision, distance de Hamming) : à ajouter quand elles seront vues en cours.",

      sections: [
        {
          id: "cours",
          titre: "Questions de cours",
          recherche: "Chercher (ex. Ferber, deadlock, REST, Arrow)…",
          resume: "Les questions de cours qui peuvent tomber, tirées des CM 00 à 04 et des annales P18 à A24, avec la réponse attendue en 5 lignes max.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : ce qui tombe à l'examen, annale par annale, et ce qui concerne les FISA.",
              items: [
                { type: "fiche", titre: "Cartographie des annales", resume: "P18, P19, A21 à A24 : format, exercices, chapitres, exercices FISA et ordre de révision.", src: "/ai30/cours/fiches/cartographie-annales.md", tags: ["annales", "priorités", "FISA"] }
              ]
            },
            {
              titre: "1 · Agents, SMA et simulation",
              resume: "Définitions, environnement, Ferber, boucle perception/délibération/action, boucle de simulation. Tombé en P18, P19, A21, A23.",
              items: [
                { type: "fiche", titre: "Agents, SMA et simulation", resume: "19 questions : agent, SMA, réactif ou cognitif (A21), dimensions de l'environnement (P18), vrai/faux (P19), Ferber et Pokémon (A23), boucle de simulation, barrière, conception d'un SMA (P19).", src: "/ai30/cours/fiches/qc-agents-sma-simulation.md", tags: ["CM00", "simulation", "A23"] }
              ]
            },
            {
              titre: "2 · Go et concurrence",
              resume: "Lire un programme Go, prévoir son affichage, trouver la data race ou le deadlock.",
              items: [
                { type: "fiche", titre: "Go et concurrence", resume: "Slices, interfaces, composition, goroutines, channels, deadlock, data race, mutex, WaitGroup, microservice, context. Sorties vérifiées.", src: "/ai30/cours/fiches/qc-go-concurrence.md", tags: ["CM01", "goroutines", "channels"] }
              ]
            },
            {
              titre: "3 · Communication, REST et JSON",
              resume: "Systèmes répartis, sockets, REST orienté ressources, API du serveur de vote, JSON. Tombé en P18 et P19.",
              items: [
                { type: "fiche", titre: "Communication, REST et JSON", resume: "Centralisé ou réparti, serveur TCP, verbes et codes HTTP, adressage REST (P18, P19), handler Go, pièges de encoding/json.", src: "/ai30/cours/fiches/qc-communication-rest-json.md", tags: ["CM02", "REST", "JSON"] }
              ]
            },
            {
              titre: "4 · Choix social",
              resume: "Les définitions et théorèmes du CM04 à réciter ; les calculs sont dans la section Vote.",
              items: [
                { type: "fiche", titre: "Choix social et vote", resume: "SWF et SCF, relations d'ordre, Condorcet, méthodes par score, assentiment, May, Arrow, électeur médian, jury de Condorcet.", src: "/ai30/cours/fiches/qc-choix-social.md", tags: ["CM04", "théorèmes"] }
              ]
            },
            {
              titre: "5 · Appariements, pouvoir, jeux",
              resume: "Les définitions, théorèmes et démonstrations des chapitres suivants, chacun avec ses questions de cours corrigées. Les calculs sont dans les sections dédiées.",
              items: [
                { type: "fiche", titre: "Appariements et allocation", resume: "Appariement parfait et stable, paire critique, Gale-Shapley (terminaison, stabilité, optimalité), TTC, Parcoursup.", src: "/ai30/appariements/exercices/memo-appariements.md", tags: ["Ch8", "Gale-Shapley", "TTC"] },
                { type: "fiche", titre: "Indices de pouvoir", resume: "Jeu coopératif, coalitions gagnantes, Banzhaf et Shapley, treillis et arbre, efficacité, joueur nul.", src: "/ai30/pouvoir/exercices/memo-pouvoir.md", tags: ["TD10", "Shapley", "Banzhaf"] },
                { type: "fiche", titre: "Jeux, négociation, enchères", resume: "Nash pur et mixte, induction arrière et équilibre parfait, Rubinstein (coûts fixes, escompte), Vickrey.", src: "/ai30/jeux/exercices/memo-jeux.md", tags: ["TD9", "Nash", "Vickrey"] }
              ]
            }
          ]
        },
        {
          id: "vote",
          titre: "Vote (CM04)",
          recherche: "Chercher (ex. Coombs, Copeland, A21, FISA)…",
          resume: "Tous les exemples du CM04 corrigés et justifiés, puis les exercices de vote des annales (A21, A22, A23, A24 FISA). Un calculateur pour vérifier tes calculs.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : les règles et les propriétés sur une page, et l'outil pour vérifier tes calculs.",
              items: [
                { type: "fiche", titre: "Mémo : règles et propriétés", resume: "Vocabulaire, les 13 règles du cours, tableau des propriétés, théorèmes et pièges de rédaction. À recopier sur la feuille A4.", src: "/ai30/vote/exercices/memo-vote.md", tags: ["mémo", "feuille A4"] },
                { type: "atelier", titre: "Calculateur de vote", resume: "Tous les profils du cours et des annales : duels, graphe de majorité, simple, deux tours, Borda, Copeland, Simpson, Kemeny, IRV, Coombs, tournoi, avec les étapes.", href: "/ai30/vote/ateliers/calculateur-vote.html", tags: ["vérifier", "interactif"] }
              ]
            },
            {
              titre: "1 · Condorcet et majorité",
              resume: "Duels, graphe de majorité, scrutin à un et deux tours (diapos 12 à 16, 27-28, 39-40).",
              items: [
                { type: "exercice", titre: "Ex 1 : gagnant de Condorcet et graphe de majorité", resume: "Les trois petits profils du cours, le paradoxe de Condorcet, ce qu'il faut savoir réciter.", src: "/ai30/vote/exercices/ex01-condorcet-graphe.md", tags: ["Condorcet", "graphe"] },
                { type: "exercice", titre: "Ex 2 : majoritaire à un et deux tours", resume: "Perdant de Condorcet élu, le même profil à deux tours, dictature de la majorité et Borda.", src: "/ai30/vote/exercices/ex02-majoritaire-1-2-tours.md", tags: ["plurality", "deux tours"] }
              ]
            },
            {
              titre: "2 · Les paradoxes du deux-tours",
              resume: "Les quatre contre-exemples à recopier : manipulation, non-monotonie, abstention, séparabilité (diapos 17 à 26).",
              items: [
                { type: "exercice", titre: "Ex 3 : manipulation, monotonie, participation, séparabilité", resume: "Avant / après pour chaque profil, la propriété violée et un tableau récapitulatif.", src: "/ai30/vote/exercices/ex03-paradoxes-deux-tours.md", tags: ["contre-exemple", "propriétés"] }
              ]
            },
            {
              titre: "3 · Calculer toutes les règles",
              resume: "Les deux exercices de calcul du CM04 : quatre règles, quatre gagnants (diapo 34), puis le profil 5/4/3 sans gagnant de Condorcet.",
              items: [
                { type: "exercice", titre: "Ex 4 : quatre règles, quatre gagnants", resume: "Simple d, deux tours a, Borda b, Condorcet c : chaque calcul détaillé avec ses contrôles.", src: "/ai30/vote/exercices/ex04-quatre-regles-quatre-gagnants.md", tags: ["Borda", "diapo 34"] },
                { type: "exercice", titre: "Ex 5 : sans gagnant de Condorcet", resume: "Profil 5/4/3 : graphe, Copeland, Simpson, Young, Dodgson, Kemeny, tournoi selon l'agenda, IRV.", src: "/ai30/vote/exercices/ex05-sans-gagnant-condorcet.md", tags: ["Copeland", "Kemeny", "TD04"] },
                { type: "exercice", titre: "Ex 6 : Coombs et vote stratégique (A21)", resume: "Coombs contre IRV sur l'exemple du cours, puis l'annale A21 : Coombs pas à pas et la manipulation de l'agent 1.", src: "/ai30/vote/exercices/ex06-coombs-manipulation.md", tags: ["Coombs", "A21", "manipulation"] }
              ]
            },
            {
              titre: "4 · Théorie et annales",
              resume: "Propriétés à démontrer, électeur médian, Arrow, et les exercices ChatGPT et FISA des annales.",
              items: [
                { type: "exercice", titre: "Ex 7 : propriétés, électeur médian, Arrow", resume: "Borda viole l'IIA, deux-tours non Condorcet (A21), pic simple (TD04), ChatGPT et l'électeur médian (A22), May, Arrow, jury.", src: "/ai30/vote/exercices/ex07-proprietes-median-arrow.md", tags: ["A22", "Arrow", "pic simple"] },
                { type: "exercice", titre: "Ex 8 : ChatGPT et Condorcet (A22 FISA, A23)", resume: "Trouver les erreurs d'un raisonnement de ChatGPT, puis d'un programme Go ; version corrigée testée.", src: "/ai30/vote/exercices/ex08-chatgpt-condorcet.md", tags: ["FISA", "A23", "Go"] },
                { type: "exercice", titre: "Ex 9 : gouvernance par référendum (A24 FISA)", resume: "Abstention, suite de référendums pour ruiner tout le monde, pouvoir de l'agenda.", src: "/ai30/vote/exercices/ex09-referendum-a24-fisa.md", tags: ["FISA", "A24"] }
              ]
            },
            {
              titre: "5 · TD04 (version 2.1.2)",
              resume: "Les exercices du TD04 qui ne sont pas déjà dans les exemples du cours : l'exercice 2 est l'Ex 5, l'exercice 3 est l'Ex 7.3.",
              items: [
                { type: "exercice", titre: "Ex 10 : Borda, scoring et STV", resume: "Exercice 1 du TD04 : Borda, vecteurs ⟨20, 21, 22, 23⟩ et ⟨1, 2, 4, 8⟩, STV ; ton erreur de calcul corrigée et le contrôle de la somme.", src: "/ai30/vote/exercices/ex10-td4-methodes-simples.md", tags: ["TD04", "Borda", "STV"] },
                { type: "exercice", titre: "Ex 11 : relations, scores et ordre lexicographique", resume: "Exercice 4 du TD04 (final A21) : du score au graphe, de la relation au score, préordre lexicographique démontré.", src: "/ai30/vote/exercices/ex11-td4-relations-preordres.md", tags: ["TD04", "A21", "démonstration"] }
              ]
            }
          ]
        },
        {
          id: "appariements",
          titre: "Appariements et allocation",
          recherche: "Chercher (ex. Gale-Shapley, TTC, A24, paire critique)…",
          resume: "Le chapitre 8 (mariages stables et acceptation différée) avec tes annotations, Top Trading Cycles du TD10, et les trois exercices d'annales A22, A23 et A24.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : définitions, algorithmes, démonstrations et pièges sur une page.",
              items: [
                { type: "fiche", titre: "Mémo : appariements et allocation", resume: "Appariement parfait, stable, paire critique ; dynamique libre, Gale-Shapley, TTC ; les 6 propriétés à démontrer ; questions de cours.", src: "/ai30/appariements/exercices/memo-appariements.md", tags: ["mémo", "feuille A4"] }
              ]
            },
            {
              titre: "1 · Mariages stables (chapitre 8)",
              resume: "Les exemples des diapos 4, 8 et 16, que tu as annotés en cours.",
              items: [
                { type: "exercice", titre: "Ex 1 : paires critiques et dynamique libre", resume: "Diapo 4 pas à pas (3 échanges), puis un exemple où la dynamique libre tourne en rond.", src: "/ai30/appariements/exercices/ap01-dynamique-libre.md", tags: ["Ch8", "stabilité"] },
                { type: "exercice", titre: "Ex 2 : acceptation différée dans les deux sens", resume: "Diapos 8 et 16 : lettres puis chiffres proposants, les deux seuls appariements stables, qui y gagne.", src: "/ai30/appariements/exercices/ap02-gale-shapley-cours.md", tags: ["Ch8", "Gale-Shapley"] }
              ]
            },
            {
              titre: "2 · Top Trading Cycles (TD10)",
              resume: "Marché simple : chacun possède un bien et échange en cycles.",
              items: [
                { type: "exercice", titre: "Ex 3 : les desserts des philosophes", resume: "TTC sur 7 agents en 2 étapes, puis la preuve que le bien-être utilitariste augmente (27 → 35 → 46).", src: "/ai30/appariements/exercices/ap03-ttc-philosophes-td10.md", tags: ["TD10", "TTC"] }
              ]
            },
            {
              titre: "3 · Annales",
              resume: "Un exercice d'appariement ou d'allocation tombe à chaque final depuis A22.",
              items: [
                { type: "exercice", titre: "Ex 4 : potichats (A23)", resume: "Appariement non parfait, définition de la stabilité, la paire critique (Charlie, Azraël).", src: "/ai30/appariements/exercices/ap04-potichats-a23.md", tags: ["A23", "stabilité"] },
                { type: "exercice", titre: "Ex 5 : responsables d'UV (A24)", resume: "TTC puis Gale-Shapley sur les mêmes données, un seul appariement stable, efficacité contre stabilité.", src: "/ai30/appariements/exercices/ap05-responsables-uv-a24.md", tags: ["A24", "TTC", "Gale-Shapley"] },
                { type: "exercice", titre: "Ex 6 : allocation et graphe d'envie (A22)", resume: "Efficacité de Pareto, graphe E_σ et ses cycles, TTC en 3 étapes, préférences idiosyncratiques.", src: "/ai30/appariements/exercices/ap06-allocation-a22.md", tags: ["A22", "TTC", "Pareto"] }
              ]
            }
          ]
        },
        {
          id: "pouvoir",
          titre: "Indices de pouvoir",
          recherche: "Chercher (ex. Shapley, Rome, SARL, joueur nul)…",
          resume: "Jeux coopératifs, valeurs de Banzhaf et de Shapley : l'exemple du cours, le traité de Rome du TD10 et les exercices des finals A22, A23 et A24.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : formules, treillis et arbre, propriétés à démontrer.",
              items: [
                { type: "fiche", titre: "Mémo : jeux coopératifs et indices de pouvoir", resume: "Fonction caractéristique, coalitions gagnantes, veto, joueur nul, Banzhaf, Shapley, efficacité, pièges ; questions de cours.", src: "/ai30/pouvoir/exercices/memo-pouvoir.md", tags: ["mémo", "feuille A4"] }
              ]
            },
            {
              titre: "1 · Cours et TD10",
              resume: "La méthode complète sur l'exemple que tu as recopié, puis le traité de Rome.",
              items: [
                { type: "exercice", titre: "Ex 1 : l'exemple du cours (A, B, C)", resume: "Treillis et Banzhaf (4,5 ; 4 ; 3,5), arbre et Shapley (23/6, 20/6, 17/6), efficacité.", src: "/ai30/pouvoir/exercices/ip01-exemple-cours.md", tags: ["cours", "treillis", "arbre"] },
                { type: "exercice", titre: "Ex 2 : le traité de Rome", resume: "Jeu [12 ; 4, 4, 4, 2, 2, 1] : Shapley 7/30 et 3/20, Banzhaf 5/16 et 3/16, le Luxembourg joueur nul.", src: "/ai30/pouvoir/exercices/ip02-traite-de-rome-td10.md", tags: ["TD10", "Shapley", "Banzhaf"] },
                { type: "exercice", titre: "Ex 3 : qui a le pouvoir dans l'assemblée ?", resume: "L'exemple NFP, SC, RN, LR, OM, NI de ton cours : trois blocs à égalité, trois groupes sans aucun pouvoir.", src: "/ai30/pouvoir/exercices/ip03-assemblee-nationale.md", tags: ["cours", "joueur nul"] }
              ]
            },
            {
              titre: "2 · Annales",
              resume: "Trois exercices de même structure : coalitions gagnantes, treillis, arbre, discussion.",
              items: [
                { type: "exercice", titre: "Ex 4 : triumvirat, SARL, copropriété", resume: "A23 (majorité à 3), A24 (2, 2, 4 parts), A22 (double majorité) : veto sans dictature, poids ≠ pouvoir.", src: "/ai30/pouvoir/exercices/ip04-annales-triumvirat-sarl-copro.md", tags: ["A22", "A23", "A24"] }
              ]
            }
          ]
        },
        {
          id: "jeux",
          titre: "Jeux, négociation, enchères",
          recherche: "Chercher (ex. Nash, Rubinstein, Vickrey, A23)…",
          resume: "Le TD9 en entier (jeu séquentiel, négociation à coûts fixes et à escompte, Vickrey) et tous les exercices de théorie des jeux des annales A21 à A24.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : Nash, induction arrière, formules de négociation, enchères.",
              items: [
                { type: "fiche", titre: "Mémo : jeux, négociation, enchères", resume: "Meilleure réponse, Nash pur et mixte, équilibre parfait, Rubinstein (coûts fixes, escompte), types d'enchères, pièges.", src: "/ai30/jeux/exercices/memo-jeux.md", tags: ["mémo", "feuille A4"] }
              ]
            },
            {
              titre: "1 · TD9",
              resume: "Les trois exercices du TD9, avec tes déroulés de cours.",
              items: [
                { type: "exercice", titre: "Ex 1 : jeu séquentiel, Nash et équilibre parfait", resume: "Stratégies, bimatrice 4 × 4, trois Nash, un seul SPE (3, 8) ; le jeu séquentiel du final A22.", src: "/ai30/jeux/exercices/jx01-jeu-sequentiel-td9.md", tags: ["TD9", "A22", "SPE"] },
                { type: "exercice", titre: "Ex 2 : négociation à coûts fixes", resume: "1, 2, 3 tours et la formule pour N tours (le plus patient gagne) ; la prime de 100 € du final A23.", src: "/ai30/jeux/exercices/jx02-negociation-couts-fixes.md", tags: ["TD9", "A23", "Rubinstein"] },
                { type: "exercice", titre: "Ex 3 : négociation avec escompte", resume: "1, 2, 3 tours, conjecture (1 − (−δ)^N)/(1 + δ) prouvée par récurrence, limite 1/(1 + δ).", src: "/ai30/jeux/exercices/jx03-negociation-escompte.md", tags: ["TD9", "récurrence"] },
                { type: "exercice", titre: "Ex 4 : Vickrey et mécanismes sincères", resume: "Preuve que Vickrey est sincère, la pièce truquée (A24), le mécanisme de Posner (A21).", src: "/ai30/jeux/exercices/jx04-vickrey-sincerite.md", tags: ["TD9", "A21", "A24"] }
              ]
            },
            {
              titre: "2 · Annales : jeux sous forme normale",
              resume: "Les points faciles : meilleures réponses, Nash pur et mixte.",
              items: [
                { type: "exercice", titre: "Ex 5 : équilibres de Nash des annales", resume: "Bimatrice sans Nash pur (A22), fureur de vivre (A23), fidélité (A24), marchands de glace (A22).", src: "/ai30/jeux/exercices/jx05-nash-annales.md", tags: ["A22", "A23", "A24"] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sh30",
      code: "SH30",
      nom: "Gestion financière",
      examen: "Final SH30 (2 h, fiche A4)",
      resume: "Entreprise et projet : bilan fonctionnel, FRNG, BFR, CAF, tableaux de financement, puis compte de résultat différentiel, seuil de rentabilité, emprunt, crédit-bail et plan de financement d'un projet d'investissement.",
      couleur: "#b45309",

      sections: [
        {
          id: "analyse",
          titre: "Analyse de l'année N",
          recherche: "Chercher (ex. FRNG, CAF, T1, A22)…",
          resume: "La partie 1 du final (30 points sur 40 en A22) : caractériser le bilan, FRNG, BFR et trésorerie, CAF, tableaux de financement T1 et T2, ratios et synthèse. Fil rouge Atelier Cyclo, puis l'annale A22 corrigée.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : toutes les formules de la partie 1 et l'ordre dans lequel attaquer le sujet.",
              items: [
                { type: "fiche", titre: "Mémo : analyser l'année N", resume: "Classes du PCG et acteurs, relations par cœur, bilan fonctionnel, FRNG, BFR, TN, CAF, T1, T2, plan de la synthèse. À recopier sur la fiche A4.", src: "/sh30/analyse/exercices/memo-analyse.md", tags: ["mémo", "fiche A4"] },
                { type: "atelier", titre: "Entraîneur de calculs", resume: "Un énoncé tiré au hasard à chaque clic : FRNG, dividendes, CAF, seuil de rentabilité, tableau d'emprunt, ΔBFR en jours, plan de financement, VAN. Correction pas à pas et score.", href: "/sh30/projet/ateliers/entraineur-calculs.html", tags: ["interactif", "drill"] }
              ]
            },
            {
              titre: "1 · Fil rouge Atelier Cyclo",
              resume: "Un même jeu de comptes traité comme un sujet de final, dans l'ordre des questions : chaque exercice réutilise les résultats du précédent.",
              items: [
                { type: "exercice", titre: "Ex 1 : bilan fonctionnel, FRNG, BFR, TN", resume: "Caractériser le bilan, passer en brut, FRNG 640 → 800, vérifier FRNG = BFR + TN, graphique et commentaire.", src: "/sh30/analyse/exercices/an01-bilan-fonctionnel-frng.md", tags: ["FRNG", "BFR", "bilan"] },
                { type: "exercice", titre: "Ex 2 : SIG et CAF par les deux méthodes", resume: "Production, VA, EBE, CAF ascendante et descendante (405), dotations, reprises, VCEAC, PCEA, quote-part de subvention, partage de la VA.", src: "/sh30/analyse/exercices/an02-sig-caf.md", tags: ["CAF", "SIG", "EBE"] },
                { type: "exercice", titre: "Ex 3 : tableau de financement T1", resume: "Dividendes par les réserves, piège de l'immobilisation en cours virée, subvention reçue, contrôle ΔFRNG = 160, commentaire par acteur.", src: "/sh30/analyse/exercices/an03-tableau-financement-t1.md", tags: ["T1", "piège"] },
                { type: "exercice", titre: "Ex 4 : T2, BFR et délais de paiement", resume: "Besoins et dégagements poste par poste, ΔBFR + ΔTN = ΔFRNG, délais clients et fournisseurs en TTC, BFR en jours de CA.", src: "/sh30/analyse/exercices/an04-t2-bfr-delais.md", tags: ["T2", "délais", "TVA"] },
                { type: "exercice", titre: "Ex 5 : ratios et synthèse rédigée", resume: "RS / ES, endettement / CAF, vétusté, taux d'intérêt, liquidité, puis la synthèse modèle « en position de force pour investir ? ».", src: "/sh30/analyse/exercices/an05-ratios-synthese.md", tags: ["ratios", "synthèse"] }
              ]
            },
            {
              titre: "2 · Annale",
              resume: "Le final A22 (LBO, boules de pétanque), partie 1, question par question.",
              items: [
                { type: "corrige", titre: "A22 partie 1 : LBO", resume: "Les huit questions avec le corrigé officiel, les sources à citer et les pourcentages qui manquent au corrigé (T1, synthèse).", src: "/sh30/analyse/exercices/an06-lbo-a22-partie1.md", tags: ["A22", "annale"] }
              ]
            },
            {
              titre: "3 · Questions de cours et chapitres 1-2",
              resume: "Les notions à expliquer en trois lignes, et le budget de trésorerie du début du cours.",
              items: [
                { type: "exercice", titre: "Ex 7 : questions de cours", resume: "17 questions qui reviennent : actif net, intérêt ou remboursement, amortissements et investissement, CAF, subvention, bilan fonctionnel ou de liquidité, EBE, projet.", src: "/sh30/analyse/exercices/an07-questions-de-cours.md", tags: ["cours", "rédaction"] },
                { type: "exercice", titre: "Ex 8 : budget de trésorerie et TVA", resume: "Encaissements et décaissements TTC sur trois mois, TVA à décaisser, budget résumé en 5 lignes, ce qui reste au bilan.", src: "/sh30/analyse/exercices/an08-budget-tresorerie-tva.md", tags: ["chap. 1-2", "TVA"] }
              ]
            }
          ]
        },
        {
          id: "projet",
          titre: "Projet d'investissement",
          recherche: "Chercher (ex. seuil, crédit-bail, VAN, A22)…",
          resume: "La partie 2 du final (10 points en A22) : compte de résultat différentiel, seuil de rentabilité, tableau d'emprunt, crédit-bail, ΔBFR en jours, plan de financement et VAN. Fil rouge le projet vélo cargo d'Atelier Cyclo, puis l'annale A22.",
          groupes: [
            {
              titre: "Vue d'ensemble",
              resume: "Commence ici : les étapes du projet dans l'ordre et l'outil pour t'entraîner sur des énoncés aléatoires.",
              items: [
                { type: "fiche", titre: "Mémo : le projet d'investissement", resume: "Dotations, tableau d'emprunt, compte de résultat différentiel, seuil, CAF et ΔBFR, plan de financement, crédit-bail, VAN, plan de la synthèse.", src: "/sh30/projet/exercices/memo-projet.md", tags: ["mémo", "fiche A4"] },
                { type: "atelier", titre: "Entraîneur de calculs", resume: "Un énoncé tiré au hasard à chaque clic : FRNG, dividendes, CAF, seuil de rentabilité, tableau d'emprunt, ΔBFR en jours, plan de financement, VAN. Correction pas à pas et score.", href: "/sh30/projet/ateliers/entraineur-calculs.html", tags: ["interactif", "drill"] }
              ]
            },
            {
              titre: "1 · Fil rouge : le projet vélo cargo",
              resume: "Le projet d'Atelier Cyclo chiffré étape par étape, comme dans un sujet : rentabilité, puis financement, puis valeur.",
              items: [
                { type: "exercice", titre: "Ex 1 : compte de résultat différentiel et seuil", resume: "L'entreprise E du cours (SR 375 000 €), puis le projet sur 3 ans : quatre familles de charges fixes, SR, point mort, seuil en vélos.", src: "/sh30/projet/exercices/pr01-cr-differentiel-seuil.md", tags: ["seuil", "MSCV"] },
                { type: "exercice", titre: "Ex 2 : tableau d'emprunt et prorata", resume: "LBO 3 000 à 3 %, Cyclo 500 à 4 %, où va chaque montant, emprunt versé en juillet, dotation au prorata, taux estimé.", src: "/sh30/projet/exercices/pr02-tableau-emprunt.md", tags: ["emprunt", "intérêts"] },
                { type: "exercice", titre: "Ex 3 : acheter ou crédit-bail ?", resume: "Effet sur le résultat, la CAF et la trésorerie, coût total, retraitement du bilan et du compte de résultat, avantages et limites.", src: "/sh30/projet/exercices/pr03-credit-bail.md", tags: ["crédit-bail", "retraitement"] },
                { type: "exercice", titre: "Ex 4 : ΔBFR en jours et plan de financement", resume: "CAF, ΔBFR à 72 jours, plan de t0 à N+3 qui ne tient pas en t0, deux corrections chiffrées, commentaire modèle.", src: "/sh30/projet/exercices/pr04-bfr-plan-financement.md", tags: ["plan", "ΔBFR"] },
                { type: "exercice", titre: "Ex 5 : VAN", resume: "Deux projets à 10 % et 20 %, délai de récupération, VAN du projet vélo cargo sur 3 et 5 ans, TRI en bonus.", src: "/sh30/projet/exercices/pr05-van.md", tags: ["VAN", "actualisation"] }
              ]
            },
            {
              titre: "2 · Annale et variantes",
              resume: "Le projet LBO du final A22, puis les pièges qui changent un calcul.",
              items: [
                { type: "corrige", titre: "A22 partie 2 : projet LBO", resume: "Charges fixes, SIG et compte de résultat différentiel, plan de financement de t0 à N+4, commentaire et avis complétés (seuil, pourcentages).", src: "/sh30/projet/exercices/pr06-lbo-a22-partie2.md", tags: ["A22", "annale"] },
                { type: "exercice", titre: "Ex 7 : pièges et variantes", resume: "Quote-part de subvention, premier établissement, mise au rebut, CIR, taux de marge qui s'améliore, RCAI négatif, dividendes, compte courant.", src: "/sh30/projet/exercices/pr07-pieges-variantes.md", tags: ["pièges", "veille du final"] }
              ]
            }
          ]
        }
      ]
    }
  ]
};
