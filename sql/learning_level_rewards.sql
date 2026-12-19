-- learning_level_rewards.sql – 19.12.2026 (Wunsch Markus: „Belohnungen für Mathe-Level in VocabBoss, damit die XP einen Zweck haben“)
-- Jedes neue Level in der Mathe- oder Physik-App (XP aus learning_xp_events, Formel learning_level) bringt in VocabBoss
-- eine Dogdex-Karte. VocabBoss holt die noch nicht abgeholten Level mit learning_claim_levels() ab (mathBonus.js) –
-- jedes Level genau einmal je Fach, auch rückwirkend (wer schon Level 4 hat, bekommt beim ersten Abholen 3 Karten).
-- XP zählen nur, wenn die App angemeldet oder mit dem Code aus VocabBoss gekoppelt ist – die Karte ist also auch ein Grund zu koppeln.
-- Voraussetzung: learning_phase4.sql (Mathe-Repo, sql/). Ausführen: Supabase-Dashboard → SQL Editor → einfügen → Run. Mehrfach ausführbar.

create table if not exists public.learning_level_claims (
  user_id    uuid     not null references auth.users(id) on delete cascade,
  subject    text     not null check (subject in ('math', 'physics')),
  level      smallint not null check (level between 2 and 1000),
  claimed_at timestamptz not null default now(),
  primary key (user_id, subject, level)
);
alter table public.learning_level_claims enable row level security;
revoke all on public.learning_level_claims from anon, authenticated;

-- Neue Level abholen: liefert je Fach die Level, die erreicht, aber noch nicht abgeholt sind (höchstens 30 auf einmal)
create or replace function public.learning_claim_levels()
returns table (subject text, level integer)
language plpgsql security definer set search_path = public volatile
as $$
declare uid uuid := auth.uid(); f text; lv integer; n integer := 0;
begin
  if uid is null then return; end if;
  foreach f in array array['math', 'physics'] loop
    lv := learning_level((select coalesce(sum(x.xp), 0) from learning_xp_events x where x.user_id = uid and x.subject = f));
    for i in 2..lv loop
      exit when n >= 30;
      insert into learning_level_claims(user_id, subject, level) values (uid, f, i) on conflict do nothing;
      if found then n := n + 1; subject := f; level := i; return next; end if;
    end loop;
  end loop;
end $$;

revoke all on function public.learning_claim_levels() from public, anon;
grant execute on function public.learning_claim_levels() to authenticated;
