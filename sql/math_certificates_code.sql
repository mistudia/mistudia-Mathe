-- math_certificates_code.sql – 19.12.2026 (Wunsch Markus: QR-Code und Prüfung auch fürs Einmaleins-Diplom, wenn die
--   Mathe-App nur mit dem Code aus VocabBoss gekoppelt ist – bisher nur mit E-Mail-Anmeldung IN der Mathe-App).
-- Das Diplom gehört dem VocabBoss-Konto, zu dem der Code gehört. Prüfseite und Nummern wie in math_certificates.sql.
-- Voraussetzung: math_certificates.sql (Mathe-Repo, sql/) und math_bestenliste_code.sql (VocabBoss-Repo: _math_code_uid).
-- Ausführen: Supabase-Dashboard → SQL Editor → einfügen → Run. Mehrfach ausführbar.

create or replace function public.issue_math_certificate_code(
  p_code text, p_app text, p_mode text, p_name text, p_secs integer, p_points integer, p_level text, p_tasks integer)
returns text
language plpgsql security definer set search_path = public volatile
as $$
declare v_uid uuid := public._math_code_uid(p_code); v_id text; v_n integer; v_try integer := 0;
begin
  if v_uid is null then return null; end if;
  if p_app not in ('ee', 'ge') or p_mode not in ('mal', 'geteilt', 'plus', 'minus', 'profi') then return null; end if;
  if p_level not in ('gold', 'silber', 'bronze') then return null; end if;
  if p_secs is null or p_secs < 30 or p_secs > 1200 then return null; end if;
  select count(*) into v_n from public.math_certificates where user_id = v_uid and created_at > now() - interval '1 day';
  if v_n >= 30 then return null; end if;
  loop
    v_id := upper(p_app) || '-' || to_char(now() at time zone 'Europe/Berlin', 'YYYYMMDD') || '-' ||
            translate(upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)), '01', 'QZ');
    begin
      insert into public.math_certificates (id, user_id, app, mode, name, secs, points, level, tasks)
      values (v_id, v_uid, p_app, p_mode, left(coalesce(trim(p_name), ''), 40), p_secs,
              greatest(0, least(coalesce(p_points, 0), 100000)), p_level, greatest(1, least(coalesce(p_tasks, 45), 500)));
      return v_id;
    exception when unique_violation then
      v_try := v_try + 1; if v_try > 5 then return null; end if;
    end;
  end loop;
end $$;

-- Namen auf dem eigenen Diplom ändern (nur mit dem Code des Kontos, dem das Diplom gehört)
create or replace function public.rename_math_certificate_code(p_code text, p_id text, p_name text)
returns boolean
language plpgsql security definer set search_path = public volatile
as $$
declare v_uid uuid := public._math_code_uid(p_code);
begin
  if v_uid is null then return false; end if;
  update public.math_certificates set name = left(coalesce(trim(p_name), ''), 40)
   where id = upper(trim(p_id)) and user_id = v_uid;
  return found;
end $$;

revoke all on function public.issue_math_certificate_code(text, text, text, text, integer, integer, text, integer) from public;
revoke all on function public.rename_math_certificate_code(text, text, text) from public;
grant execute on function public.issue_math_certificate_code(text, text, text, text, integer, integer, text, integer) to anon, authenticated;
grant execute on function public.rename_math_certificate_code(text, text, text) to anon, authenticated;
