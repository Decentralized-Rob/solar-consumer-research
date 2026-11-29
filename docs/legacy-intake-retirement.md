# Retire legacy authenticated intake

The public intake is now account-free. The profile, questions and pending-question routes are removed; existing contact and source-submission routes are unchanged.

## Database rollout (separate from application deployment)

The checked-in SQL is a non-destructive maintenance script, not an applied migration. Do not delete the four legacy tables or Auth users.

1. Confirm the intended project is solar-consumer-research, confirm a current backup and count rows in profiles, questions, question_responses and pending_questions using a privileged connection. Do not export personal data into GitHub.
2. Generate a new migration locally with `supabase migration new retire_legacy_intake` and copy `supabase/maintenance/retire_legacy_intake.sql` into the generated file. Review existing grants and dependencies, test in a non-production database and commit the migration.
3. Apply through the normal reviewed database deployment. The script revokes both table and column grants, adds restrictive RLS policies and aborts if browser privileges remain.
4. Verify counts are unchanged, anonymous and authenticated roles cannot read or write these tables, published content reads work, and current server-only intake writes still work. Confirm legacy routes return 404 or 410. Run Supabase security advisors.
5. Separately review Auth signup settings and retention obligations. Any later archival/deletion requires a deliberate retention decision.

Rollback: restore only the specific previously recorded grants/policies if there is an approved need for authenticated intake; do not reopen anonymous writes merely to restore UI behavior.
