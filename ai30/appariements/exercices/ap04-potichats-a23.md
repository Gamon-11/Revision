# Ex 4 : appariements, stabilité et potichats (final A23)

Exercice 1 du final A23 (2 points). Il est court, mais il contient le piège classique : un appariement qui n'est pas parfait et dont on demande quand même la stabilité.

## Énoncé

Un bar à chats a trois chats : Azraël, Bichou, Groucha. Quatre clients arrivent :

- Alice veut voir en priorité Bichou, puis Groucha ;
- Bob veut voir en priorité Groucha, puis Azraël ;
- Charlie préfère Bichou à Azraël ;
- David préfère Azraël, puis Groucha.

Préférences des chats :

| Rang | Bichou | Azraël | Groucha |
| --- | --- | --- | --- |
| 1 | Alice | Bob | Bob |
| 2 | Bob | Charlie | Charlie |
| 3 | Charlie | David | David |
| 4 | David | Alice | Alice |

La serveuse installe Alice avec Bichou, Bob avec Groucha, David avec Azraël ; Charlie reste seule.

1. La décision de la serveuse correspond-elle à un appariement parfait ?
2. Donne la définition de la stabilité d'un appariement.
3. Cette répartition est-elle stable ?

## Correction

<details class="corr"><summary>1. Appariement parfait ?</summary>

C = {(Alice, Bichou), (Bob, Groucha), (David, Azraël)}.

C est bien un **appariement** : chaque client et chaque chat apparaît au plus une fois.

Il n'est **pas parfait** : Charlie n'apparaît dans aucun couple. De toute façon aucun appariement ne peut être parfait ici, car il y a 4 clients pour 3 chats (\|A\| ≠ \|B\|).

</details>

<details class="corr"><summary>2. Définition de la stabilité</summary>

Un appariement C est **instable** s'il existe une **paire critique** (a, b) ∉ C telle que :

- a préfère b à son partenaire actuel (ou a est seul et b lui est acceptable),
- **et** b préfère a à son partenaire actuel (ou b est seul).

Formellement, pour un appariement parfait : ∃(a, b′) ∈ C, ∃(a′, b) ∈ C tels que b ≻a b′ et a ≻b a′. Un appariement est **stable** s'il n'a aucune paire critique : personne n'a intérêt à « s'enfuir » avec quelqu'un d'autre.

</details>

<details class="corr"><summary>3. La répartition est-elle stable ?</summary>

On teste chaque client qui pourrait vouloir mieux :

- Alice a Bichou, son premier choix : rien à chercher.
- Bob a Groucha, son premier choix : rien à chercher.
- David a Azraël, son premier choix : rien à chercher.
- **Charlie** est seule, donc préfère Bichou et Azraël à rien.
  - (Charlie, Bichou) : Bichou a Alice, classée **1re**, devant Charlie (3e). Pas critique.
  - (Charlie, Azraël) : Azraël a David, classé **3e**, et préfère **Charlie (2e)**. **Paire critique.**

**La répartition est instable** : Charlie et Azraël préfèrent tous les deux être ensemble.

**Correction proposée** : avec Gale-Shapley (clients proposant), Alice → Bichou (peut-être), Bob → Groucha (peut-être), Charlie → Bichou (non, Bichou garde Alice), Charlie → Azraël (peut-être), David → Azraël (non, Azraël garde Charlie), David → Groucha (non, Groucha garde Bob). David a épuisé sa liste.

Résultat **stable** : {(Alice, Bichou), (Bob, Groucha), (Charlie, Azraël)}, David reste seul. Par énumération, c'est le seul appariement stable de ce marché. La serveuse aurait dû installer Charlie, pas David, avec Azraël.

</details>
