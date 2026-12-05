-- Révisions : comptes, pseudos et révision espacée des ateliers.
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- On peut le relancer sans risque : il ne supprime aucune donnée.

-- 1. Profils : un pseudo par compte ---------------------------------------
create table if not exists public.profiles (
  id                 uuid primary key references auth.users (id) on delete cascade,
  pseudo             text not null check (char_length(btrim(pseudo)) between 1 and 30),
  nouveaux_par_jour  integer not null default 3 check (nouveaux_par_jour between 0 and 50),
  created_at         timestamptz not null default now()
);

-- 2. Cartes : l'état FSRS de chaque atelier pour chaque personne ----------
create table if not exists public.cartes (
  user_id            uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_id            text not null check (char_length(item_id) between 1 and 200),
  carte              jsonb not null,          -- carte ts-fsrs (stabilité, difficulté, échéance…)
  carte_precedente   jsonb,                   -- état avant la dernière note, pour pouvoir la corriger
  echeance           timestamptz not null,
  derniere_note      smallint not null check (derniere_note between 1 and 4),  -- 1 Again, 2 Hard, 3 Good, 4 Easy
  derniere_revision  timestamptz not null,
  nb_revisions       integer not null default 1,
  created_at         timestamptz not null default now(),  -- date de la première note (limite de nouveaux par jour)
  updated_at         timestamptz not null default now(),
  primary key (user_id, item_id)
);
create index if not exists cartes_echeance_idx on public.cartes (user_id, echeance);

-- 3. Historique de toutes les notes -------------------------------------
create table if not exists public.revisions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_id     text not null check (char_length(item_id) between 1 and 200),
  note        smallint not null check (note between 1 and 4),
  correction  boolean not null default false,
  journal     jsonb,
  revu_le     timestamptz not null default now()
);
create index if not exists revisions_user_idx on public.revisions (user_id, revu_le desc);

-- 4. Sécurité : chacun ne voit et ne modifie que ses propres lignes -----
alter table public.profiles  enable row level security;
alter table public.cartes    enable row level security;
alter table public.revisions enable row level security;

-- L'accès API automatique est désactivé sur ce projet : on donne les droits à la main,
-- uniquement aux personnes connectées (rôle authenticated). Les visiteurs anonymes n'ont rien.
grant usage on schema public to authenticated;
grant select, insert, update          on public.profiles  to authenticated;
grant select, insert, update, delete  on public.cartes    to authenticated;
grant select, insert                  on public.revisions to authenticated;
revoke all on public.profiles, public.cartes, public.revisions from anon;

drop policy if exists "profil : lire le sien"     on public.profiles;
drop policy if exists "profil : créer le sien"    on public.profiles;
drop policy if exists "profil : modifier le sien" on public.profiles;
create policy "profil : lire le sien"     on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profil : créer le sien"    on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "profil : modifier le sien" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "cartes : lire les siennes"      on public.cartes;
drop policy if exists "cartes : créer les siennes"     on public.cartes;
drop policy if exists "cartes : modifier les siennes"  on public.cartes;
drop policy if exists "cartes : supprimer les siennes" on public.cartes;
create policy "cartes : lire les siennes"      on public.cartes for select to authenticated using ((select auth.uid()) = user_id);
create policy "cartes : créer les siennes"     on public.cartes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "cartes : modifier les siennes"  on public.cartes for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "cartes : supprimer les siennes" on public.cartes for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "revisions : lire les siennes"  on public.revisions;
drop policy if exists "revisions : créer les siennes" on public.revisions;
create policy "revisions : lire les siennes"  on public.revisions for select to authenticated using ((select auth.uid()) = user_id);
create policy "revisions : créer les siennes" on public.revisions for insert to authenticated with check ((select auth.uid()) = user_id);

-- 5. Création automatique du profil à l'inscription ---------------------
-- Le pseudo saisi sur la page d'inscription arrive dans les métadonnées du compte.
create or replace function public.creer_profil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, pseudo)
  values (
    new.id,
    left(coalesce(nullif(btrim(new.raw_user_meta_data ->> 'pseudo'), ''), split_part(new.email, '@', 1), 'anonyme'), 30)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke execute on function public.creer_profil() from public, anon, authenticated;

drop trigger if exists creer_profil_apres_inscription on auth.users;
create trigger creer_profil_apres_inscription
  after insert on auth.users
  for each row execute function public.creer_profil();
