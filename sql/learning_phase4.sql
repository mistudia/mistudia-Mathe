-- ============================================================
-- learning_phase4.sql – Punkte (XP), Level, Themen-Meisterschaft, Wiederholung und Erfolge
-- für miStudia Mathe (und später Physik) im VocabBoss-Konto. Phase 4 des Plans, Stand 14.12.2026.
-- ------------------------------------------------------------
-- Ausführen: einmal im Supabase-Dashboard (SQL Editor). Mehrfach ausführbar.
-- Voraussetzung: math_dogdex.sql (Tabelle math_link_codes, Funktion _math_norm_code) – für gekoppelte Gäste.
-- Ändert nichts an bestehenden Tabellen (math_progress usw. bleiben wie sie sind).
--
-- Grundsätze (Plan, Kapitel 6 und 9):
--   • Nur Nutzerdaten in der Datenbank; Themen, Aufgabentypen und Erfolge sind Dateien im Repo.
--   • Jede Tabelle hat subject ('math', 'physics'), damit beide Fächer dasselbe Konto nutzen.
--   • RLS an, keine direkten Schreibrechte: geschrieben wird nur über die Funktionen unten,
--     die alles auf Plausibilität prüfen (höchstens 2.000 XP pro Tag und Fach, 200 Ereignisse je Aufruf).
--   • Die App schickt die Ergebnisse der Aufgaben-Engine (Ereignis task:result, /learning/task.js);
--     XP rechnet der Server selbst aus – die App kann keine Punkte vorgeben.
--
-- XP je richtig gelöster Aufgabe: 10 × Stufe (Stufe 1–5, darüber wie 5); mit Hinweis die Hälfte;
--   Lösung angesehen oder falsch: 0; richtige Wiederholung einer früher falschen Aufgabe: doppelt.
-- Level (je Fach und gesamt): level = 1 + floor((xp / 100) ^ (2/3))  → Level 2 ab 100, 3 ab 283, 4 ab 520, 5 ab 800 XP …
-- Meisterschaft je Thema: 0 neu · 1 begonnen (1 richtig) · 2 geübt (5 richtig) · 3 sicher (10 richtig auf
--   mind. 2 Stufen, bei Aufgabentypen mit nur einer Stufe auf dieser) · 4 gemeistert (sicher und nach ≥ 7 Tagen
--   wieder richtig). Falsche Wiederholung: eine Stufe zurück (nicht unter 1).
-- Wiederholung: falsche Aufgabe → fällig nach 1 Tag, richtig wiederholt → nach 3, dann 7 Tagen, danach erledigt.
-- ============================================================

-- ---------- Tabellen ----------
create table if not exists public.learning_topic_stats (
  user_id      uuid not null references auth.users(id) on delete cascade,
  subject      text not null check (subject in ('math', 'physics')),
  topic_id     text not null check (topic_id ~ '^[a-z0-9-]{1,60}$'),
  correct      integer not null default 0,
  wrong        integer not null default 0,
  streak       integer not null default 0,
  best_streak  integer not null default 0,
  levels_ok    smallint[] not null default '{}',
  mastery      smallint not null default 0 check (mastery between 0 and 4),
  sicher_seit  date,
  last_ok      date,
  updated_at   timestamptz not null default now(),
  primary key (user_id, subject, topic_id)
);

-- Ereignis-Protokoll: jede gemeldete Aufgabe (auch falsche, xp = 0) – XP-Summe und Level werden daraus berechnet.
-- client_id verhindert doppeltes Zählen, wenn die App ein Ereignis nach einem Netzfehler erneut schickt.
create table if not exists public.learning_xp_events (
  id          bigserial primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  subject     text not null check (subject in ('math', 'physics')),
  client_id   text not null check (length(client_id) between 1 and 80),
  source      text not null default 'task' check (source in ('task', 'review', 'mission', 'achievement')),
  task_type   text check (task_type ~ '^[a-z0-9.-]{1,80}$'),
  topic_id    text check (topic_id ~ '^[a-z0-9-]{1,60}$'),
  level       smallint,
  seed        bigint,
  ok          boolean,
  xp          integer not null default 0 check (xp between 0 and 500),
  day         date not null default current_date,
  created_at  timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists learning_xp_events_user_day on public.learning_xp_events (user_id, subject, day);

create table if not exists public.learning_daily (
  user_id    uuid not null references auth.users(id) on delete cascade,
  subject    text not null check (subject in ('math', 'physics')),
  day        date not null,
  tasks_ok   integer not null default 0,
  tasks      integer not null default 0,
  xp         integer not null default 0,
  missions   jsonb not null default '[]'::jsonb,
  primary key (user_id, subject, day)
);

create table if not exists public.learning_achievements (
  user_id         uuid not null references auth.users(id) on delete cascade,
  achievement_id  text not null check (achievement_id ~ '^[a-z0-9._-]{1,60}$'),
  subject         text not null check (subject in ('math', 'physics', 'all')),
  earned_at       timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists public.learning_mistakes (
  user_id        uuid not null references auth.users(id) on delete cascade,
  subject        text not null check (subject in ('math', 'physics')),
  task_type      text not null check (task_type ~ '^[a-z0-9.-]{1,80}$'),
  level          smallint not null,
  seed           bigint not null,
  topic_id       text,
  last_wrong_at  date not null default current_date,
  due            date not null default current_date + 1,
  step           smallint not null default 0,      -- 0: nach 1 Tag, 1: nach 3, 2: nach 7 Tagen, 3: erledigt
  fixed          boolean not null default false,
  primary key (user_id, subject, task_type, level, seed)
);
create index if not exists learning_mistakes_due on public.learning_mistakes (user_id, subject, fixed, due);

create table if not exists public.learning_settings (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  bundesland  text check (bundesland is null or bundesland ~ '^[a-z]{2}$'),
  schulart    text check (schulart is null or schulart ~ '^[a-z0-9_]{1,10}$'),
  klasse      text check (klasse is null or klasse ~ '^[0-9]{1,2}(-[0-9]{1,2})?$'),
  sprache     text check (sprache is null or sprache ~ '^[a-z]{2}$'),
  updated_at  timestamptz not null default now()
);

-- RLS: nur eigene Zeilen lesen, Schreiben ausschließlich über die Funktionen (security definer).
-- RLS ausdrücklich je Tabelle (der Supabase-Editor erkennt es sonst nicht und warnt „without enabling RLS“).
alter table public.learning_topic_stats enable row level security;
alter table public.learning_xp_events enable row level security;
alter table public.learning_daily enable row level security;
alter table public.learning_achievements enable row level security;
alter table public.learning_mistakes enable row level security;
alter table public.learning_settings enable row level security;
do $$
declare t text;
begin
  foreach t in array array['learning_topic_stats', 'learning_xp_events', 'learning_daily', 'learning_achievements', 'learning_mistakes', 'learning_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_select', t);
    execute format('create policy %I on public.%I for select to authenticated using (user_id = auth.uid())', t || '_own_select', t);
    execute format('revoke insert, update, delete on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- ---------- Hilfsfunktionen ----------
create or replace function public.learning_level(p_xp bigint) returns integer
language sql immutable as $$
  select 1 + floor(power(greatest(coalesce(p_xp, 0), 0) / 100.0, 2.0 / 3.0))::integer;
$$;

-- XP für eine Aufgabe nach den Regeln oben (ohne Tagesgrenze)
create or replace function public._learning_task_xp(p_ok boolean, p_level integer, p_hints integer, p_shown boolean, p_review boolean) returns integer
language sql immutable as $$
  select case when not coalesce(p_ok, false) or coalesce(p_shown, false) then 0
              else (10 * least(greatest(coalesce(p_level, 1), 1), 5)
                    / case when coalesce(p_hints, 0) > 0 then 2 else 1 end)
                   * case when coalesce(p_review, false) then 2 else 1 end end;
$$;

-- Tage in Folge mit mindestens einer richtigen Aufgabe (bis heute oder gestern)
create or replace function public._learning_streak(p_uid uuid, p_subject text) returns integer
language plpgsql stable set search_path = public as $$
declare d date; n integer := 0; erwartet date;
begin
  for d in select day from learning_daily where user_id = p_uid and (p_subject is null or subject = p_subject) and tasks_ok > 0
           group by day order by day desc loop
    if erwartet is null then
      if d < current_date - 1 then return 0; end if;
      erwartet := d;
    end if;
    exit when d <> erwartet;
    n := n + 1; erwartet := d - 1;
  end loop;
  return n;
end;
$$;

-- Ein Erfolg (falls neu) + 50 XP
create or replace function public._learning_award(p_uid uuid, p_subject text, p_id text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  insert into learning_achievements(user_id, achievement_id, subject) values (p_uid, p_id, p_subject) on conflict do nothing;
  if not found then return false; end if;
  insert into learning_xp_events(user_id, subject, client_id, source, xp) values (p_uid, p_subject, 'ach:' || p_id, 'achievement', 50) on conflict do nothing;
  insert into learning_daily(user_id, subject, day, xp) values (p_uid, p_subject, current_date, 50)
    on conflict (user_id, subject, day) do update set xp = learning_daily.xp + 50;
  return true;
end;
$$;

-- ---------- Kern: Ergebnisse verarbeiten ----------
-- p_events: [{ id, type, topic, level, seed, ok, hintsUsed, shown, day, nlv }]  (höchstens 200)
--   id   = eindeutige Kennung des Ereignisses aus der App (z. B. Gerät + Zeit + Startwert)
--   nlv  = Anzahl der Stufen des Aufgabentyps (für „sicher“ bei Typen mit nur einer Stufe)
create or replace function public._learning_record(p_uid uuid, p_subject text, p_events jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  e jsonb; cid text; typ text; top text; lv integer; sd bigint; v_ok boolean; hints integer; shown boolean; tag date; nlv integer;
  rev boolean; v_xp integer; heute_xp integer; neu integer := 0; gesamt integer := 0; st learning_topic_stats%rowtype; m learning_mistakes%rowtype;
  neue_erfolge text[] := '{}';
begin
  if p_subject not in ('math', 'physics') then raise exception 'bad_subject'; end if;
  if p_events is null or jsonb_typeof(p_events) <> 'array' then raise exception 'bad_events'; end if;
  if jsonb_array_length(p_events) > 200 then raise exception 'too_many'; end if;

  for e in select * from jsonb_array_elements(p_events) loop
    cid := left(coalesce(e->>'id', ''), 80); typ := e->>'type'; top := e->>'topic';
    if cid = '' or typ is null or typ !~ '^[a-z0-9.-]{1,80}$' then continue; end if;
    if top is not null and top !~ '^[a-z0-9-]{1,60}$' then top := null; end if;
    lv := least(greatest(coalesce(nullif(e->>'level', '')::numeric, 1)::integer, 1), 10);
    sd := coalesce(nullif(e->>'seed', '')::numeric, 0)::bigint;
    v_ok := coalesce((e->>'ok')::boolean, false); shown := coalesce((e->>'shown')::boolean, false);
    hints := least(greatest(coalesce(nullif(e->>'hintsUsed', '')::numeric, 0)::integer, 0), 10);
    nlv := least(greatest(coalesce(nullif(e->>'nlv', '')::numeric, 2)::integer, 1), 10);
    -- Tag aus der App nur, wenn plausibel (heute oder bis 2 Tage zurück), sonst heute
    begin tag := (e->>'day')::date; exception when others then tag := current_date; end;
    if tag is null or tag > current_date or tag < current_date - 2 then tag := current_date; end if;
    gesamt := gesamt + 1;

    -- Wiederholung? (fällige, noch offene falsche Aufgabe mit gleichem Typ, Stufe, Startwert)
    select * into m from learning_mistakes where user_id = p_uid and subject = p_subject and task_type = typ and level = lv and seed = sd;
    rev := found and not m.fixed and m.due <= tag;

    v_xp := _learning_task_xp(v_ok, lv, hints, shown, rev);
    select coalesce(sum(x.xp), 0) into heute_xp from learning_xp_events x where x.user_id = p_uid and x.subject = p_subject and x.day = tag and x.source <> 'achievement';
    v_xp := greatest(0, least(v_xp, 2000 - heute_xp));

    insert into learning_xp_events(user_id, subject, client_id, source, task_type, topic_id, level, seed, ok, xp, day)
      values (p_uid, p_subject, cid, case when rev then 'review' else 'task' end, typ, top, lv, sd, v_ok, v_xp, tag)
      on conflict (user_id, client_id) do nothing;
    if not found then continue; end if;      -- schon verarbeitet
    neu := neu + 1;

    insert into learning_daily(user_id, subject, day, tasks, tasks_ok, xp) values (p_uid, p_subject, tag, 1, case when v_ok then 1 else 0 end, v_xp)
      on conflict (user_id, subject, day) do update set tasks = learning_daily.tasks + 1, tasks_ok = learning_daily.tasks_ok + case when v_ok then 1 else 0 end, xp = learning_daily.xp + v_xp;

    -- falsche Aufgaben merken bzw. Wiederholung weiterschalten
    if not v_ok then
      insert into learning_mistakes(user_id, subject, task_type, level, seed, topic_id, last_wrong_at, due, step, fixed)
        values (p_uid, p_subject, typ, lv, sd, top, tag, tag + 1, 0, false)
        on conflict (user_id, subject, task_type, level, seed) do update set last_wrong_at = tag, due = tag + 1, step = 0, fixed = false;
    elsif rev then
      update learning_mistakes set step = step + 1, fixed = (step + 1 >= 3),
        due = tag + case step + 1 when 1 then 3 when 2 then 7 else 0 end
        where user_id = p_uid and subject = p_subject and task_type = typ and level = lv and seed = sd;
    end if;

    -- Themen-Meisterschaft
    if top is not null then
      insert into learning_topic_stats(user_id, subject, topic_id) values (p_uid, p_subject, top) on conflict do nothing;
      select * into st from learning_topic_stats where user_id = p_uid and subject = p_subject and topic_id = top for update;
      if v_ok and not shown then
        st.correct := st.correct + 1; st.streak := st.streak + 1; st.best_streak := greatest(st.best_streak, st.streak); st.last_ok := tag;
        if not (lv::smallint = any(st.levels_ok)) then st.levels_ok := array_append(st.levels_ok, lv::smallint); end if;
        if st.mastery = 3 and st.sicher_seit is not null and tag >= st.sicher_seit + 7 then st.mastery := 4;
        elsif st.mastery < 3 and st.correct >= 10 and coalesce(array_length(st.levels_ok, 1), 0) >= least(2, nlv) then st.mastery := 3; st.sicher_seit := tag;
        elsif st.mastery < 2 and st.correct >= 5 then st.mastery := 2;
        elsif st.mastery < 1 then st.mastery := 1; end if;
      else
        st.wrong := st.wrong + 1; st.streak := 0;
        if rev and st.mastery > 1 then st.mastery := st.mastery - 1; if st.mastery < 3 then st.sicher_seit := null; end if; end if;
      end if;
      update learning_topic_stats set correct = st.correct, wrong = st.wrong, streak = st.streak, best_streak = st.best_streak, levels_ok = st.levels_ok,
        mastery = st.mastery, sicher_seit = st.sicher_seit, last_ok = st.last_ok, updated_at = now()
        where user_id = p_uid and subject = p_subject and topic_id = top;
    end if;
  end loop;

  -- Erfolge (Definitionen: apps/math/curriculum/erfolge.json)
  if neu > 0 then
    if (select count(*) from learning_xp_events where user_id = p_uid and subject = p_subject and ok) >= 1 and _learning_award(p_uid, p_subject, p_subject || '.erste_aufgabe') then neue_erfolge := neue_erfolge || (p_subject || '.erste_aufgabe'); end if;
    if (select count(*) from learning_xp_events where user_id = p_uid and subject = p_subject and ok) >= 100 and _learning_award(p_uid, p_subject, p_subject || '.aufgaben_100') then neue_erfolge := neue_erfolge || (p_subject || '.aufgaben_100'); end if;
    if (select count(*) from learning_xp_events where user_id = p_uid and subject = p_subject and ok) >= 1000 and _learning_award(p_uid, p_subject, p_subject || '.aufgaben_1000') then neue_erfolge := neue_erfolge || (p_subject || '.aufgaben_1000'); end if;
    if exists (select 1 from learning_topic_stats where user_id = p_uid and subject = p_subject and mastery >= 3) and _learning_award(p_uid, p_subject, p_subject || '.erstes_thema_sicher') then neue_erfolge := neue_erfolge || (p_subject || '.erstes_thema_sicher'); end if;
    if exists (select 1 from learning_topic_stats where user_id = p_uid and subject = p_subject and mastery = 4) and _learning_award(p_uid, p_subject, p_subject || '.erstes_thema_gemeistert') then neue_erfolge := neue_erfolge || (p_subject || '.erstes_thema_gemeistert'); end if;
    if (select count(*) from learning_xp_events where user_id = p_uid and subject = p_subject and source = 'review' and ok) >= 100 and _learning_award(p_uid, p_subject, p_subject || '.wiederholungen_100') then neue_erfolge := neue_erfolge || (p_subject || '.wiederholungen_100'); end if;
    if _learning_streak(p_uid, p_subject) >= 7 and _learning_award(p_uid, p_subject, p_subject || '.serie_7') then neue_erfolge := neue_erfolge || (p_subject || '.serie_7'); end if;
    if _learning_streak(p_uid, p_subject) >= 30 and _learning_award(p_uid, p_subject, p_subject || '.serie_30') then neue_erfolge := neue_erfolge || (p_subject || '.serie_30'); end if;
  end if;

  return public._learning_overview(p_uid, p_subject) || jsonb_build_object('processed', neu, 'received', gesamt, 'new_achievements', to_jsonb(neue_erfolge));
end;
$$;

-- ---------- Übersicht (für Fortschrittsseite, Klassenseiten, Profil) ----------
create or replace function public._learning_overview(p_uid uuid, p_subject text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'subject', p_subject,
    'xp', coalesce((select sum(xp) from learning_xp_events where user_id = p_uid and subject = p_subject), 0),
    'level', learning_level((select coalesce(sum(xp), 0) from learning_xp_events where user_id = p_uid and subject = p_subject)),
    'xp_all', coalesce((select sum(xp) from learning_xp_events where user_id = p_uid), 0),
    'level_all', learning_level((select coalesce(sum(xp), 0) from learning_xp_events where user_id = p_uid)),
    'today', coalesce((select jsonb_build_object('xp', xp, 'tasks', tasks, 'tasks_ok', tasks_ok) from learning_daily where user_id = p_uid and subject = p_subject and day = current_date), '{"xp":0,"tasks":0,"tasks_ok":0}'::jsonb),
    'streak', _learning_streak(p_uid, p_subject),
    'topics', coalesce((select jsonb_object_agg(topic_id, jsonb_build_object('c', correct, 'w', wrong, 'm', mastery, 'b', best_streak)) from learning_topic_stats where user_id = p_uid and subject = p_subject), '{}'::jsonb),
    'reviews_due', coalesce((select jsonb_agg(jsonb_build_object('type', task_type, 'level', level, 'seed', seed, 'topic', topic_id) order by due) from
                     (select * from learning_mistakes where user_id = p_uid and subject = p_subject and not fixed and due <= current_date order by due limit 50) x), '[]'::jsonb),
    'achievements', coalesce((select jsonb_agg(achievement_id order by earned_at) from learning_achievements where user_id = p_uid and (subject = p_subject or subject = 'all')), '[]'::jsonb),
    'settings', (select to_jsonb(s) - 'user_id' - 'updated_at' from learning_settings s where s.user_id = p_uid)
  );
$$;

-- ---------- Öffentliche Funktionen: angemeldet und über den Kopplungs-Code ----------
create or replace function public.learning_record(p_subject text, p_events jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  return public._learning_record(uid, p_subject, p_events);
end;
$$;
create or replace function public.learning_record_code(p_code text, p_subject text, p_events jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  select user_id into uid from public.math_link_codes where code = public._math_norm_code(p_code);
  if uid is null then raise exception 'bad_code'; end if;
  return public._learning_record(uid, p_subject, p_events);
end;
$$;
create or replace function public.learning_overview(p_subject text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  if p_subject not in ('math', 'physics') then raise exception 'bad_subject'; end if;
  return public._learning_overview(uid, p_subject);
end;
$$;
create or replace function public.learning_overview_code(p_code text, p_subject text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid;
begin
  select user_id into uid from public.math_link_codes where code = public._math_norm_code(p_code);
  if uid is null then raise exception 'bad_code'; end if;
  if p_subject not in ('math', 'physics') then raise exception 'bad_subject'; end if;
  return public._learning_overview(uid, p_subject);
end;
$$;
-- Lehrplan-Filter (Bundesland, Schulart, Klasse, Sprache); fehlende Felder bleiben, wie sie sind
create or replace function public._learning_settings_set(p_uid uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  insert into learning_settings(user_id) values (p_uid) on conflict do nothing;
  update learning_settings set
    bundesland = case when p ? 'bundesland' then nullif(p->>'bundesland', '') else bundesland end,
    schulart   = case when p ? 'schulart' then nullif(p->>'schulart', '') else schulart end,
    klasse     = case when p ? 'klasse' then nullif(p->>'klasse', '') else klasse end,
    sprache    = case when p ? 'sprache' then nullif(p->>'sprache', '') else sprache end,
    updated_at = now()
  where user_id = p_uid;
  return (select to_jsonb(s) - 'user_id' - 'updated_at' from learning_settings s where s.user_id = p_uid);
end;
$$;
create or replace function public.learning_settings_set(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  return public._learning_settings_set(uid, coalesce(p, '{}'::jsonb));
end;
$$;
create or replace function public.learning_settings_set_code(p_code text, p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  select user_id into uid from public.math_link_codes where code = public._math_norm_code(p_code);
  if uid is null then raise exception 'bad_code'; end if;
  return public._learning_settings_set(uid, coalesce(p, '{}'::jsonb));
end;
$$;

-- Rechte: interne Funktionen (mit _) niemandem direkt; öffentliche für anon (Code) bzw. authenticated
do $$
declare f text;
begin
  foreach f in array array['_learning_record(uuid, text, jsonb)', '_learning_overview(uuid, text)', '_learning_award(uuid, text, text)',
                           '_learning_settings_set(uuid, jsonb)', '_learning_streak(uuid, text)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
  end loop;
end $$;
revoke all on function public.learning_record(text, jsonb), public.learning_overview(text), public.learning_settings_set(jsonb) from public, anon;
grant execute on function public.learning_record(text, jsonb), public.learning_overview(text), public.learning_settings_set(jsonb) to authenticated;
grant execute on function public.learning_record_code(text, text, jsonb), public.learning_overview_code(text, text), public.learning_settings_set_code(text, jsonb) to anon, authenticated;
grant execute on function public.learning_level(bigint) to anon, authenticated;
