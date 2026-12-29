# Révisions

Site statique de révision (HTML, CSS, JS, aucune compilation). Vercel le déploie tel quel.

## Déployer sur Vercel

1. Pousser ce dossier sur GitHub.
2. Sur vercel.com : *Add New → Project*, choisir le dépôt.
3. Framework preset : **Other**. Laisser *Build Command* et *Output Directory* vides.
4. Deploy. Chaque `git push` redéploie le site.

## Voir le site en local

Les fiches sont chargées avec `fetch`, donc il faut un petit serveur (ouvrir `index.html` directement ne suffit pas) :

```bash
npx serve .
```

`serve.json` donne à `serve` les mêmes adresses que Vercel (`/`, `/ai09`, `/connexion`, `/revision`, `/admin`, sans `.html`), sauf pour `fiche.html` : sinon la redirection de `/fiche.html?src=…` vers `/fiche` perd le `?src=` et affiche « Cette fiche n'existe pas ». Après une modification de `serve.json`, relancer `npx serve .` (il ne le relit qu'au démarrage). Vercel l'ignore et garde `vercel.json`. Évite `python3 -m http.server` : il ne connaît pas `/connexion` (404).

## Organisation

```
index.html                  accueil : choix de l'UV
fiche.html                  lecteur de fiches Markdown (tableaux, formules LaTeX)
assets/data.js              TOUT le contenu (UV, sections, ressources)
assets/app.js, site.css     rendu et style communs
ai09/index.html             page de l'UV : rappel de ce qu'il faut réviser + sections
ai30/index.html             page de l'UV AI30 (systèmes multi-agents)
ai30/cours/fiches/*.md      questions de cours avec réponses
ai30/vote/exercices/*.md    exemples du CM04 vote et annales corrigés
ai30/vote/ateliers/         calculateur de vote interactif
connexion.html              connexion / inscription (email + mot de passe + pseudo)
admin.html                  gestion des comptes : accepter / refuser les inscriptions (admins seulement)
assets/garde.js             connexion obligatoire : en haut du <head> de chaque page
revision.html               tableau de révision espacée (FSRS), façon Anki
assets/srs.js               Supabase + FSRS, et bloc « note la difficulté » en bas des ateliers
supabase/migration.sql      tables et règles de sécurité à lancer dans Supabase
supabase/MISE-EN-PLACE.md   les réglages Supabase à faire une fois
ai30/appariements/exercices/*.md  mariages stables, Gale-Shapley, TTC (Ch8, TD10, annales)
ai30/pouvoir/exercices/*.md       indices de pouvoir, Banzhaf, Shapley (TD10, annales)
ai30/jeux/exercices/*.md          Nash, équilibre parfait, négociation, Vickrey (TD9, annales)
sh30/index.html             page de l'UV SH30 (gestion financière) : format du final, priorités, antisèche
sh30/analyse/exercices/*.md partie 1 : bilan fonctionnel, FRNG, CAF, T1, T2, synthèse (fil rouge Atelier Cyclo, A22)
sh30/projet/exercices/*.md  partie 2 : CR différentiel, seuil, emprunt, crédit-bail, plan de financement, VAN, A22
sh30/projet/ateliers/       entraîneur de calculs (énoncés aléatoires corrigés)
ai09/metaheuristique/       section Métaheuristique
  index.html                page de la section (générée depuis data.js)
  ateliers/*.html           ateliers interactifs autonomes
  fiches/*.md               fiches et corrigés en Markdown
```

## Ajouter une ressource

- **Atelier** : déposer le `.html` dans `ai09/<section>/ateliers/`, puis ajouter dans `assets/data.js`
  `{ type: "atelier", titre: "…", resume: "…", href: "/ai09/<section>/ateliers/mon-atelier.html", tags: ["…"] }`.
  Ajouter juste après `<head>` : `<script src="/assets/garde.js"></script>` (connexion obligatoire).
  Ajouter juste avant `</body>` : `<script src="/assets/srs.js" data-atelier defer></script>` (bloc de notation).
  L'atelier apparaît tout seul dans le tableau de révision comme « nouveau ».
- **Fiche ou corrigé** : déposer le `.md` dans `ai09/<section>/fiches/`, puis ajouter
  `{ type: "fiche", titre: "…", resume: "…", src: "/ai09/<section>/fiches/ma-fiche.md" }`
  (`type: "corrige"` pour un corrigé). Les blocs ```` ```latex ```` sont rendus en formules.

## Ajouter une section (ex. PPC, PLNE)

1. Dans `assets/data.js`, copier le bloc de la section `metaheuristique` dans `sections`, changer `id`, `titre`, `resume`, `groupes`.
2. Copier le dossier : `cp ai09/metaheuristique/index.html ai09/<id>/index.html`, puis dans ce fichier
   remplacer `data-section="metaheuristique"` par `data-section="<id>"` (et le `<title>`).

## Ajouter une UV

1. Ajouter un objet dans `uvs` de `assets/data.js` (`id`, `code`, `nom`, `resume`, `couleur`, `sections`).
2. Créer `<id>/index.html` en copiant `ai09/index.html` : changer `data-uv="ai09"` et remplacer le bloc de rappel
   (format de l'épreuve, priorités, antisèche) par celui de la nouvelle UV.
3. Facultatif : `final: { debut: "2027-01-13T08:00:00+01:00", fin: "2027-01-13T10:00:00+01:00", salle: "…" }` dans l'UV
   affiche le compte à rebours de l'examen sur l'accueil et sur la page de l'UV (`+01:00` = heure de Paris en hiver).
4. Facultatif : `prochaine: "…"` dans l'UV affiche une carte « Prochaine section » sur sa page.

## Comptes et révision espacée

Chaque camarade crée un compte (email, mot de passe, pseudo) sur `/connexion`. En bas de chaque atelier,
il note la difficulté : Again, Hard, Good ou Easy. L'algorithme FSRS (bibliothèque ts-fsrs, version FSRS-6,
intervalles en jours) calcule la date de la prochaine révision. `/revision` liste les ateliers en retard,
à revoir aujourd'hui, les nouveaux (3 par jour par défaut, réglable) et ceux à venir.

Les données sont dans Supabase ; chacun ne voit que les siennes (règles RLS). Mise en place :
voir `supabase/MISE-EN-PLACE.md`. Les bibliothèques sont copiées dans `assets/vendor` (pas de CDN).

## Connexion obligatoire et validation des comptes

Tout le site demande d'être connecté (sauf `/connexion`). Un nouveau compte est « en attente » : il ne voit
rien tant qu'un admin ne l'a pas accepté sur `/admin` (lien « Admin » en haut à droite pour les admins).
Le contrôle des pages se fait dans le navigateur (site statique) : il cache les pages, mais un fichier `.md`
ou `.html` reste téléchargeable par qui connaît son adresse exacte. La progression et la liste des comptes,
elles, sont protégées par la base (RLS et fonctions `admin_*`).
