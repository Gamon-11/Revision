# Ex 4 : enchère de Vickrey et mécanismes sincères (TD9, A21, A24)

L'exercice 3 du TD9 (prouver que Vickrey est sincère), puis deux annales qui posent la même question : « l'agent a-t-il intérêt à dire la vérité ? ». La méthode est toujours la même : fixer ce que font les autres, puis comparer la vérité à **toutes** les déviations.

## Exercice 4.1 : Vickrey est sincère (TD9)

Les acheteurs soumettent des offres privées. L'objet va au plus offrant, qui paie la **deuxième offre la plus élevée** ; les autres ne paient rien. Montre que le mécanisme est **sincère** : pour chaque acheteur, offrir sa propre évaluation est une stratégie **faiblement dominante** (quel que soit le comportement des autres, sincères ou non, aucune stratégie n'est strictement plus profitable).

<details class="corr"><summary>Voir la correction</summary>

**Notations** : l'acheteur i a une valeur v pour l'objet et offre b. On fixe les offres des autres, quelles qu'elles soient, et on note **m la plus haute d'entre elles**. Le gain de i est :

- v − m s'il gagne (b > m) : il paie m, **pas son offre** ;
- 0 s'il perd (b < m).

(En cas d'égalité b = m, on suppose un départage quelconque ; le gain vaut alors v − m ou 0, et les arguments ci-dessous restent valables.)

**Gain de la vérité (b = v)** : max(v − m, 0). Il gagne exactement quand c'est rentable.

**On compare avec toute autre offre b ≠ v**, en distinguant deux cas sur m :

| Cas | Vérité b = v | Autre offre b | Conclusion |
| --- | --- | --- | --- |
| **m < v** | gagne, v − m > 0 | si b > m : gagne, même gain v − m (il paie m, pas b) ; si b < m : perd, 0 | jamais mieux, parfois pire (sous-enchérir fait perdre une affaire) |
| **m > v** | perd, 0 | si b < m : perd, 0 ; si b > m : gagne et paie m > v, gain v − m **< 0** | jamais mieux, parfois pire (sur-enchérir fait payer trop cher) |
| m = v | gain 0 quel que soit le résultat | gain 0 quel que soit le résultat | égal |

Dans tous les cas, gain(b) ≤ gain(v) : **offrir sa valeur est faiblement dominant**. Cela ne dépend pas des autres offres, donc pas de l'hypothèse que les autres sont sincères.

**Pourquoi ça marche** : l'offre de i décide seulement **s'il gagne**, jamais **combien il paie** (c'est m qui fixe le prix). Mentir ne peut donc que lui faire gagner quand il ne fallait pas, ou perdre quand il fallait gagner.

**À comparer** : dans une enchère au premier prix, le gagnant paie son offre, donc offrir v donne toujours un gain nul : il faut **sous-enchérir**, et le mécanisme n'est pas sincère.

</details>

## Exercice 4.2 : la pièce truquée (final A24)

Khaled a truqué une pièce : P(pile) = p ∈ [0, 1]. Pour connaître p, on lui propose : il annonce q ∈ [0, 1], puis on lance la pièce ; si pile, on lui donne q, sinon 1 − q. Khaled est rationnel.

1. Qu'est-ce qu'un agent rationnel ?
2. Calcule l'utilité de l'agent comme une fonction affine de q. Donne sa valeur maximale sur [0, 1].
3. Dans quel cas dit-il la vérité (q = p) ? Sinon, que va-t-il annoncer ?

<details class="corr"><summary>Voir la correction</summary>

**1.** Un agent **rationnel** choisit l'action qui maximise son utilité (ici l'espérance de gain), compte tenu de ce qu'il sait.

**2.** U(q) = p·q + (1 − p)·(1 − q) = **(2p − 1)·q + (1 − p)**.

- Si p > 1/2 : la pente est positive, le maximum est en q = 1, U = **p**.
- Si p < 1/2 : la pente est négative, le maximum est en q = 0, U = **1 − p**.
- Si p = 1/2 : U = 1/2 pour tout q.

**3.** Khaled annonce q = 1 si p > 1/2, q = 0 si p < 1/2. Il ne dit la vérité que si **p ∈ {0, 1/2, 1}** (pour p = 1/2, il est indifférent et peut annoncer 1/2). Dans les autres cas, il **exagère** vers 0 ou 1 : le mécanisme **n'est pas sincère**.

Pour aller plus loin : un mécanisme sincère existe, par exemple payer 1 − (1 − q)² si pile et 1 − q² si face (règle de score quadratique). L'espérance vaut alors 1 − p(1 − q)² − (1 − p)q², maximale en **q = p** (dérivée 2p(1 − q) − 2(1 − p)q = 0 ⟺ q = p).

</details>

## Exercice 4.3 : le mécanisme de Posner (final A21)

L'usine Mondiablo a un profit M > 0. En aval, une coopérative de pêche aurait un profit C > 0 sans usine, mais la pollution lui coûte P > 0 (profit C − P > 0). La cour connaît la pollution, pas M ni P. Mécanisme : M annonce x (bénéfice de l'usine), C annonce y (pertes de la coopérative), simultanément. Si x < y, l'usine ferme. Si x ≥ y, l'usine reste ouverte mais verse y à la coopérative.

1. Décris le jeu sous forme normale.
2. Discute l'optimum utilitariste selon M et P.
3. Montre que la sincérité (x = M) est dominante pour le joueur M.
4. Montre que la sincérité (y = P) n'est pas dominante pour le joueur C.
5. et 6. Détermine les équilibres de Nash. (L'énoncé distingue M > C et M ≤ C ; le calcul montre que le seuil pertinent est M comparé à **P** : c'est sans doute une coquille, signale-le sur ta copie.)

<details class="corr"><summary>Voir la correction</summary>

**1. Forme normale.** Joueurs M et C ; stratégies x ≥ 0 et y ≥ 0 (un continuum). Gains :

| | Gain de M | Gain de C |
| --- | --- | --- |
| x < y (fermeture) | 0 | C |
| x ≥ y (ouverture) | M − y | C − P + y |

**2. Optimum utilitariste.** Somme des gains : C si l'usine ferme, M + C − P si elle reste ouverte (le transfert y s'annule). Il faut **garder l'usine si M > P**, la fermer si M < P (indifférent si M = P).

**3. M sincère est dominant.** Fixons y quelconque.

- Si y < M : ouvrir rapporte M − y > 0, fermer rapporte 0. x = M donne x ≥ y, donc l'ouverture : c'est optimal.
- Si y > M : ouvrir rapporte M − y < 0. x = M < y donne la fermeture (0) : optimal.
- Si y = M : ouvrir rapporte 0, fermer aussi : tout x est optimal, x = M en particulier.

x = M est toujours une meilleure réponse : **faiblement dominante**. Comme pour Vickrey, l'annonce de M décide seulement **si** l'usine reste, pas **combien** M paie.

**4. C sincère n'est pas dominant.** Contre-exemple : M annonce x > P. Avec y = P, l'usine reste et C gagne C − P + P = C. Avec y = x, l'usine reste aussi et C gagne C − P + x > C. **Exagérer ses pertes** (jusqu'à x) est strictement mieux : la sincérité n'est pas dominante, car l'annonce de C fixe le montant qu'il reçoit.

**5 et 6. Équilibres de Nash** (stratégies pures).

Meilleures réponses de C à x : si x > P, **y = x** (garder l'usine et toucher le maximum) ; si x < P, tout **y > x** (faire fermer, gain C > C − P + y pour y ≤ x) ; si x = P, tout y ≥ P.

Meilleures réponses de M à y : tout x ≥ y si y < M ; tout x < y si y > M ; tout x si y = M.

En croisant :

- **Équilibres avec ouverture** : x = y avec **P ≤ y ≤ M**. Ils existent si et seulement si **M ≥ P**. C empoche tout le profit qu'il peut : il reçoit y entre P et M.
- **Équilibres avec fermeture** : x < y, x ≤ P et y ≥ M. Ils existent dans **tous** les cas (par exemple x = 0 et y = max(M, P) + 1).

**7. Conclusion.** Quand M < P, tous les équilibres ferment l'usine : c'est l'optimum. Quand M > P, il existe des équilibres efficaces (usine ouverte, C indemnisé entre P et M), mais aussi des équilibres **inefficaces** où l'usine ferme. Le mécanisme ne garantit donc pas l'optimum, contrairement à Vickrey où la sincérité de tous suffit.

</details>
