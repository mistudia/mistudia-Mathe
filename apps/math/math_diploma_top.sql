-- math_diploma_top.sql – 09.12.2026 (Wunsch Markus): gemeinsame Bestenliste fürs Einmaleins-Diplom (Mathe-App)
--   - je Spieler und Diplom (kleines „ee“ / großes „ge“ Einmaleins, Modus mal/geteilt/plus/minus/profi) die schnellste
--     fehlerfreie Zeit in Sekunden – nur echte Diplome (alle Reihen, ohne „doppelte Zeit“), das prüft die App.
--   - Eintragen nur angemeldet (VocabBoss-Konto, auth.uid()), Lesen auch ohne Anmeldung (nur Name + Zeit).
--   - Grobe Plausibilitätsprüfung: mindestens 30 Sekunden, höchstens 20 Minuten.
-- Ausführen: Supabase-Dashboard → SQL Editor → einfügen → Run. Mehrfach ausführbar.

create table if not exists public.math_diploma_times (
  user_id     uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  app         text        not null check (app in ('ee', 'ge')),
  mode        text        not null check (mode in ('mal', 'geteilt', 'plus', 'minus', 'profi')),
  name        text        not null check (char_length(name) between 1 and 40),
  secs        integer     not null check (secs between 30 and 1200),
  updated_at  timestamptz not null default now(),
  primary key (user_id, app, mode)
);
create index if not exists math_diploma_times_top_idx on public.math_diploma_times (app, mode, secs, updated_at);
alter table public.math_diploma_times enable row level security;
revoke all on public.math_diploma_times from anon, authenticated;

-- Zeit eintragen (nur schneller als die bisherige wird übernommen). Ergebnis: true = neue eigene Bestzeit
create or replace function public.submit_math_diploma(p_app text, p_mode text, p_name text, p_secs integer)
returns boolean
language plpgsql security definer set search_path = public volatile
as $$
declare v_old integer;
begin
  if auth.uid() is null then return false; end if;
  if p_app not in ('ee', 'ge') or p_mode not in ('mal', 'geteilt', 'plus', 'minus', 'profi') then return false; end if;
  if p_secs is null or p_secs < 30 or p_secs > 1200 then return false; end if;
  if p_app = 'ee' and p_mode = 'profi' then return false; end if;
  select secs into v_old from public.math_diploma_times where user_id = auth.uid() and app = p_app and mode = p_mode;
  if v_old is not null and v_old <= p_secs then
    update public.math_diploma_times set name = left(coalesce(nullif(trim(p_name), ''), '?'), 40)
     where user_id = auth.uid() and app = p_app and mode = p_mode;
    return false;
  end if;
  insert into public.math_diploma_times (user_id, app, mode, name, secs, updated_at)
  values (auth.uid(), p_app, p_mode, left(coalesce(nullif(trim(p_name), ''), '?'), 40), p_secs, now())
  on conflict (user_id, app, mode) do update set secs = excluded.secs, name = excluded.name, updated_at = now();
  return true;
end $$;

-- Top 10 (schnellste zuerst; bei gleicher Zeit zählt, wer sie zuerst hatte) + die eigene Zeile, falls nicht in der Top 10
create or replace function public.get_math_diploma_top(p_app text, p_mode text)
returns table (rank integer, name text, secs integer, is_me boolean)
language sql security definer set search_path = public stable
as $$
  with r as (
    select (rank() over (order by t.secs, t.updated_at))::integer as rk, t.name, t.secs, (t.user_id = auth.uid()) as me
      from public.math_diploma_times t where t.app = p_app and t.mode = p_mode
  )
  select rk, name, secs, me from r where rk <= 10 or me order by rk limit 11
$$;

revoke all on function public.submit_math_diploma(text, text, text, integer) from public, anon;
grant execute on function public.submit_math_diploma(text, text, text, integer) to authenticated;
grant execute on function public.get_math_diploma_top(text, text) to anon, authenticated;
