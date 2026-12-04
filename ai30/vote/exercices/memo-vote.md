# Mémo : règles de vote et propriétés

Tout le CM04 sur une page, à recopier sur la feuille A4 manuscrite (2 feuilles recto-verso autorisées depuis A22). Les exercices de la section appliquent chaque ligne.

## Vocabulaire

| Terme | Définition à écrire |
| --- | --- |
| Profil P | Liste des préférences (ordres totaux stricts) des n votants sur les m candidats : P = (≥1, …, ≥n). |
| SWF (fonction de bien-être social) | Associe à un profil un **ordre** social sur les candidats. |
| SCF (fonction de choix social) | Associe à un profil le ou les **candidats élus** ; s'il y en a plusieurs, on départage (tie-break). |
| N(x, y) | Nombre de votants qui classent x avant y. |
| x bat y | N(x, y) > N(y, x) (majorité **stricte**). |
| Gagnant de Condorcet | Bat tous les autres en duel. Unique s'il existe, peut ne pas exister. |
| Perdant de Condorcet | Battu par tous les autres. |
| Graphe de majorité | Arc x → y si x bat y. Gagnant de Condorcet = arc vers tous. Peut contenir des cycles (paradoxe de Condorcet). |
| Condorcet cohérente | Élit le gagnant de Condorcet quand il existe. |
| Manipulation | Un votant déclare un faux bulletin et obtient un résultat qu'il préfère. |

Hypothèses du cours : agents coopératifs et honnêtes, aucun prioritaire, un seul choix à la fois, préférences **strictes et totales**.

## Les règles

| Règle | Calcul | Remarque clé |
| --- | --- | --- |
| Majoritaire simple | Le plus de 1ers choix | Peut élire le **perdant** de Condorcet |
| Deux tours | > 50 % au 1er tour, sinon duel des 2 premiers | Jamais le perdant de Condorcet, mais pas Condorcet cohérent |
| Sans classement {k} | Chaque votant vote pour k candidats | {m − 1} = veto ; {1, …, m} = **assentiment** (le moins manipulable des non rangés, Fishburn) |
| Par score (s0 ≤ … ≤ sm−1) | sᵢ points au rang i en partant du bas | s = (0, …, 0, 1) : majoritaire simple ; (0, 1, …, m − 1) : **Borda** |
| Copeland | +1 par duel gagné, −1 perdu, 0 nul | Condorcet cohérente, monotone |
| Kramer-Simpson | score(x) = min N(x, y) | Le moins de regrets ; Condorcet cohérente, monotone |
| Young | Moins de **votants** à retirer pour que x soit gagnant de Condorcet | |
| Dodgson | Moins de **flips** (échanges adjacents) pour que x soit gagnant de Condorcet | |
| Kemeny | Ordre qui minimise la somme des distances de Kendall au profil ; on élit son 1er | Chercher parmi les m! ordres |
| Tournoi | Duels successifs selon un arbre fixé | Condorcet cohérente ; le résultat dépend de l'arbre |
| IRV (vote alternatif) | On élimine le **moins de 1ers choix** jusqu'à une majorité stricte | Généralise le deux-tours |
| Coombs | On élimine le **plus de derniers rangs** jusqu'à une majorité stricte | Favorise le compromis |
| Électeur médian | Pic de l'électeur médian (préférences **à pic simple**) | Donne le gagnant de Condorcet, non manipulable |

## Propriétés

| Propriété | Définition courte |
| --- | --- |
| Domaine universel | Un résultat pour tout profil |
| Anonymat | Tous les votants traités pareil |
| Neutralité | Tous les candidats traités pareil |
| Monotonie | Si x est élu et que seules les préférences sur x s'améliorent, x reste élu |
| Séparabilité | x élu par P1 et par P2 ⇒ x élu par P1 ∪ P2 |
| Continuité | Si P1 élit a et P2 élit b, k copies de P1 ∪ P2 élisent a pour k assez grand |
| Participation | Ajouter un votant i ne fait élire que x ou un candidat que i préfère à x |
| Unanimité (Pareto) | Tous préfèrent a à b ⇒ la société aussi |
| IIA | L'ordre social entre a et b ne dépend que des ordres individuels entre a et b |
| Absence de dictateur | Aucun votant dont la préférence stricte s'impose toujours |

| | Monotone | Séparable | Participation | Condorcet cohérente |
| --- | --- | --- | --- | --- |
| Toute méthode par score (simple, Borda) | oui | oui | oui | **non** (m > 2) |
| Deux tours | **non** (ex 3.2) | **non** (ex 3.4) | **non** (ex 3.3) | non (ex 3.1) |
| Copeland, Simpson | oui | non | non (m > 3) | oui |

Résultats généraux : **aucune** règle Condorcet cohérente n'est séparable ; aucune n'a la participation dès 4 candidats.

## Théorèmes

- **May (1952)** : 2 candidats, n impair : la majorité est la seule règle universelle, anonyme, neutre, monotone et à gagnant unique.
- **Arrow (1951)** : avec au moins 3 candidats, aucune SWF n'est à la fois universelle, unanime, IIA et sans dictateur.
- **Électeur médian** : sur des préférences à pic simple, le pic de l'électeur médian est gagnant de Condorcet, et la méthode vérifie unanimité, IIA, absence de dictateur.
- **Jury de Condorcet (1785)** : jurés indépendants qui se trompent chacun avec p < 1/2 : la majorité a raison avec une probabilité qui tend vers 1.

## Pièges de rédaction

- Toujours écrire **les effectifs** de chaque colonne dans les sommes : « a/b : 5 + 3 = 8 contre 4 ».
- Vérifier : n total, N(x, y) + N(y, x) = n, somme des scores de Borda = n × m(m − 1)/2.
- Deux tours et IRV : « majorité » = **strictement plus** de n/2.
- Égalité dans un duel : pas de gagnant de Condorcet pour les deux candidats concernés.
- **Annoncer la règle de départage** avant de l'utiliser (Copeland, Coombs, Kemeny tombent souvent à égalité).
- « Le plus de victoires », c'est Copeland, pas Condorcet (erreur de ChatGPT en A22).
