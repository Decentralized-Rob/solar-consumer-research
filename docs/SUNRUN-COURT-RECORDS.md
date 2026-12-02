# Sunrun Legal Record

Canonical reader page: `/cases/sunrun-court-records`. The editor-maintained source is `lib/sunrun-court-records.ts`. This is a selected publication, not the full research ledger or a count of unique lawsuits nationwide.

## Friday update routine

1. Look for newly filed matters and substantive changes from the past week. Begin with a court or docket, then check the underlying order, filing or agency record if publicly accessible. Use a labeled docket mirror only with an accurate scope or when it reproduces a filed document.
2. Add or update the existing matter. Preserve IDs for citations. Capture the court, caption, docket, linked companion dockets, issue, dated source, and a concise statement of what that source supports. Verify the Sunrun entity and role. Do not equate a motion with an order, a remand with a merits decision, or a reported settlement with court approval.
3. Keep source archives, household details and private evidence out of the repository. Do not mirror attachments, signature certificates, or residential addresses. Note unavailable sources privately and defer claims that need them.
4. Update the date only when rows or material source content change. Run `npm run lint`, `npm test`, and `npm run validate:artifact`. Use a review PR, not automatic deployment or scraping. Where possible, verify navigation, canonical URLs, and searches for both the original and companion docket.

## Search and discovery

The canonical page renders reviewed records as HTML. Search parameters are available to readers through a form; they are not promoted as tracked links or sitemap destinations. Source types stay visible on every result. CourtListener is a model for docket-level search; the CFPB enforcement index is a model for distinguishing press releases, complaints, and orders.
