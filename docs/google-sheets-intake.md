# Private Google Sheets intake

The contact and source-submission routes support a private Google spreadsheet through a signed Google Apps Script receiver. The website keeps Turnstile verification, input validation and contact email notifications. Google Sheets is the storage provider only when `INTAKE_STORAGE=google_sheets`; the default remains Supabase until the new receiver is ready. A Google failure returns 503 with a direct contact email, never a false success or silent fallback to a second provider.

The public Technology page and homepage currently direct readers to email. Selecting a storage provider configures the submission endpoints and leaves that public UI in place. Use an isolated environment for staging and verify the endpoints before restoring any public form.

## Deployment

1. Create a restricted spreadsheet with two tabs. Keep row 1 and these columns in order:
   - `Contact requests`: Request ID, Submitted UTC, Email, State, City or town, Question, Status.
   - `Source submissions`: Submission ID, Submitted UTC, Email, Source URL, Title, Note, Status.
2. Create an Apps Script project from `integrations/google-sheets/Code.gs` and its manifest. Set script properties `INTAKE_SPREADSHEET_ID` and `INTAKE_SECRET`. Generate a random secret of at least 32 characters; never commit it or put it in a public client environment variable.
3. Authorize Sheets access for the script owner and deploy a web app executing as that owner, accessible to Anyone. The spreadsheet itself must remain restricted. The receiver exposes no read method; POST requests require a valid HMAC signature and a timestamp within five minutes. Its shared secret stays in script properties and server-side Cloudflare configuration.
4. Set Cloudflare server secrets `GOOGLE_SHEETS_INTAKE_URL` (the production `/exec` URL) and `GOOGLE_SHEETS_INTAKE_SECRET` (matching the script). Set `INTAKE_STORAGE=google_sheets` only when testing/cutover is ready. Do not deploy this setting to a preview with untrusted code.
5. From an isolated staging environment, send a clearly labeled test through each submission endpoint. Confirm a new row in the correct tab and receipt of the contact notification. Verify that invalid verification tokens and receiver failures return errors. Use actual row readback to confirm storage.
6. At cutover, verify that the privacy page identifies Google Sheets and Apps Script as the storage processors. FormSubmit remains the contact notification processor.

Writes are serialized by an Apps Script lock. Identical signed request IDs are deduplicated, and formula-like inputs are written as literal text. A user resubmitting after an ambiguous network failure can still create another row with a new ID; avoid automatic retries. Apps Script and Sheets have free-service quotas, so monitor failures and retain the direct email fallback. Review rows through the Google Drive/Sheets ChatGPT integration, never through a public website read API.

## Historical data and rollback

Do not delete the paused Supabase project. Existing records stay there until it can be restored and exported privately. The new Sheet starts empty; this deployment does not claim to migrate unavailable records. Rollback requires a working Supabase database and server credential before setting `INTAKE_STORAGE=supabase`. Public resources/guides/updates APIs and the legacy database search are separate dependencies; this change moves only current private submissions.
