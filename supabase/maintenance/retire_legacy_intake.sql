-- Run only on the SCR database, after checking the backup and counts.
-- Preserve all historical records; do not change public content or current intake.
begin;
revoke all privileges on table public.profiles, public.questions, public.question_responses, public.pending_questions from public, anon, authenticated;
-- Column grants survive a table-level REVOKE. Revoke them explicitly.
do $$
declare t text; cols text;
begin
  foreach t in array array['profiles','questions','question_responses','pending_questions'] loop
    select string_agg(quote_ident(column_name), ', ' order by ordinal_position)
      into cols from information_schema.columns
      where table_schema = 'public' and table_name = t;
    execute format('revoke all privileges (%s) on table public.%I from public, anon, authenticated', cols, t);
    -- Restrictive policy prevents access even if a browser grant is accidentally restored.
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists retired_intake_deny on public.%I', t);
    execute format('create policy retired_intake_deny on public.%I as restrictive for all to anon, authenticated using (false) with check (false)', t);
    if has_any_column_privilege('anon', 'public.' || t, 'SELECT, INSERT, UPDATE, REFERENCES')
      or has_any_column_privilege('authenticated', 'public.' || t, 'SELECT, INSERT, UPDATE, REFERENCES')
      or has_table_privilege('anon', 'public.' || t, 'DELETE, TRUNCATE, TRIGGER')
      or has_table_privilege('authenticated', 'public.' || t, 'DELETE, TRUNCATE, TRIGGER') then
      raise exception 'Legacy browser access remains on %', t;
    end if;
  end loop;
end $$;
commit;
