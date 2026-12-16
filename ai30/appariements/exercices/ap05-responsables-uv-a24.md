# Ex 5 : désignation des responsables d'UV (final A24)

Exercice 1 du final A24 (4 points) : le même problème traité d'abord comme un marché simple (Top Trading Cycles), puis comme un marché double (Gale-Shapley). C'est l'exercice le plus complet des annales sur ce chapitre.

## Énoncé

On affecte les UV {IA02, ML01, NF92, SY02, SY09} à 5 enseignants {BQ, CG, JBL, JPB, SL}. Préférences des enseignants (ordre décroissant) :

| ≥BQ | ≥CG | ≥JBL | ≥JPB | ≥SL |
| --- | --- | --- | --- | --- |
| SY09 | SY09 | SY09 | NF92 | NF92 |
| ML01 | ML01 | NF92 | IA02 | ML01 |
| SY02 | SY02 | ML01 | ML01 | IA02 |
| NF92 | IA02 | SY02 | SY09 | SY09 |
| IA02 | NF92 | IA02 | SY02 | SY02 |

1. Applique Top Trading Cycles avec l'affectation initiale {(BQ, IA02), (CG, ML01), (JBL, NF92), (JPB, SY02), (SL, SY09)}.

Un sondage auprès des étudiants donne les préférences des UV sur les enseignants :

| ≥IA02 | ≥ML01 | ≥NF92 | ≥SY02 | ≥SY09 |
| --- | --- | --- | --- | --- |
| CG | CG | CG | CG | CG |
| JPB | BQ | JPB | JBL | BQ |
| SL | JBL | SL | BQ | JBL |
| JBL | JPB | JBL | JPB | JPB |
| BQ | SL | BQ | SL | SL |

2. Qu'est-ce qu'un appariement ? Quand est-il parfait ? Stable ?
3. Donne un exemple d'appariement instable sur ces données.
4. Applique Gale-Shapley, les enseignants proposant, dans l'ordre alphabétique.
5. Quel impact a le choix des proposants ? Ferais-tu le même choix ?

## 1 · Top Trading Cycles

<details class="corr"><summary>Voir la correction</summary>

Chaque enseignant pointe vers **le propriétaire** de l'UV qu'il préfère parmi celles qui restent. Propriétaires : IA02 → BQ, ML01 → CG, NF92 → JBL, SY02 → JPB, SY09 → SL.

**Étape 1** (toutes les UV disponibles)

| Enseignant | Préfère | Pointe vers |
| --- | --- | --- |
| BQ | SY09 | SL |
| CG | SY09 | SL |
| JBL | SY09 | SL |
| JPB | NF92 | JBL |
| SL | NF92 | JBL |

Cycle : **SL → JBL → SL**. SL reçoit NF92, JBL reçoit SY09. Ils sortent avec leurs UV.

**Étape 2** (restent IA02, ML01, SY02)

| Enseignant | Préfère | Pointe vers |
| --- | --- | --- |
| BQ | ML01 | CG |
| CG | ML01 | CG (lui-même) |
| JPB | IA02 | BQ |

Cycle de longueur 1 : **CG → CG**. CG garde ML01.

**Étape 3** (restent IA02, SY02) : BQ préfère SY02 → pointe JPB ; JPB préfère IA02 → pointe BQ. Cycle **BQ → JPB → BQ** : BQ reçoit SY02, JPB reçoit IA02.

**Affectation finale** : {(BQ, SY02), (CG, ML01), (JBL, SY09), (JPB, IA02), (SL, NF92)}.

| Enseignant | Rang initial | Rang final |
| --- | --- | --- |
| BQ | 5 (IA02) | 3 (SY02) |
| CG | 2 (ML01) | 2 (ML01) |
| JBL | 2 (NF92) | 1 (SY09) |
| JPB | 5 (SY02) | 2 (IA02) |
| SL | 4 (SY09) | 1 (NF92) |

Personne ne perd au change (**rationalité individuelle**) et l'affectation est **Pareto-efficace**.

</details>

## 2 · Définitions

<details class="corr"><summary>Voir la correction</summary>

- **Appariement** : ensemble de couples (enseignant, UV) où chaque enseignant et chaque UV apparaît **au plus une fois**.
- **Parfait** : chaque enseignant et chaque UV apparaît **exactement une fois** (ici 5 couples).
- **Stable** : parfait et sans **paire critique**, c'est-à-dire sans couple (e, u) hors de l'appariement tel que e préfère u à son UV **et** u préfère e à son responsable.

</details>

## 3 · Un appariement instable

<details class="corr"><summary>Voir la correction</summary>

L'affectation initiale {(BQ, IA02), (CG, ML01), (JBL, NF92), (JPB, SY02), (SL, SY09)} : BQ préfère SY09 (1er) à IA02 (5e), et SY09 préfère BQ (2e) à SL (5e). **(BQ, SY09) est critique.**

Remarque utile : l'affectation **TTC** de la question 1 est **elle aussi instable** : (CG, SY09) est critique (CG préfère SY09 à ML01, et SY09 classe CG 1er devant JBL). TTC ne regarde pas les préférences des UV.

</details>

## 4 · Gale-Shapley, enseignants proposants

<details class="corr"><summary>Voir la correction</summary>

À chaque étape, l'enseignant libre le plus petit dans l'ordre alphabétique propose à la meilleure UV qu'il n'a pas encore sollicitée.

| # | Proposition | Réponse de l'UV | Raison |
| --- | --- | --- | --- |
| 1 | BQ → SY09 | peut-être | libre |
| 2 | CG → SY09 | peut-être, **lâche BQ** | CG (1er) ≻ BQ (2e) |
| 3 | BQ → ML01 | peut-être | libre |
| 4 | JBL → SY09 | non | garde CG |
| 5 | JBL → NF92 | peut-être | libre |
| 6 | JPB → NF92 | peut-être, **lâche JBL** | JPB (2e) ≻ JBL (4e) |
| 7 | JBL → ML01 | non | garde BQ (2e) ≻ JBL (3e) |
| 8 | JBL → SY02 | peut-être | libre |
| 9 | SL → NF92 | non | garde JPB (2e) ≻ SL (3e) |
| 10 | SL → ML01 | non | garde BQ (2e) ≻ SL (5e) |
| 11 | SL → IA02 | peut-être | libre |

**Résultat** : {(BQ, ML01), (CG, SY09), (JBL, SY02), (JPB, NF92), (SL, IA02)}, stable.

</details>

## 5 · Impact du choix des proposants

<details class="corr"><summary>Voir la correction</summary>

**En général** : AD renvoie l'appariement stable **le meilleur pour les proposants** et **le pire pour les disposants**. Faire proposer les enseignants favorise leurs préférences ; faire proposer les UV favorise celles des étudiants.

**Ici** : si les UV proposent, on obtient **le même appariement** (SY09 → CG, NF92 → JPB, IA02 → SL, SY02 → JBL, ML01 → BQ). C'est normal : en énumérant les 5! = 120 affectations, il n'y a qu'**un seul appariement stable**. Toutes les UV classent CG en premier, ce qui contraint beaucoup le marché. Le choix des proposants n'a donc **aucun impact** sur ces données.

**Quel choix faire ?** C'est une question de valeurs, à justifier. Si on veut des enseignants motivés, on les fait proposer. Si on veut satisfaire les étudiants, on fait proposer les UV, comme Parcoursup fait proposer les établissements. Il faut aussi comparer avec TTC : la somme des rangs des enseignants vaut 9 avec TTC contre 11 avec Gale-Shapley, mais TTC est instable. Il faut choisir entre **efficacité** pour les enseignants et **stabilité**.

</details>
