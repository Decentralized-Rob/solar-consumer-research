# Leased solar home-sale guide: final link check

Checked November 29, 2026. Scope: the new guide and its three incoming links.

## External sources

All 11 unique source URLs returned HTTP 200. HTML responses contained the expected source/topic text; all three PDF responses began with a valid PDF header. No source redirects were observed. These were GET checks, not HEAD-only checks.

| Source | Status | Content check |
| --- | ---: | --- |
| [solar_tips.pdf](https://ag.ny.gov/sites/default/files/publications/solar_tips.pdf) | 200 | PDF header verified |
| [Buying or Selling a Home with Solar - Massachusetts Clean Energy Center](https://goclean.masscec.com/article/homeowners/buying-or-selling-home-with-solar/) | 200 | Expected source text |
| [Guide-Before-You-Sign-a-Solar-Lease-eng.pdf](https://home.treasury.gov/system/files/136/Guide-Before-You-Sign-a-Solar-Lease-eng.pdf) | 200 | PDF header verified |
| [Attorney General Tong Announces New Developments to Hold Solar Industry Accountable](https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-new-developments-to-hold-solar-industry-accountable) | 200 | Expected source text |
| [Special Property Eligibility Considerations | Fannie Mae](https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations) | 200 | Expected source text |
| [California Solar Consumer Protection Guide](https://www.cpuc.ca.gov/solarguide) | 200 | Expected source text |
| [Permitting and Inspection for Rooftop Solar | Department of Energy](https://www.energy.gov/cmei/systems/permitting-and-inspection-rooftop-solar) | 200 | Expected source text |
| [Solar Hub | National Grid](https://www.nationalgridus.com/solar-hub/Moving) | 200 | Expected source text |
| [What Happens if I Move? Solar and Battery Service Transfer | Sunrun](https://www.sunrun.com/moving-made-easy) | 200 | Expected source text |
| [Serivce-Transfer-For-Sellers.pdf](https://www.sunrun.com/sites/default/files/Serivce-Transfer-For-Sellers.pdf) | 200 | PDF header verified |
| [Transferring Ownership of Your Solar System | Tesla Support](https://www.tesla.com/support/energy/solar-panels/after-installation/transferring-ownership) | 200 | Expected source text |

## Internal destinations

Every internal anchor in the guide’s rendered main content was collected and followed through the built Worker. Each destination returned HTTP 200. There are no internal fragment targets in those five distinct links.

| Destination | Status |
| --- | ---: |
| `/` | 200 |
| `/guides` | 200 |
| `/research/sunrun-25-year-solar-contracts` | 200 |
| `/companies/sunrun` | 200 |
| `/disclaimer` | 200 |

## Incoming links and sitemap

| Source page | Status | Link to new guide |
| --- | ---: | --- |
| `/guides` | 200 | Present |
| `/companies/sunrun` | 200 | Present |
| `/research/sunrun-25-year-solar-contracts` | 200 | Present |

The new guide returns HTTP 200 from the built Worker. `/sitemap.xml` returns HTTP 200 and lists `https://solarcomplaint.com/guides/selling-house-leased-solar-panels` exactly once. Both existing in-body SolarComplaint destinations also returned HTTP 200 on the live site. The new route is verified in the PR build; it is not live until merged and deployed.

## Page checks

- Title, H1, canonical, Open Graph and Twitter metadata use the new guide’s title and URL.
- Article and BreadcrumbList JSON-LD parse successfully; all 11 Article citations are visible body links.
- Existing Facebook, X and copy-link controls use the canonical URL. Share endpoints were checked for correct URL construction, not invoked to post.
- Three tables have column headers, captions and keyboard-focusable horizontal overflow containers.
- The TL;DR is present. Internal draft notes and keyword research are excluded from public HTML.
- No FAQPage markup, generic buyout price range or universal transfer deadline was added.

## Validation

- `npm run lint`: passed.
- `npm test`: build and 97 tests passed.
- After the final JSX escaping correction, `npm run build` and all 3 seller-guide integration tests passed again.
- `tsc --noEmit --incremental false`: blocked by existing repository errors in question API/database types, research metadata and Worker configuration. Running the same command against the unchanged base commit produces identical diagnostics; this feature adds no TypeScript errors.
- `git diff --check`: passed.

The current metadata generator also reproduces an existing unrelated difference in the Sunrun complaint story registry. This PR excludes that generated-only drift; the reviewed article source for that story is unchanged. No dependencies, workflows or deployment settings are changed.
