-- ============================================================
-- sql/pruefen_lernstand.sql – NUR LESEN: Kommen Punkte, Level und Wiederholungen aus math.mistudia.com an?
-- (15.12.2026) Im Supabase-Dashboard → SQL Editor einfügen und ausführen. Ändert nichts.
-- Vorher auf math.mistudia.com ein paar Aufgaben lösen (angemeldet oder mit Kopplungs-Code), eine absichtlich falsch,
-- und ein paar Sekunden warten (die App sendet gebündelt; spätestens beim Verlassen der Seite).
-- Jeder Block ist eine eigene Abfrage – der Editor zeigt das Ergebnis der letzten; einzeln markieren und ausführen geht auch.
-- ============================================================

-- 1) Letzte 20 Ergebnisse aller Konten (neueste zuerst) – hier sollten deine Übungen von eben stehen
select e.created_at at time zone 'Europe/Berlin' as zeit, u.email, e.subject, e.source, e.task_type, e.topic_id,
       e.level, e.seed, e.ok, e.xp
from public.learning_xp_events e
join auth.users u on u.id = e.user_id
order by e.created_at desc
limit 20;

-- 2) Punkte und Level je Konto (gleiche Formel wie der Server: Level = 1 + floor((XP/100)^(2/3)))
select u.email, e.subject, sum(e.xp) as xp, public.learning_level(sum(e.xp)::bigint) as level,
       count(*) as aufgaben, count(*) filter (where e.ok) as richtig, max(e.day) as zuletzt
from public.learning_xp_events e
join auth.users u on u.id = e.user_id
group by u.email, e.subject
order by zuletzt desc;

-- 3) Heute (Tageszähler, Grenze 2.000 XP je Tag und Fach)
select u.email, d.subject, d.day, d.tasks, d.tasks_ok, d.xp
from public.learning_daily d
join auth.users u on u.id = d.user_id
where d.day >= current_date - 1
order by d.day desc, d.xp desc;

-- 4) Beherrschung je Thema (0 neu · 1 begonnen · 2 geübt · 3 sicher · 4 gemeistert)
select u.email, t.subject, t.topic_id, t.correct, t.wrong, t.levels_ok, t.mastery, t.last_ok
from public.learning_topic_stats t
join auth.users u on u.id = t.user_id
order by t.updated_at desc
limit 30;

-- 5) Gemerkte falsche Aufgaben (fällig nach 1, 3, 7 Tagen)
select u.email, m.task_type, m.level, m.seed, m.topic_id, m.last_wrong_at, m.due, m.step, m.fixed
from public.learning_mistakes m
join auth.users u on u.id = m.user_id
order by m.last_wrong_at desc
limit 20;

-- 6) Erfolge
select u.email, a.achievement_id, a.earned_at at time zone 'Europe/Berlin' as wann
from public.learning_achievements a
join auth.users u on u.id = a.user_id
order by a.earned_at desc
limit 20;
