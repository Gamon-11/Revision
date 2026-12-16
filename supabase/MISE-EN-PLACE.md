# Mettre en place les comptes et la révision espacée

À faire une seule fois, dans le tableau de bord Supabase (supabase.com → ton projet).

## 1. Créer les tables (2 min)

1. Menu de gauche : **SQL Editor** → **New query**.
2. Copier tout le contenu de `supabase/migration.sql`, le coller, cliquer **Run**.
3. Le message attendu est « Success. No rows returned ». Dans **Table Editor**, tu dois voir
   `profiles`, `cartes` et `revisions` (avec le badge RLS activé).

Le script peut être relancé sans danger : il ne supprime aucune donnée.

## 1 bis. Devenir admin

Après avoir créé ton propre compte sur le site, lance dans SQL Editor (avec ton email) :

```sql
update public.profiles set est_admin = true, statut = 'accepte'
  where id = (select id from auth.users where email = 'ton.email@exemple.fr');
```

Ensuite, la page `/admin` liste les demandes d'inscription : Accepter, Refuser, Supprimer, Rendre admin.

## 2. Régler la connexion

Menu **Authentication** :

- **URL Configuration**
  - *Site URL* : l'adresse de ton site Vercel, par ex. `https://mon-site.vercel.app`.
  - *Redirect URLs* → **Add URL** : `https://mon-site.vercel.app/**`
    (et `http://localhost:8000/**` si tu testes en local avec `python3 -m http.server 8000`).
  Sans ça, les liens envoyés par mail (confirmation, mot de passe oublié) renvoient vers une mauvaise adresse.
- **Sign In / Providers → Email**
  - *Confirm email* : **à désactiver de préférence**. Le service d'email gratuit de Supabase n'envoie
    que très peu de mails par heure, donc si 10 camarades s'inscrivent en même temps, certains
    ne recevront rien. Désactivé, on est connecté directement après l'inscription.
    Si tu le laisses activé, le site affiche « ouvre le mail de confirmation » et tout marche aussi.
  - *Minimum password length* : 6 par défaut, c'est le minimum possible chez Supabase. Laisse les
    autres exigences (chiffres, symboles…) décochées : aucune règle de complexité.
- *Allow new users to sign up* (dans **Sign In / Providers**) doit rester activé.

Les mots de passe ne sont jamais stockés en clair : Supabase les hache avec bcrypt.
Ni toi ni personne ne peut les lire, même dans le tableau de bord.

## 3. Pousser le site

`git add . && git commit -m "Comptes et révision espacée" && git push` : Vercel redéploie.

## Vérifier

1. Ouvrir `/connexion`, créer un compte avec un pseudo.
2. Ouvrir un atelier, descendre en bas, cliquer Good.
3. Ouvrir `/revision` : l'atelier est dans « À venir », en vert clair.
4. Dans Supabase → Table Editor → `cartes`, la ligne est là.

## En cas de problème

| Message sur le site | Cause probable |
|---|---|
| « La base n'est pas prête » | Le script SQL n'a pas été lancé (étape 1). |
| « Accès refusé par la base » | Le script a planté avant les GRANT : le relancer. |
| « Email not confirmed » | Confirm email est activé et le lien n'a pas été cliqué. |
| Le lien du mail ouvre localhost | Site URL / Redirect URLs pas réglés (étape 2). |
