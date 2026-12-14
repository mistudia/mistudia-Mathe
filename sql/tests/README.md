# SQL-Tests (lokales PostgreSQL 16)

    initdb -D /tmp/pgl/data -A trust && pg_ctl -D /tmp/pgl/data -o "-p 5499 -k /tmp/pgl" start
    createdb -h /tmp/pgl -p 5499 lt
    psql -h /tmp/pgl -p 5499 -d lt -f sql/tests/supabase-nachbau.sql
    psql -h /tmp/pgl -p 5499 -d lt -f sql/learning_phase4.sql   # zweimal: muss mehrfach ausführbar sein
    psql -h /tmp/pgl -p 5499 -d lt -f sql/tests/test_learning.sql   # Ende: „ALLE SQL-TESTS BESTANDEN“

`supabase-nachbau.sql` bildet auth.uid(), auth.users, die Rollen anon/authenticated und math_link_codes nach.
