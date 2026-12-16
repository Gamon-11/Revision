# Ex 3 : Top Trading Cycles, les desserts des philosophes (TD10)

Deuxième partie du TD10 : dérouler TTC sur 7 agents, puis démontrer que le bien-être utilitariste augmente à chaque étape.

## Énoncé

Sept philosophes reçoivent chacun un dessert : Camus → Crumble, Descartes → Éclair, Foucault → Flan, Laplace → Mille-feuille, Morin → Opéra, Pascal → Paris-Brest, Voltaire → Trianon. Ils échangent pour mieux finir leur repas. Préférences (du préféré au moins aimé) :

| Rang | Camus | Descartes | Foucault | Laplace | Morin | Pascal | Voltaire |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Crumble | Flan | Mille-feuille | Opéra | Flan | Crumble | Éclair |
| 2 | Flan | Opéra | Opéra | Crumble | Trianon | Trianon | Paris-Brest |
| 3 | Mille-feuille | Paris-Brest | Flan | Flan | Crumble | Flan | Flan |
| 4 | Paris-Brest | Éclair | Crumble | Mille-feuille | Opéra | Mille-feuille | Crumble |
| 5 | Opéra | Crumble | Éclair | Éclair | Paris-Brest | Éclair | Opéra |
| 6 | Éclair | Trianon | Paris-Brest | Trianon | Mille-feuille | Paris-Brest | Mille-feuille |
| 7 | Trianon | Mille-feuille | Trianon | Paris-Brest | Éclair | Opéra | Trianon |

1. Applique Top Trading Cycles et donne, étape par étape, les cycles d'échange et l'affectation finale.
2. Montre qu'à chaque étape de TTC, le bien-être utilitariste augmente strictement.

## 1 · Déroulé de TTC

<details class="corr"><summary>Voir la correction</summary>

Chaque philosophe pointe vers le **propriétaire** de son dessert préféré parmi ceux qui restent.

**Étape 1**

| Philosophe | Dessert préféré | Pointe vers |
| --- | --- | --- |
| Camus | Crumble | **Camus** (lui-même) |
| Descartes | Flan | Foucault |
| Foucault | Mille-feuille | Laplace |
| Laplace | Opéra | Morin |
| Morin | Flan | Foucault |
| Pascal | Crumble | Camus |
| Voltaire | Éclair | Descartes |

Cycles :

- **Camus → Camus** (cycle de longueur 1) : Camus garde son Crumble.
- **Foucault → Laplace → Morin → Foucault** : Foucault reçoit le Mille-feuille, Laplace l'Opéra, Morin le Flan.

Descartes, Pascal et Voltaire pointent vers des agents qui sortent, mais ne sont pas dans un cycle : ils restent.

**Étape 2** (restent Éclair, Paris-Brest, Trianon)

| Philosophe | Dessert préféré restant | Pointe vers |
| --- | --- | --- |
| Descartes | Paris-Brest (3e) | Pascal |
| Pascal | Trianon (2e) | Voltaire |
| Voltaire | Éclair (1er) | Descartes |

Cycle **Descartes → Pascal → Voltaire → Descartes**.

**Affectation finale**

| Philosophe | Dessert | Rang avant | Rang après |
| --- | --- | --- | --- |
| Camus | Crumble | 1 | 1 |
| Descartes | Paris-Brest | 4 | 3 |
| Foucault | Mille-feuille | 3 | 1 |
| Laplace | Opéra | 4 | 1 |
| Morin | Flan | 4 | 1 |
| Pascal | Trianon | 6 | 2 |
| Voltaire | Éclair | 7 | 1 |

Cinq philosophes sur sept ont leur premier choix. Personne n'est moins bien qu'au départ.

</details>

## 2 · Le bien-être utilitariste augmente

<details class="corr"><summary>Voir la correction</summary>

**Modélisation** : on prend une utilité de type Borda, u_i(d) = 8 − rang_i(d) (7 pour le premier choix, 1 pour le dernier). Le bien-être utilitariste est W = Σ_i u_i(dessert de i).

**Démonstration** : à une étape de TTC, le dessert d'un agent i encore présent est encore disponible. Le dessert que i pointe est son préféré parmi les disponibles, donc **i le préfère ou c'est le sien**.

- Si i est dans un cycle de longueur 1, il garde son dessert : u_i ne change pas.
- Si i est dans un cycle de longueur ≥ 2, il reçoit le dessert d'un **autre** agent, qu'il préfère **strictement** au sien (préférences strictes) : u_i augmente strictement.
- Les agents hors cycle ne changent pas de dessert.

Donc W ne diminue jamais, et augmente **strictement** dès que l'étape contient un cycle de longueur ≥ 2. C'est le cas à chaque étape ici. Le seul cas où W stagne est une étape où **tous** les cycles sont des agents qui gardent leur bien : l'énoncé sous-entend que ce n'est pas le cas.

**Vérification numérique** :

| | Utilités (C, D, F, L, M, P, V) | W |
| --- | --- | --- |
| Départ | 7, 4, 5, 4, 4, 2, 1 | **27** |
| Après l'étape 1 | 7, 4, **7**, **7**, **7**, 2, 1 | **35** |
| Après l'étape 2 | 7, **5**, 7, 7, 7, **6**, **7** | **46** |

Le résultat tient pour toute utilité qui respecte les préférences, pas seulement pour Borda : l'argument n'utilise que « préféré strictement ⇒ utilité strictement plus grande ».

</details>
