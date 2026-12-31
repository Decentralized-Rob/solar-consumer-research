# Sunrun Legal Record

Canonical route: `/cases/sunrun-court-records`. Default HTML exposes source links and record summaries. Search accepts a docket number, caption or keyword, with state or territory, topic and evidence-type filters. Add only the unfiltered route to the sitemap. Page two has its own canonical URL; search and filter variants are excluded from crawling. The homepage links to the index before the secondary story grid.

## Sorting and publication dates

The default order is newest cited activity first. Both chronological orders use `eventDate` and put undated records last. Equal dates sort by case name, then record ID. The A–Z option uses the displayed name. Sorting applies to the full set of matches before pagination. Record links use the default order whichever sort the reader selects.

“Recently added” orders entries by the first release that included each ID. Within a release, the newest cited activity comes first. The initial batches in `lib/sunrun-court-additions.json` use UTC merge times from the history of both data files on main, starting at a351e72. Dates display in Eastern time. Add new IDs once under their release timestamp. Keep the original timestamp when updating an existing record.

## Reviewing missing dates

For federal dockets, record the federal filing date separately from the date of the specific entry summarized. Use the date an order, minute entry or notice appeared on the docket. A future hearing date, a scheduled deadline or the retrieval date of a mirror cannot establish later activity. A termination date alone does not establish the outcome. Identify the source and retain the original publication batch.

For Illinois Shines topics, identify the notice or warning and distinguish it from later responses and findings. Use the date of the notice itself when the folder name differs. A topic covering several notices should show the individual dates. Exclude consumer details and private file links.

The December 26 date review covered 27 previously undated federal listings. The original Sklar listing (4:17-cv-03743, N.D. Cal. case 313640) now points to the grouped Sklar/Olsen record under 3:17-cv-03743. The original division number remains searchable and the old bookmark still works. The 26 resulting entries include federal filing dates, with the Sklar date labeled separately. The judgment lists both actions on page 1.

The activity date can identify a docket entry for which only metadata is available. The summary distinguishes earlier orders from later docket entries whose contents are unknown. For example, the Ashfaq hearing took place in 2024 and the docket lists entry 14 in December 2026. The later date does not date the arbitration ruling.

The eleven Illinois Shines topics use the dates of agency letters in the November 2026 public records release. Late disclosures group the February 22, amended May 16 and June 7 notices from 2024, sorted by June 7. The public program violations report on page 71 supports the September 26 warning. The topic count differs from the number of notices. The archive does not include a standalone copy of every notice.

## Coverage

The December 31, 2026 Massachusetts review brings the index to **282 records** with 260 court cases, 21 regulatory topics and one advertising review. Eleven federal cases yielded seven new Vivint Solar entries and three existing Sunrun matches. The patent case against Vivint, Inc. is outside this index. Four additions predate the acquisition. The three later cases name Vivint Solar Developer and are excluded from searches for Sunrun alone.

The two cases involving an explosion describe one incident. The insurer’s state and federal numbers share a record. The federal judge decided jurisdiction. The state disposition comes from docket entry 58 on the linked mirror. The other lawsuit ended with a settlement dismissal order. No settlement amount is inferred. The Murphy record retains both federal divisions without assigning an unverified state docket.

The December 30, 2026 review brings the index to **275 records** across 18 states and territories. These include 253 court entries, 21 regulatory and investigative topics and one advertising review. New entries comprise 94 Connecticut state cases, the related LoPresti case against Certified Media in Massachusetts and three Massachusetts DPU proceedings. Revisions retain the original publication dates for both LoPresti’s California case and the six existing Connecticut entries.

### Connecticut review

The Superior Court party search returned 103 party entries on 98 distinct dockets. The docket inventory in `docs/research/ct-superior-2026-12-30.json` preserves the 2,512 court document numbers. Append a number to `https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=` to open its court link. The 212 archived links are identified separately. A byte comparison found 210 unique PDFs across the 212 links. One Abreu link returns the Withington complaint. Entries 106.00 and 107.00 in Arias return identical copies of the same pretrial memorandum. Availability can change. A docket reference alone cannot support a claim about the contents of a filing. The Steins inventory records federal docket labels and availability from CourtListener separately.

The 32 collection complaints total $902,195.42. Use the integer cent fields in the court data. Twelve judgments after default total $363,380.87 plus $5,765 in costs. Eleven followed failure to appear and one followed failure to plead. Five stipulated judgments add $107,923.21. The combined $477,069.08 excludes later interest. Actual payments remain unknown. The other results are five withdrawals, three dismissals, one nonsuit and six dockets with no listed disposition. Defaults alone do not establish a money judgment.

The 59 foreclosures list Sunrun as a defendant. Three creditors describe liens matching collection judgments. Summing those liens with the awards would double count them. The remaining seven cases concern other issues. Four were already indexed. The search included both party roles and the SUNRUN, SUN RUN and SUN-RUN variants. It cannot establish statewide completeness outside public records under those names.

#### Connecticut collection review

The December 30 snapshot covers one defendant in each of 32 collection dockets. The defendant’s entry under Party & Appearance Information lists 21 as non-appearing, nine as self-represented and two with an attorney. These labels describe the record on that date. They cannot establish who received legal advice or when an attorney first got involved. Use the docket link on each card to check the party listing. In cases with multiple complaints, the review uses the complaint naming the defendant in the indexed case.

The 17 complaints with a money judgment sought $490,489.11. The corresponding judgments total $477,069.08 including awarded costs. Eleven judgments following default for failure to appear account for $315,016.87, or 66% of the total to the nearest percentage point. Use the ground of default in the court record for this calculation. A defendant’s listed appearance status alone does not establish the basis for a judgment. Twenty-five cases had at least one default recorded. Three were withdrawn, three dismissed and one ended in a nonsuit after a default. Two ended in stipulated judgments, twelve in judgments following damages hearings and four had no disposition listed.

The recorded dates below come from foreclosure complaints. Compare each date with the judgment date, using calendar days. The three matching amounts total $122,469.94, counted once in the money judgments. A lien reference does not establish the outstanding balance or cause of foreclosure.

| Defendant | Collection judgment | Reported lien recording | Interval | Matching amount | Court documents |
| --- | --- | --- | ---: | ---: | --- |
| Bentley | June 9, 2025 | June 16, 2025 | 7 days | $60,030.50 | Order 30206106 and Rocket Mortgage complaint 33223740 p. 4 |
| Perez | April 28, 2025 | May 9, 2025 | 11 days | $20,000.00 | Stipulation 29882272 p. 3, order 29902203 and AmeriHome complaint 30118272 p. 4. Exclude unspecified additional costs. |
| Lewis | January 21, 2026 | February 11, 2026 | 21 days | $42,439.44 | Order 31815297 and M&T Bank complaint 33315592 p. 3. The financing statement is separate. |

The Massachusetts review queue keeps nine partial case leads and six request-log entries separate. A records request does not establish a state investigation. The DPU entries record participation in regulatory proceedings and carry no penalty amount.

### Prior release

The December 27 review covers **177 records**. The 158 court entries include 10 historical Vivint Solar cases. The 18 regulatory and investigative topics include two historical Vivint Solar agency records. One nationwide advertising self-regulation review is counted separately. The nationwide label does not increase the count of 18 states and territories.

Court entries include consumer cases, commercial and employment disputes, cases brought by Sunrun and enforcement suits. Companion dockets stay together. One entry has only a provider reference. The court total includes the California settlement even though the cited evidence is a district attorney announcement. The New York assurance number identifies an agency agreement. Search for “historical Vivint Solar” to find all 12 historical records.

The Texas investigative demands belong with agency records. Parra stays under tentative rulings until a final order can be verified. For Teasley, the October 25 notice precedes the October 27 case termination entry. Banks uses the December 23 listing of ECF 102, with no inference about the proposed order’s disposition. The NAD announcement is dated January 29, 2020 and was posted January 30. Unrelated companies’ enforcement actions remain outside this index.

The public projection combines individually reviewed entries with the reconciled corpus. The research archive has a broader intake queue, including uncertain venues and historical comparators. Those rows and archived PDF totals are not public case counts. Private consumer documents, analysis, ZIPs and source storage links are not redistributed here.

## Federal filings and signature review, December 26

This release adds Mayhew, Griffin (New Mexico) and Hunter Green, plus eight historical Vivint Solar proceedings. The 155 court entries include these eight historical comparisons. The original cases in that group did not name Sunrun. The two Green division numbers, the Crumrine transfer to Utah and the Del Llano and Dekker appeals each stay with their originating dispute.

The review matched 50 distinct public PDFs across 19 district dockets, including existing sources such as Dow and Melanson. Link to the public filing and use the PDF page number for excerpts. Keep individual contact details, signatures, IP addresses and private copies out of the repository.

- Use `sources` for primary records and docket links, `filings` for additional public PDFs, `evidenceNotes` for context and `listedFilings` for documents identified by an entry or opinion when a separate copy was unavailable. Search covers the labels and notes. A docket listing cannot establish what an unavailable exhibit says.
- The Diaz opinion, discovery schedule and later settlement order are available. The May 26 dismissal date comes from the label on entry 29. The court did not identify the signer. Tighe’s February entries follow its December administrative termination.
- Baldassano Exhibit A reproduces historical correspondence from the Brown production. Exhibit B contains Reilly deposition excerpts. Exhibit C reproduces the New York securities complaint. Count each underlying proceeding once. The 2017 Mosaic reports cover mixed compliance issues and include duplicate alerts.
- Read the amended Reilly opinion with the correction in Littlejohn. The order reproduced in Brown 21-3 requires a spreadsheet of complaints. It does not contain that spreadsheet. The court in Droney excluded later material from its analysis of the 2016 transaction.
- Keep uncorroborated state leads in the securities complaint appendix out of case counts. The two Hurd bankruptcy docket identifiers and the Texas miscellaneous matter still need party and subject verification.

## Historical evidence update, December 26

The archive adds six state complaint records and one separate FBI investigation file (not a lawsuit). The Sklar and Olsen derivative proceedings remain a single grouped court entry, with the transferred Delaware docket and final judgment. Fink receives its consolidated original complaint; Purnell is upgraded from a docket reference to the federal remand decision. The 2018 allegation in the FBI case file is an unadjudicated tip, not a new prosecution or finding.

## Supplemental docket review, December 26

The review adds 47 court entries and updates seven existing entries. Five Puerto Rico opinions cover six appeal numbers. Alvarado and Rosario García share one ruling on the two appeals. Caraballo and Rodríguez de Jesús each describe a disputed signature and the evidence the court considered. The New York Brouillard opinion concerns employment.

The federal review identified 52 additional numbers across 41 new entries and three existing ones. The index groups the Fink litigation, the six cases in the Pytel remand order, and the two Saunders proceedings. Greenberg includes the Ninth Circuit appeal. Stewart and Arredondo each have a separately identified same-day reference. Their relationship to the civil proceedings remains unconfirmed. Neither reference increases the entry count. The Utah Taylor entry uses only docket metadata because a document under that number names different parties.

New Jersey Manufacturers, Yanez, Barker, Greenberg and Slovin now link directly to federal rulings. Source dates refer to the event described. A docket closure alone does not establish a disposition on the merits.

## December 26 reconciliation

Six corrections from the preceding review are carried forward: Harle, Watson, Lopez, Milbank, Melanson and Citation Insurance. Current federal records update Strickland and Banks filings, Canion's arbitration stay, Luckau's partial dismissal, and Storick's docket-only arbitration ruling. Massachusetts complaint-text mirrors update Griffin and Citation Insurance.

Sixteen new court case entries include state complaint mirrors, federal complaints and orders, and four historical telemarketing complaints. The Hernandez provider identifier is not a court docket number; Teasley's ancillary docket is grouped with the underlying case. California CSLB public records are organized as three separate regulatory topics: legal referrals, letters of admonishment, and 15 unique historical citations (18 license listings). Agency status dates do not establish citation issuance dates. No signed citation or admonishment documents are represented as held.

## December 12 additions

Gol (3:26-cv-07036) links to the December 11 complaint and identifies the screenshot pages. Strickland groups both docket prefixes and pairs the November 2025 discovery responses filed November 19, 2026. Banks links the December 7 discovery order to the parties’ submissions. These entries link to selected public RECAP copies. The private ledger retains the full exhibit inventory. Search includes source labels and quoted excerpts.

## December 9 additions

Ten existing research matters were matched to source material and added to the public index:

| Entry | Docket | Evidence |
| --- | --- | --- |
| Allstate v. Bright Planet Solar and Sunrun | UWY-CV26-6097582-S | August 14, 2026 cross-complaint and answer, linked to Connecticut court PDFs |
| Sierra Lugo v. Sunrun PR Operations and Máximo Solar | CC-2024-0599 | July 10, 2026 official Puerto Rico Supreme Court opinion and judgment |
| Sunrun v. Currier | 2483CV00609 | February 18, 2025 court-stamped joint pretrial memorandum preview |
| Seals v. Sunrun | 8:24-cv-01534 | Federal arbitration order signed December 4 and filed December 5, 2024; official GovInfo PDF |
| Summit Solar Solutions v. Oppong and Sunrun | 2385CV00200 | Reproduced docket, including June 12, 2023 voluntary dismissal as to Sunrun |
| Sunrun v. Spencer | 2483CV00914 | Reproduced docket and December 2024 counterclaim activity |
| Sunrun v. Marcotte | 2481CV02611 | Reproduced docket and December 4, 2024 answer entry |
| Sunrun v. Nkuubi | 2481CV02127 | March 10, 2025 clerk's default judgment form preview |
| Acuna v. Sunrun Installation Services | 26STCV19004 | Reproduced November 6, 2026 tentative ruling; final adoption unverified |
| Griffin v. Sunrun and National Grid | 2673CV00415 | Matched public docket mirror and May 11, 2026 filing entries; later activity unverified |

Each public record includes its source URLs. Griffin was initially a docket reference: the provider URL supplies the indexed docket identifier and the retrieved page matches the parties, Bristol Superior Court and May 11 filing entries. The handwritten identifier in the separate complaint preview was not visually verified; no original complaint PDF is represented as held. Trellis previews and docket reproductions are labeled as mirrors. Court-stamped text controls over autogenerated mirror descriptions. The Nkuubi entry reports the cited historical judgment and does not assert a current balance or final disposition. Acuna remains classified as a tentative ruling. Sierra Lugo identifies Máximo Solar as the party invoking arbitration. Sunrun's Allstate cross-complaint is a party pleading, not a liability finding or a copy of the full Master Turnkey Contract.

## Review and update process

Check for new public filings and agency actions and verify the remaining research intake before publication. Match venue, docket, Sunrun entity and role against the linked source. Group companion dockets; independently check procedural status before asserting a current outcome. Prefer signed orders or agency records to mirrors. Do not publish private consumer details or originals without a file-level release and redaction review. Keep complaint allegations, warning letters, court rulings and settlements distinct.

Make data and copy changes in a review PR. Run lint and the complete test suite, verify the canonical and sitemap, and check the no-login preview separately. Do not add filter URLs to the sitemap.
