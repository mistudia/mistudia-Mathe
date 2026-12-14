\set ON_ERROR_STOP 1
set test.uid = '11111111-1111-1111-1111-111111111111';
set role authenticated;
-- 1) erstes Ergebnis: Stufe 3 richtig ohne Hilfe = 30 XP
select (r->>'processed')::int = 1 and (r->>'xp')::int = 30 + 50 and r->'new_achievements' ? 'math.erste_aufgabe' as t1
  from (select learning_record('math', '[{"id":"a1","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":3,"seed":42,"ok":true,"hintsUsed":0,"nlv":6}]') r) x \gset
\if :t1 \echo 'ok 1 XP Stufe 3 + Erfolg' \else \echo 'FEHLER 1' \quit \endif
-- 2) dasselbe Ereignis nochmal → nichts doppelt
select (r->>'processed')::int = 0 and (r->>'xp')::int = 80 as t2 from (select learning_record('math', '[{"id":"a1","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":3,"seed":42,"ok":true}]') r) x \gset
\if :t2 \echo 'ok 2 doppelt gesendet zählt nicht' \else \echo 'FEHLER 2' \quit \endif
-- 3) mit Hinweis halbe XP, Lösung gezeigt 0, falsch 0 und kommt in die Wiederholung
select (r->>'xp')::int = 80 + 15 and jsonb_array_length(r->'reviews_due') = 0 as t3 from (select learning_record('math', '[
 {"id":"a2","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":3,"seed":43,"ok":true,"hintsUsed":1},
 {"id":"a3","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":2,"seed":44,"ok":false,"shown":true},
 {"id":"a4","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":2,"seed":45,"ok":false}]') r) x \gset
\if :t3 \echo 'ok 3 Hinweis halbe XP, falsch 0 XP' \else \echo 'FEHLER 3' \quit \endif
reset role;
select count(*) = 2 and min(due) = current_date + 1 as t4 from learning_mistakes \gset
\if :t4 \echo 'ok 4 zwei falsche Aufgaben, fällig morgen' \else \echo 'FEHLER 4' \quit \endif
-- 5) Wiederholung: Fälligkeit auf heute setzen, richtig → doppelte XP, Schritt 1, fällig in 3 Tagen
update learning_mistakes set due = current_date where seed = 45;
set role authenticated;
select (r->>'xp')::int = 95 + 40 as t5 from (select learning_record('math', '[{"id":"a5","type":"math.gleichung.linear","topic":"lineare-gleichungen","level":2,"seed":45,"ok":true}]') r) x \gset
\if :t5 \echo 'ok 5 Wiederholung doppelte XP' \else \echo 'FEHLER 5' \quit \endif
reset role;
select step = 1 and due = current_date + 3 and not fixed as t6 from learning_mistakes where seed = 45 \gset
\if :t6 \echo 'ok 6 Wiederholung weitergeschaltet (3 Tage)' \else \echo 'FEHLER 6' \quit \endif
-- 7) Meisterschaft: 10 richtige auf zwei Stufen → sicher (3); nach 7 Tagen richtig → gemeistert (4)
set role authenticated;
select learning_record('math', (select jsonb_agg(jsonb_build_object('id', 'm' || i, 'type', 'math.daten', 'topic', 'daten', 'level', 1 + i % 2, 'seed', 1000 + i, 'ok', true, 'nlv', 2)) from generate_series(1, 10) i)) is not null as x \gset
reset role;
select mastery = 3 and sicher_seit = current_date as t7 from learning_topic_stats where topic_id = 'daten' \gset
\if :t7 \echo 'ok 7 Thema sicher' \else \echo 'FEHLER 7' \quit \endif
update learning_topic_stats set sicher_seit = current_date - 7 where topic_id = 'daten';
set role authenticated;
select (r->'topics'->'daten'->>'m')::int = 4 and r->'achievements' ? 'math.erstes_thema_gemeistert' as t8 from (select learning_record('math', '[{"id":"m99","type":"math.daten","topic":"daten","level":1,"seed":7,"ok":true}]') r) x \gset
\if :t8 \echo 'ok 8 Thema gemeistert + Erfolg' \else \echo 'FEHLER 8' \quit \endif
-- 9) Typ mit nur einer Stufe (nlv 1) wird auch sicher
select learning_record('math', (select jsonb_agg(jsonb_build_object('id', 'e' || i, 'type', 'math.stellenwert', 'topic', 'zahlen-stellenwert', 'level', 1, 'seed', i, 'ok', true, 'nlv', 1)) from generate_series(1, 10) i))->'topics'->'zahlen-stellenwert'->>'m' = '3' as t9 \gset
\if :t9 \echo 'ok 9 eine Stufe genügt bei nlv 1' \else \echo 'FEHLER 9' \quit \endif
-- 10) Tagesgrenze 2000 XP
select (select sum(xp) from learning_xp_events where day = current_date) <= 2000 as x0 \gset
select learning_record('math', (select jsonb_agg(jsonb_build_object('id', 'cap' || i, 'type', 'math.gleichung.linear', 'level', 5, 'seed', 5000 + i, 'ok', true)) from generate_series(1, 200) i)) is not null as x \gset
reset role;
select sum(xp) = 2000 as t10 from learning_xp_events where user_id = '11111111-1111-1111-1111-111111111111' and day = current_date and source <> 'achievement' \gset
\if :t10 \echo 'ok 10 Tagesgrenze 2000 XP' \else \echo 'FEHLER 10' \quit \endif
-- 11) unbekanntes Fach / zu viele Ereignisse / nicht angemeldet → Fehler
set role authenticated;
do $$ begin perform learning_record('chemie', '[]'); raise exception 'kein Fehler'; exception when others then if sqlerrm <> 'bad_subject' then raise; end if; end $$;
do $$ begin perform learning_record('math', (select jsonb_agg(i) from generate_series(1, 201) i)); raise exception 'kein Fehler'; exception when others then if sqlerrm <> 'too_many' then raise; end if; end $$;
reset role; set test.uid = ''; set role anon;
do $$ begin perform learning_record_code('FALSCH', 'math', '[]'); raise exception 'kein Fehler'; exception when others then if sqlerrm <> 'bad_code' then raise; end if; end $$;
\echo 'ok 11 Fehlerfälle'
-- 12) Gast über Kopplungs-Code; anon darf learning_record (ohne Code) nicht aufrufen
select (learning_record_code('abcd-2345', 'math', '[{"id":"g1","type":"math.raum-muster","topic":"raum-orientierung","level":1,"seed":1,"ok":true}]')->>'xp')::int = 10 + 50 as t12 \gset
\if :t12 \echo 'ok 12 Kopplungs-Code' \else \echo 'FEHLER 12' \quit \endif
do $$ begin perform learning_record('math', '[]'); raise exception 'kein Fehler'; exception when insufficient_privilege then null; end $$;
\echo 'ok 13 anon ohne Code abgewiesen'
-- 14) RLS: Nutzer 1 sieht nur eigene Zeilen, direktes Schreiben verboten
reset role; set test.uid = '11111111-1111-1111-1111-111111111111'; set role authenticated;
select count(*) = 0 as t14 from learning_xp_events where user_id <> auth.uid() \gset
\if :t14 \echo 'ok 14 RLS: fremde Zeilen unsichtbar' \else \echo 'FEHLER 14' \quit \endif
do $$ begin insert into learning_xp_events(user_id, subject, client_id, xp) values (auth.uid(), 'math', 'hack', 500); raise exception 'kein Fehler'; exception when insufficient_privilege then null; end $$;
\echo 'ok 15 direktes Schreiben verboten'
-- 16) Einstellungen und Level
select (learning_settings_set('{"bundesland":"by","schulart":"gym","klasse":"7"}')->>'klasse') = '7' and learning_level(0) = 1 and learning_level(100) = 2 and learning_level(283) = 3 as t16 \gset
\if :t16 \echo 'ok 16 Einstellungen und Level' \else \echo 'FEHLER 16' \quit \endif
\echo 'ALLE SQL-TESTS BESTANDEN'
