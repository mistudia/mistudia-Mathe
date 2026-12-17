-- math_certificates.sql – 17.12.2026 (Wunsch Markus): prüfbare Diplom-Nummer mit QR-Code für die Mathe-App
--   - Wer angemeldet ist (VocabBoss-Konto oder gekoppelt, auth.uid()), bekommt beim Einmaleins-Diplom eine Nummer,
--     z. B. EE-20261217-7K3QZP. Sie steht mit QR-Code auf dem Diplom.
--   - Jeder kann sie auf math.mistudia.com/verify/?id=… prüfen (nur Name, Diplom, Zeit, Level, Datum – keine E-Mail).
--   - Den Namen auf dem Diplom kann nur der Inhaber ändern (rename_math_certificate).
--   - Grobe Grenzen: Zeit 30 s bis 20 Min., höchstens 30 Diplome pro Person und Tag.
-- Ausführen: Supabase-Dashboard → SQL Editor → einfügen → Run. Mehrfach ausführbar.

create table if not exists public.math_certificates (
  id          text        primary key,
  user_id     uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  app         text        not null check (app in ('ee', 'ge')),
  mode        text        not null check (mode in ('mal', 'geteilt', 'plus', 'minus', 'profi')),
  name        text        not null default '' check (char_length(name) <= 40),
  secs        integer     not null check (secs between 30 and 1200),
  points      integer     not null default 0 check (points between 0 and 100000),
  level       text        not null check (level in ('gold', 'silber', 'bronze')),
  tasks       integer     not null default 45 check (tasks between 1 and 500),
  created_at  timestamptz not null default now()
);
create index if not exists math_certificates_user_idx on public.math_certificates (user_id, created_at);
alter table public.math_certificates enable row level security;
revoke all on public.math_certificates from anon, authenticated;

-- Diplom ausstellen → Nummer (oder null, wenn nicht erlaubt)
create or replace function public.issue_math_certificate(
  p_app text, p_mode text, p_name text, p_secs integer, p_points integer, p_level text, p_tasks integer)
returns text
language plpgsql security definer set search_path = public volatile
as $$
declare v_id text; v_n integer; v_try integer := 0;
begin
  if auth.uid() is null then return null; end if;
  if p_app not in ('ee', 'ge') or p_mode not in ('mal', 'geteilt', 'plus', 'minus', 'profi') then return null; end if;
  if p_level not in ('gold', 'silber', 'bronze') then return null; end if;
  if p_secs is null or p_secs < 30 or p_secs > 1200 then return null; end if;
  select count(*) into v_n from public.math_certificates where user_id = auth.uid() and created_at > now() - interval '1 day';
  if v_n >= 30 then return null; end if;
  loop
    v_id := upper(p_app) || '-' || to_char(now() at time zone 'Europe/Berlin', 'YYYYMMDD') || '-' ||
            translate(upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)), '01', 'QZ');
    begin
      insert into public.math_certificates (id, user_id, app, mode, name, secs, points, level, tasks)
      values (v_id, auth.uid(), p_app, p_mode, left(coalesce(trim(p_name), ''), 40), p_secs,
              greatest(0, least(coalesce(p_points, 0), 100000)), p_level, greatest(1, least(coalesce(p_tasks, 45), 500)));
      return v_id;
    exception when unique_violation then
      v_try := v_try + 1; if v_try > 5 then return null; end if;
    end;
  end loop;
end $$;

-- Namen auf dem eigenen Diplom ändern
create or replace function public.rename_math_certificate(p_id text, p_name text)
returns boolean
language plpgsql security definer set search_path = public volatile
as $$
begin
  if auth.uid() is null then return false; end if;
  update public.math_certificates set name = left(coalesce(trim(p_name), ''), 40)
   where id = upper(trim(p_id)) and user_id = auth.uid();
  return found;
end $$;

-- Prüfseite (auch ohne Anmeldung): nur die Angaben, die auch auf dem Diplom stehen
create or replace function public.get_math_certificate(p_id text)
returns table (id text, app text, mode text, name text, secs integer, points integer, level text, tasks integer, created_at timestamptz)
language sql security definer set search_path = public stable
as $$
  select c.id, c.app, c.mode, c.name, c.secs, c.points, c.level, c.tasks, c.created_at
    from public.math_certificates c where c.id = upper(trim(p_id))
$$;

revoke all on function public.issue_math_certificate(text, text, text, integer, integer, text, integer) from public, anon;
revoke all on function public.rename_math_certificate(text, text) from public, anon;
grant execute on function public.issue_math_certificate(text, text, text, integer, integer, text, integer) to authenticated;
grant execute on function public.rename_math_certificate(text, text) to authenticated;
grant execute on function public.get_math_certificate(text) to anon, authenticated;
