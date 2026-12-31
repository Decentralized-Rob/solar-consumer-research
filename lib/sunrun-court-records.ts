import reviewData from "./sunrun-court-review.json" with { type: "json" };
import additions from "./sunrun-court-additions.json" with { type: "json" };
import northeast from "./sunrun-court-northeast.json" with { type: "json" };
import corpus from "./sunrun-court-corpus.json" with { type: "json" };

export const courtRecordsPath = "/cases/sunrun-court-records";
export const courtRecordsTitle = "Search Sunrun Court Records by Case, State or Issue";
export const courtRecordsDescription = "Search Sunrun lawsuits, court filings and regulatory records. Find complaints, motions, court orders and enforcement actions by company, docket, state or issue.";
export const courtRecordsUpdated = "2026-12-31";

const signatureFootnote = "https://www.govinfo.gov/content/pkg/USCOURTS-njd-1_24-cv-11462/pdf/USCOURTS-njd-1_24-cv-11462-0.pdf#page=4";
const newJerseySignatureReporting = "/research/sunrun-new-jersey-complaints-lawsuits";

type SourceExcerpt = { text: string; label: string; url: string };
type Case = {
  statePayment?: {
    obligatedParty: string;
    amountCents: number;
    recipient: string;
    judgmentDate: string;
  };
  collection?: {
    reviewedOn: string;
    appearance: "Non-appearing" | "Self-represented" | "Attorney listed";
    reportedLien?: {
      foreclosureId: string;
      document: number;
      page: number;
      recorded: string;
      amountCents: number;
    };
    claimCents: number;
    outcome: "Damages hearing" | "Stipulated" | "Withdrawn" | "Dismissed" | "Nonsuit" | "None listed";
    defaultOrders: { date: string; ground: string; document: number }[];
    awardCents?: number;
    costsCents?: number;
    judgmentCents?: number;
  };
  historicalVivint?: boolean;
  vivintOnly?: boolean;
  partyNote?: string;
  filings?: [string, string][];
  evidenceNotes?: string[];
  listedFilings?: string[];
  id: string;
  name: string;
  state: string;
  court: string;
  dockets: string[];
  topic: string;
  evidence: "Court order" | "Official agency record" | "Court filing" | "Docket only" | "Docket reference" | "Regulatory archive summary" | "Tentative ruling" | "Advertising self-regulation";
  eventDate: string | null;
  filedDate?: string;
  filingLabel?: string;
  eventLabel?: string;
  priorNoticeDates?: string[];
  legacyId?: string;
  summary: string;
  sources: [string,string][];
  related: string | null;
  attachments?: string[];
  sourceExcerpt?: SourceExcerpt;
  caseReference?: string
};
const reviewed: Case[] = [
  {
    id: "texas-ag-sunrun-investigation",
    name: "Texas Attorney General investigation of Sunrun",
    state: "Texas",
    court: "Office of the Texas Attorney General",
    dockets: [],
    topic: "Consumer protection",
    evidence: "Official agency record",
    eventDate: "2026-04-03",
    eventLabel: "Investigation announced",
    summary: "The Texas attorney general issued civil investigative demands (CIDs) to Sunrun and three other solar companies. The state requested records showing how the companies measure electric bill savings, along with marketing materials, contracts, warranties and service plans. The announcement reports a combined complaint count for the companies and makes no finding against Sunrun.",
    sources: [["Texas attorney general’s announcement of the investigative demands", "https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-launches-major-initiative-combat-widespread-fraud-companies-selling"]],
    related: "/research/sunrun-stock-decline-consumer-protection-2026",
  },
  {
    id: "case-california-25vecv02844",
    name: "Case against Tesla Inc. and Sunrun · 25VECV02844",
    state: "California",
    court: "Superior Court of California, County of Los Angeles",
    dockets: ["25VECV02844"],
    topic: "Roofing and arbitration",
    evidence: "Tentative ruling",
    eventDate: "2026-09-16",
    eventLabel: "Tentative ruling",
    summary: "The plaintiff alleges separate roof leaks after Sunrun prepared his roof and Tesla later installed solar panels. The tentative ruling would send the claims against Tesla to arbitration and allow the claims against Sunrun to proceed in court. A final minute order has not been verified.",
    sources: [["Los Angeles Superior Court tentative ruling (DecisionDepot reproduction)", "https://www.decisiondepot.legal/cases/308340"]],
    related: "/research/sunrun-california-roof-arbitration",
  },
  {
    id: "new-mexico-v-vivint-solar",
    historicalVivint: true,
    name: "State of New Mexico v. Vivint Solar Developer, LLC and others",
    state: "New Mexico",
    court: "Second Judicial District Court, Bernalillo County",
    dockets: ["D-202-CV-2018-01936"],
    topic: "Consumer enforcement",
    evidence: "Court order",
    eventDate: "2020-10-01",
    eventLabel: "Consent order filed",
    summary: "The consent order required Vivint Solar to email agreements to customers for electronic signature on their own devices and provide the cancellation notice and form in a separate file. It also required a chart showing how a 2.9% annual increase affects the price per kilowatt-hour over the life of a power purchase agreement. Vivint Solar agreed to the order without admitting a violation.",
    sources: [["Filed consent order, sections 5.1 and 6.4–6.5 (PDF, Treinen Law Office copy)", "https://treinenlawoffice.com/wp-content/uploads/2020/11/ConsentOrder.pdf"]],
    related: "/research/sunrun-stock-decline-consumer-protection-2026",
  },
  {
    id: "new-jersey-vivint-solar-consent-order",
    historicalVivint: true,
    name: "New Jersey consent order with Vivint Solar Developer, LLC",
    state: "New Jersey",
    court: "New Jersey Division of Consumer Affairs",
    dockets: [],
    topic: "Consumer enforcement",
    evidence: "Official agency record",
    eventDate: "2019-08-19",
    eventLabel: "Administrative consent order filed",
    summary: "The Division investigated complaints about door-to-door sales and promised savings. The order required clear contract terms, electronic signing and immediate delivery of the signed agreement to the customer’s email address. Vivint Solar agreed to the terms without admitting a violation.",
    sources: [["Division of Consumer Affairs consent order, sections 3.21–3.23 (PDF)", "https://www.nj.gov/oag/newsreleases19/Vivint-Solar-Developer-LLC.pdf"]],
    related: newJerseySignatureReporting,
  },
  {
    id: "new-york-vivint-solar-assurance",
    historicalVivint: true,
    name: "New York assurance of discontinuance with Vivint Solar, No. 19-161",
    state: "New York",
    court: "New York Attorney General, Consumer Frauds and Protection Bureau",
    dockets: [],
    topic: "Consumer enforcement",
    evidence: "Official agency record",
    eventDate: "2020-01-06",
    eventLabel: "Assurance effective",
    summary: "Vivint Solar agreed to pay $1.95 million in penalties, costs and restitution. The agreement required the company to disclose that advertised savings cover one year and do not predict savings over the entire contract. Vivint Solar neither admitted nor denied the attorney general’s findings.",
    sources: [["New York attorney general’s Assurance No. 19-161 (PDF)", "https://ag.ny.gov/sites/default/files/2023-03/vivint_solar_settlement_with_nyag_1-6-2020.pdf"]],
    related: "/research/sunrun-stock-decline-consumer-protection-2026",
  },
  {
    id: "california-vivint-solar-settlement",
    historicalVivint: true,
    name: "California’s $4.3 million Vivint Solar settlement",
    partyNote: "The district attorneys confirmed that Sunrun was not a party to this case.",
    state: "California",
    court: "Superior Court of California, County of Riverside",
    dockets: ["CVRI2506720"],
    topic: "Consumer enforcement",
    evidence: "Official agency record",
    eventDate: "2026-02-19",
    eventLabel: "Settlement announced",
    summary: "Five district attorneys announced a stipulated judgment over alleged misrepresentations in Vivint Solar power purchase agreements from August 3, 2016 through October 8, 2020. The settlement set aside $3 million for consumer restitution and required $1.3 million in penalties and investigative costs. Vivint Solar admitted no liability.",
    sources: [
      ["Riverside County district attorney’s settlement announcement and case number", "https://rivcoda.org/vivint_solar_california_settlement"],
      ["San Diego County district attorney’s release on restitution and the parties (PDF)", "https://www.sdcda.org/content/office/newsroom/tempDownloads/4f07d1f8-8329-4108-8f0d-65f7469fa00a_Vivint%20Solar%20Settlement%20News%20Release%20February%202026.pdf"],
    ],
    related: "/research/sunrun-stock-decline-consumer-protection-2026",
  },
  {
    id: "sunrun-nad-savings-claims",
    name: "NAD review of Sunrun’s national savings claims",
    state: "Nationwide",
    court: "BBB National Programs, National Advertising Division (NAD)",
    dockets: [],
    topic: "Advertised savings",
    evidence: "Advertising self-regulation",
    eventDate: "2020-01-29",
    eventLabel: "NAD announcement dated",
    summary: "The National Advertising Division recommended that Sunrun Installation Services discontinue its nationwide claim that customers could save up to 20% on electric bills. NAD found support for several general savings claims. Sunrun said it would comply with the decision.",
    sources: [["BBB National Programs decision summary, dated January 29 and posted January 30, 2020", "https://bbbprograms.org/media/newsroom/decisions/nad-recommends-discontinuation-of-sunrun-s-national-save-up-to-20-on-your-electric-bill-over-the-ter"]],
    related: null,
  },
  {
    "id": "case-california-3-26-cv-07036",
    "name": "Case against Sunrun Inc. · 3:26-cv-07036",
    "state": "California",
    "court": "U.S. District Court, Southern District of California",
    "dockets": [
      "3:26-cv-07036"
    ],
    "topic": "Telemarketing",
    "evidence": "Court filing",
    "eventDate": "2026-12-11",
    "summary": "In a proposed class action filed December 11, 2026, the plaintiff alleges he received three marketing texts despite being on the National Do Not Call Registry. Screenshots on pages 4 and 5 advertise three months of solar for $3 and say California homeowners may qualify for a backup battery at no additional cost. The complaint attributes the messages to Sunrun. The screenshots alone do not establish who sent them.",
    "sources": [
      [
        "Original complaint with text messages, pages 4–5 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.casd.881837/gov.uscourts.casd.881837.1.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-4-23-cv-05034",
    "name": "Case against Sunrun Inc. · 4:23-cv-05034",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:23-cv-05034",
      "5:23-cv-05034"
    ],
    "topic": "Telemarketing",
    "evidence": "Court filing",
    "eventDate": "2026-12-30",
    "eventLabel": "ECF 108 hearing notice",
    "summary": "Sunrun said Astoria Company supplied a lead from a QuoteWallet form; its former subsidiary Clean Energy Experts LLC (Solar America) used the Zeus dialing platform. Earlier discovery filings reflected the plaintiff’s denial of submitting a solar quote request. In a December 23, 2026 motion (ECF 106), plaintiff’s counsel disclosed an audit log from a July 17, 2023 retainer matching the IP address on the June 24 and July 8 web forms. Counsel withdrew earlier denials and expert reliance. The plaintiff’s representative seeks leave to withdraw the substitution motion and dismissal of her individual claims with prejudice, without prejudice to absent putative class members. Counsel noted independent challenges to consent sufficiency, admissibility and revocation. The motion is not a ruling. On December 30, the clerk set a March 11, 2027, 2 p.m. Pacific video hearing on ECF 106. The notice does not grant the motion or dismiss any claims.",
    "attachments": [
      "101-1 • Declaration supporting the sealing request",
      "101-2 • Proposed sealing order",
      "101-3 • Deposition excerpts filed with the sealing request",
      "102-3 • Deposition excerpts filed with the opposition",
      "102-5 • Plea agreement from a separate 2012 proceeding",
      "106-1 • Declaration regarding newly discovered audit log",
      "106-2 • Proposed order, not signed"
    ],
    "sources": [
      [
        "December 30 clerk’s hearing notice, ECF 108 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.108.0.pdf"
      ],
      [
        "December 23 correction and motion, pages 3–8 (ECF 106 PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.106.0.pdf"
      ],
      [
        "Counsel’s declaration, pages 2–5 (ECF 106-1 PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.106.1.pdf"
      ],
      [
        "Proposed order (ECF 106-2 PDF; not court ruling)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.106.2.pdf"
      ],
      [
        "Sunrun’s answers on lead sources and consent, pages 3–6 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.2.pdf"
      ],
      [
        "The plaintiff’s answers to requests for admission, page 2 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.4.pdf"
      ],
      [
        "Sunrun’s opposition and discussion of web forms, page 10 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.0.pdf"
      ],
      [
        "Counsel’s declaration identifying the exhibits (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.1.pdf"
      ],
      [
        "Motion concerning sealing (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.101.0.pdf"
      ]
    ],
    "related": null,
    "sourceExcerpt": {
      "text": "Sunrun further responds that it did not make any calls that Plaintiff alleges to have received.",
      "label": "Sunrun’s amended discovery answers, page 4 (PDF)",
      "url": "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.2.pdf#page=4"
    }
  },
  {
    "id": "case-california-4-24-cv-07877",
    "name": "Case against Sunrun Inc. · 4:24-cv-07877",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:24-cv-07877"
    ],
    "topic": "Telemarketing",
    "evidence": "Court order",
    "filedDate": "2024-11-11",
    "eventDate": "2026-12-29",
    "eventLabel": "ECF 103 denied broader extension; ECF 104 limited extension",
    "summary": "Sunrun asked for records of settlements involving other telephone marketing claims. The plaintiff objected on confidentiality and burden grounds. On December 7, 2026, Judge Peter H. Kang ordered the plaintiff to search for and produce responsive documents. The order addressed discovery and did not decide whether Sunrun violated the Telephone Consumer Protection Act (TCPA). In a December 22 notice (ECF 101), the plaintiff reported producing the documents. On December 29, Judge Jon S. Tigar denied Sunrun’s request to extend fact discovery to January 18, 2027 (ECF 103), noting the scheduling order had already been modified six times. In a separate signed order (ECF 104), he extended the deadline for disputes limited to discovery exchanged December 18 to January 14, 2027, with counsel to confer by January 7. The stipulation does not reopen fact discovery or authorize new requests, subpoenas, or depositions. Neither order decides the merits.",
    "attachments": [
      "87-1 • Supplemental responses to document requests",
      "87-2 • Privilege log",
      "88-1 • Responses and objections to document requests"
    ],
    "sources": [
      [
        "December 29 order denying motion to extend fact discovery, ECF 103 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.103.0.pdf"
      ],
      [
        "December 29 signed order granting limited extension, ECF 104 (PDF, page 6)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.104.0.pdf#page=6"
      ],
      [
        "December 22 plaintiff’s notice, ECF 101 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.101.0.pdf"
      ],
      [
        "December 23 stipulation and proposed order listing, ECF 102 (docket only)",
        "https://www.courtlistener.com/docket/69364576/102/banks-v-sunrun-inc/"
      ],
      [
        "December 7 discovery order, pages 6–7 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.90.0.pdf"
      ],
      [
        "November 18 joint letter with both parties’ positions (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.88.0.pdf"
      ],
      [
        "November 24 order on private judicial review (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.89.0.pdf"
      ],
      [
        "November 16 joint status report (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.439158/gov.uscourts.cand.439158.87.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-florida-26-005923-ci",
    "name": "Case against Sunrun Installation Services · 26-005923-CI",
    "state": "Florida",
    "court": "Pinellas County Circuit Court",
    "dockets": [
      "26-005923-CI"
    ],
    "topic": "Roofing and contract costs",
    "evidence": "Court filing",
    "eventDate": "2026-11-05",
    "summary": "The complaint alleges roof leaks after solar installation and refusal to remove panels for repairs. The filed lease lists five years of weather-tightness coverage for solar penetrations. Sunrun moved to compel arbitration on November 5, 2026. No ruling on that motion has been verified.",
    "sources": [
      [
        "Pinellas County Clerk case search (docket entries 3 and 7)",
        "https://courtrecords.mypinellasclerk.gov/MyCr/Cases/Search"
      ]
    ],
    "related": null
  },
  {
    "id": "case-florida-24-004406-ci",
    "name": "Case against Sunrun Installation Services · 24-004406-CI",
    "state": "Florida",
    "court": "Pinellas County Circuit Court",
    "dockets": [
      "24-004406-CI"
    ],
    "topic": "Roofing and contract costs",
    "evidence": "Court filing",
    "eventDate": "2025-04-24",
    "summary": "Sunrun’s motion to set aside default includes a signed lease listing ten years of weather-tightness coverage for solar penetrations. The plaintiffs filed a voluntary dismissal with prejudice on April 24, 2025. The notice does not disclose terms or decide liability.",
    "sources": [
      [
        "Pinellas County Clerk case search (docket entries 2, 6 and 8)",
        "https://courtrecords.mypinellasclerk.gov/MyCr/Cases/Search"
      ]
    ],
    "related": null
  },
  {
    "id": "connecticut-v-sunrun",
    "name": "State of Connecticut v. Sunrun et al.",
    "state": "Connecticut",
    "court": "Connecticut Superior Court, Hartford",
    "dockets": [
      "X07-HHD-CV24-6188068-S",
      "HHD-CV24-6188068-S"
    ],
    "topic": "Consumer enforcement",
    "evidence": "Official agency record",
    "eventDate": "2026-12-07",
    "eventLabel": "Default against Bright Planet only",
    "statePayment": {
      "obligatedParty": "Sunrun, Inc. and Sunrun Installation Services, Inc.",
      "amountCents": 30000000,
      "recipient": "State of Connecticut",
      "judgmentDate": "2026-10-26"
    },
    "evidenceNotes": [
      "The attorney general reports a $300,000 payment obligation to Connecticut for Sunrun and no cap on consumer restitution. The agreement requires investigation of fraud claims and a response within 60 days. The separate $200,000 penalty for Elevate and the individual salespeople is suspended after $100,000 subject to compliance.",
      "The October 21 order covers Elevate, Howes and Grumet. The October 26 order directs judgment under the stipulation with Sunrun, Inc. and Sunrun Installation Services, Inc. The November 30 motion and December 7 default concern only Bright Planet Solar."
    ],
    "summary": "Connecticut’s attorney general alleged that salespeople forged signatures and impersonated consumers. Connecticut later announced settlements with Sunrun and several other defendants without admissions of liability. The court ordered judgment on the Sunrun stipulation on October 26, 2026. The clerk later granted the state’s request for default against Bright Planet for failure to appear.",
    "sources": [
      ["Attorney general’s complaint, Stafford Springs allegations (pp. 7–8)", "https://portal.ct.gov/-/media/ag/press_releases/2024/2024-07-01-sunrun-complaint.pdf#page=7"],
      ["Connecticut docket · filed 2024-07-15", "https://civilinquiry.jud.ct.gov/CaseDetail/PublicCaseDetail.aspx?DocketNo=HHDCV246188068S"],
      ["2025-06-05 · 141.10 · Memorandum on motion to strike", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=30180099"],
      ["2026-10-20 · 162.00 · State’s motion for judgment as to Elevate, Howes and Grumet", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33826177"],
      ["2026-10-21 · 162.86 · Judgment order for Elevate, Howes and Grumet", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33847314"],
      ["2026-10-26 · 163.86 · Judgment order for the two Sunrun defendants", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33874323"],
      ["2026-11-30 · 164.00 · Motion for default against Bright Planet", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=34131309"],
      ["2026-12-07 · 164.86 · Clerk’s default on motion 164.00", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=34184633"],
      ["2024 Connecticut attorney general's lawsuit announcement", "https://portal.ct.gov/ag/press-releases/2024-press-releases/attorney-general-tong-sues-sunrun"],
      [
        "Connecticut attorney general announcement",
        "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief"
      ]
    ],
    "related": "/cases/connecticut-attorney-general-sunrun-lawsuit"
  },
  {
    "id": "case-connecticut-hhb-cv25-6096501-s",
    "name": "Case against Sunrun · HHB-CV25-6096501-S",
    "state": "Connecticut",
    "court": "Connecticut Superior Court, New Britain",
    "dockets": [
      "HHB-CV25-6096501-S"
    ],
    "topic": "Roofing and contract costs",
    "evidence": "Court order",
    "eventDate": "2026-09-22",
    "eventLabel": "Withdrawal recorded",
    "summary": "The August 11 order says the parties reported a settlement and takes the pending dates off the calendar. The order does not disclose terms or decide who was responsible for the roof. The plaintiff withdrew the action on September 15. Sunrun withdrew its cross-complaint on September 21. The docket records withdrawal on September 22.",
    "sources": [
      ["Connecticut docket · filed 2025-06-05", "https://civilinquiry.jud.ct.gov/CaseDetail/PublicCaseDetail.aspx?DocketNo=HHBCV256096501S"],
      ["2025-06-05 · Complaint", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=30177512"],
      ["2026-09-15 · 142.00 · Plaintiff’s withdrawal", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33554261"],
      ["2026-09-21 · 143.00 · Withdrawal of cross-complaint", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33598262"],
      [
        "August 11 Connecticut court order (PDF)",
        "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33305031"
      ]
    ],
    "related": "/research/sunrun-connecticut-roofing-lawsuit"
  },
  {
    "id": "case-florida-8-25-cv-02459",
    "name": "Case against Sunrun · 8:25-cv-02459",
    "state": "Florida",
    "court": "U.S. District Court, Middle District of Florida",
    "dockets": [
      "8:25-cv-02459",
      "8:25-cv-03324"
    ],
    "topic": "Roofing and contract costs",
    "evidence": "Court order",
    "eventDate": "2026-04-08",
    "summary": "The first federal docket records an October 2025 remand on jurisdictional grounds, not a decision on the merits. On April 8, 2026, the judge in the related federal docket acknowledged a mediator’s settlement report. The cited entries do not disclose terms.",
    "sources": [
      [
        "October 2025 federal remand order (ECF 10 PDF)",
        "https://ecf.flmd.uscourts.gov/cgi-bin/show_public_doc?2025-02459-10-8-cv="
      ],
      [
        "April 2026 docket entry (mirror)",
        "https://dockets.justia.com/docket/florida/flmdce/8:2025cv03324/450866"
      ]
    ],
    "related": "/states/florida"
  },
  {
    "id": "case-new-jersey-1-24-cv-11462",
    "name": "Case against Sunrun · 1:24-cv-11462",
    "state": "New Jersey",
    "court": "U.S. District Court, District of New Jersey",
    "dockets": [
      "1:24-cv-11462",
      "CAM-L-3134-24"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Court order",
    "filedDate": "2024-12-26",
    "eventDate": "2026-05-26",
    "eventLabel": "Dismissal order listed at ECF 29",
    "summary": "The plaintiff alleged that someone forged her signature and her husband’s on the solar agreement. Chief Judge Renée Marie Bumb cited 2:25-cv-03099, 1:24-cv-06651, 2:22-cv-06955 and 3:22-cv-02072. She denied the first arbitration motion without prejudice and ordered limited discovery into assent. The parties settled on February 2, 2026. The docket lists a May 26 dismissal order. These records do not resolve who signed.",
    "evidenceNotes": [
      "Page 4 describes a 2:27 p.m. email, an 11:30 a.m. signature timestamp and less than three minutes between sending, viewing and signing. The opinion gives these as background. The underlying audit trail and time zones were not independently verified.",
      "On February 5 the judge discharged the order to show cause about defense counsel’s use of an expert. The judge found the settlement adequately addressed counsel’s conduct. The dismissal terms were not verified."
    ],
    "listedFilings": [
      "ECF 1-2 · State complaint",
      "ECF 5-4 and 5-11 · Certifications about the disputed signatures",
      "ECF 5-5 and 5-7 · Power purchase agreement and delivery email",
      "ECF 23, 26, 27 and 29 · Show-cause order, settlement letters and dismissal order"
    ],
    "sourceExcerpt": {
      "text": "In this District alone, Sunrun has been sued on numerous occasions based upon strikingly similar allegations of forged customer signatures.",
      "label": "Judge Bumb’s opinion, page 4, footnote 2 (PDF)",
      "url": signatureFootnote
    },
    "sources": [
      ["ECF 7 · July 2025 opinion, timeline and footnote 2, p. 4 (PDF)", "https://storage.courtlistener.com/recap/gov.uscourts.njd.560500/gov.uscourts.njd.560500.7.0.pdf#page=4"],
      ["ECF 12 · Order setting discovery deadlines (PDF)", "https://storage.courtlistener.com/recap/gov.uscourts.njd.560500/gov.uscourts.njd.560500.12.0.pdf"],
      ["ECF 28 · February 2026 settlement and show-cause ruling, p. 2 (PDF)", "https://storage.courtlistener.com/recap/gov.uscourts.njd.560500/gov.uscourts.njd.560500.28.0.pdf#page=2"],
      ["Federal docket (CourtListener)", "https://www.courtlistener.com/docket/69498648/"],
      [
        "Federal opinion, GovInfo",
        "https://www.govinfo.gov/app/details/USCOURTS-njd-1_24-cv-11462"
      ],
      [
        "Removal and opposition exhibit list (Justia)",
        "https://dockets.justia.com/docket/new-jersey/njdce/1%3A2024cv11462/560500"
      ]
    ],
    "related": newJerseySignatureReporting
  },
  {
    id: "case-new-jersey-2-25-cv-03099",
    name: "Case against Sunrun · 2:25-cv-03099",
    state: "New Jersey",
    court: "U.S. District Court, District of New Jersey",
    dockets: ["2:25-cv-03099"],
    topic: "Signatures and arbitration",
    "filedDate": "2025-04-23",
    "listedFilings": [
      "ECF 1 · Complaint",
      "ECF 24 and 25 · Stipulation and order of dismissal"
    ],
    evidence: "Docket reference",
    eventDate: "2026-01-08",
    summary: "In her opinion in 1:24-cv-11462, Judge Bumb cited this case for its similar allegations of forged customer signatures. The docket records limited discovery on arbitrability and a January 2026 stipulated dismissal with prejudice.",
    sources: [["Docket entries 24 and 25", "https://www.courtlistener.com/docket/69931284/"], ["Federal docket (mirror)", "https://www.pacermonitor.com/public/case/57755177/VALERIO_et_al_v_SUNRUN_INC_et_al"], ["Citation in the opinion in 1:24-cv-11462 (PDF)", signatureFootnote]],
    related: newJerseySignatureReporting,
  },
  {
    id: "case-new-jersey-1-24-cv-06651",
    name: "Case against Sunrun · 1:24-cv-06651",
    state: "New Jersey",
    court: "U.S. District Court, District of New Jersey",
    dockets: ["1:24-cv-06651"],
    topic: "Signature disputes",
    "filedDate": "2024-06-03",
    "listedFilings": [
      "ECF 1 · Complaint"
    ],
    evidence: "Court order",
    eventDate: "2025-12-02",
    summary: "In her opinion in 1:24-cv-11462, Judge Bumb cited this case for its similar allegations of forged customer signatures. On December 2, 2025 the court dismissed this case with prejudice after a 60-day administrative termination. The docket lists 1:24-cv-06651, while the opinion in 1:24-cv-11462 prints 06551.",
    sources: [["ECF 39 · Dismissal order (PDF)", "https://storage.courtlistener.com/recap/gov.uscourts.njd.549447/gov.uscourts.njd.549447.39.0.pdf"], ["Federal docket (mirror)", "https://www.pacermonitor.com/public/case/53772193/PEREIRA_v_SUNRUN,_INC_et_al"], ["Citation in the opinion in 1:24-cv-11462 (PDF)", signatureFootnote]],
    related: newJerseySignatureReporting,
  },
  {
    "id": "arizona-v-sunrun",
    "name": "State of Arizona v. Sunrun and Vivint Solar",
    "state": "Arizona",
    "court": "Superior Court of Arizona, Maricopa County",
    "dockets": [
      "CV2025-017541"
    ],
    "topic": "Consumer enforcement",
    "evidence": "Court order",
    "eventDate": "2025-05-22",
    "summary": "The court approved a stipulated consent agreement providing for consumer relief. The agreement is not an admission of wrongdoing. The attorney general’s page explains who can seek relief.",
    "sources": [
      [
        "Court-approved consent agreement (PDF)",
        "https://www.azag.gov/sites/default/files/2025-06/2025-05-22%20SUNRUN%20STIPULATED%20CONSENT%20AGREEMENT.pdf"
      ],
      [
        "Arizona attorney general assistance",
        "https://www.azag.gov/consumer/sunrun"
      ]
    ],
    "related": "/states/arizona"
  },
  {
    "id": "case-california-4-15-cv-05340",
    "name": "Case against Sunrun · 4:15-cv-05340",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:15-cv-05340"
    ],
    "topic": "Telemarketing",
    "evidence": "Court order",
    "eventDate": "2019-07-19",
    "summary": "The court approved a $5.5 million telemarketing settlement fund. Section 12 set four years of requirements for Sunrun and Clean Energy Experts, including complaint investigation, recordkeeping and quarterly random vendor audits. The agreement disclaims liability and limits using compliance to prove vendor control. The historical order does not establish a current obligation.",
    "sources": [
      [
        "Amended final approval and settlement fund, page 21 (GovInfo PDF)",
        "https://www.govinfo.gov/content/pkg/USCOURTS-cand-4_15-cv-05340/pdf/USCOURTS-cand-4_15-cv-05340-11.pdf#page=21"
      ],
      [
        "Vendor requirements and limitations, pages 37–40 (GovInfo PDF)",
        "https://www.govinfo.gov/content/pkg/USCOURTS-cand-4_15-cv-05340/pdf/USCOURTS-cand-4_15-cv-05340-11.pdf#page=37"
      ]
    ],
    "related": "/companies/sunrun"
  },
  {
    "id": "karam-v-sunrun",
    "name": "Karam v. Sunrun",
    "state": "Massachusetts",
    "court": "U.S. District Court, District of Massachusetts",
    "dockets": [
      "1:24-cv-11112"
    ],
    "topic": "Employment",
    "evidence": "Docket only",
    "eventDate": "2024-12-10",
    "listedFilings": [
      "ECF 7-1 · Purported arbitration agreement attached to the employee’s response",
      "ECF 9-2 · Exhibit to the proposed reply"
    ],
    "summary": "Sunrun moved to compel arbitration and stay the wage case on May 17, 2024. The docket lists a July 1 order on that motion, a December 9 stipulation of dismissal and a December 10 order lifting the stay. The listings do not reveal how the court ruled on arbitration.",
    "sources": [
      [
        "Federal docket (mirror)",
        "https://dockets.justia.com/docket/massachusetts/madce/1%3A2024cv11112/269822"
      ],
      [
        "Federal docket (CourtListener)",
        "https://www.courtlistener.com/docket/68472090/"
      ]
    ],
    "related": null,
    "filedDate": "2024-04-25",
    "eventLabel": "Docket entry"
  }
];

reviewed.push({
  id: "case-maryland-1-25-cv-01381-jkb",
  name: "Case against Sunrun · 1:25-cv-01381-JKB",
  state: "Maryland",
  court: "U.S. District Court, District of Maryland",
  dockets: ["1:25-cv-01381-JKB", "C-24-CV-25-002165"],
  topic: "Roofing and arbitration",
  evidence: "Court order",
  eventDate: "2025-08-19",
  summary: "The homeowners alleged roof leaks after installation. The federal court compelled arbitration and dismissed the claims without prejudice. It did not decide responsibility for the roof. The federal docket's removal entry identifies the related state docket.",
  sources: [["Signed federal order", "https://www2.mdd.uscourts.gov/Opinions/Opinions/25-1381%20Taylor%20Opinion%20re%20dismissal.pdf#page=19"], ["Federal docket and state removal reference (mirror)", "https://dockets.justia.com/docket/maryland/mddce/1:2025cv01381/581506"]],
  related: null,
});

reviewed.push(
  {
    id: "case-massachusetts-2484-cv-03201", name: "Case against Sunrun · 2484-CV-03201", state: "Massachusetts",
    court: "Massachusetts Superior Court, Suffolk County", dockets: ["2484-CV-03201"],
    topic: "Signatures and solar billing", evidence: "Court filing", eventDate: "2024-12-10",
    summary: "The complaint alleges that the consumer never signed the solar contract and was billed despite an inoperable system. Co-counsel National Consumer Law Center reports a favorable resolution for the consumer but does not give the terms on its case page.",
    sources: [["Filed complaint (co-counsel copy)", "https://www.nclc.org/wp-content/uploads/2024/12/2024.12.10_Cases_Lara-Complaint.pdf"], ["Co-counsel report of resolution", "https://www.nclc.org/resources/lara-v-sunrun-inc-et-al/"]],
    related: null,
  },
  {
    id: "case-new-jersey-a-0471-24", name: "Case against Sunrun Installation Service · A-0471-24", state: "New Jersey",
    court: "New Jersey Superior Court, Appellate Division", dockets: ["A-0471-24", "PAS-L-1446-23"],
    topic: "Solar installation and property claims", evidence: "Court order", eventDate: "2026-05-22",
    summary: "In a dispute arising from solar installation, the Appellate Division affirmed summary judgment for Sunrun. The opinion is unpublished and is not binding precedent.",
    sources: [["May 22 appellate opinion (court text, mirror)", "https://law.justia.com/cases/new-jersey/appellate-division-unpublished/2026/a-0471-24.html"]],
    related: null,
  },
  {
    id: "case-connecticut-ttd-cv25-6032106-s", name: "Case against Sunrun · TTD-CV25-6032106-S", state: "Connecticut",
    court: "Connecticut Superior Court, Tolland", dockets: ["TTD-CV25-6032106-S"],
    topic: "Solar installation and arbitration", evidence: "Court filing", eventDate: "2026-10-16",
    summary: "A withdrawal signed October 16 states the plaintiffs withdrew the action as to all defendants without costs. The filing gives no reason for the withdrawal or terms of any agreement.",
    sources: [
      ["Connecticut docket · filed 2025-01-29", "https://civilinquiry.jud.ct.gov/CaseDetail/PublicCaseDetail.aspx?DocketNo=TTDCV256032106S"],
      ["2025-01-29 · Complaint", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=29258290"],
      ["Withdrawal of action (Connecticut court filing)", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33808728"]],
    related: null,
  },
  {
    id: "state-farm-v-sunrun", name: "State Farm v. Sunrun", state: "California",
    court: "California Superior Court, Ventura County", dockets: ["2025CUNP049224"],
    topic: "Insurance and arbitration", evidence: "Court order", eventDate: "2026-08-13",
    summary: "The court granted Sunrun’s motion to compel arbitration on February 9, 2026. A later notice filed August 13 reports that the clerk entered a dismissal. The arbitration order did not resolve the underlying claims.",
    sources: [["February 9 arbitration order (Ventura Superior Court)", "https://www2.ventura.courts.ca.gov/CaseInquiry/ViewFile/8999897"], ["August 13 notice of entry of dismissal", "https://www2.ventura.courts.ca.gov/CaseInquiry/ViewFile/9276379"]],
    related: null,
  },
);

reviewed.push(...([
  {
    "id": "mondragon-v-sunrun",
    "name": "Mondragon v. Sunrun",
    "state": "California",
    "court": "California Court of Appeal, Second District",
    "dockets": [
      "B328425",
      "22STCV25672"
    ],
    "topic": "Employment and arbitration",
    "evidence": "Court order",
    "eventDate": "2024-04-23",
    "summary": "The published appellate opinion affirmed the denial of Sunrun’s motion to compel arbitration of an employee’s individual Private Attorneys General Act claims. It decided arbitration, not the underlying labor allegations.",
    "sources": [
      [
        "Filed appellate opinion",
        "https://lebelaw.com/wp-content/uploads/2024/05/B328425_OPF_Mondragon-v.-Sunrun-Inc.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "vivint-v-sunrun",
    "name": "Vivint v. Sunrun",
    "state": "Utah",
    "court": "U.S. District Court, District of Utah",
    "dockets": [
      "2:24-cv-00034-JNP-DBP"
    ],
    "topic": "Commercial litigation",
    "evidence": "Court order",
    "eventDate": "2024-07-16",
    "summary": "The court denied Vivint’s motion for a preliminary injunction in a commercial dispute over former employees, alleged interference with contracts and alleged misuse of trade secrets. It was not a final judgment.",
    "sources": [
      [
        "Federal order, document 174",
        "https://www.govinfo.gov/content/pkg/USCOURTS-utd-2_24-cv-00034/pdf/USCOURTS-utd-2_24-cv-00034-3.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-25cecg03536",
    "name": "Case against Sunrun Installation Services · 25CECG03536",
    "state": "California",
    "court": "California Superior Court, Fresno County",
    "dockets": [
      "25CECG03536"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Tentative ruling",
    "eventDate": "2026-04-02",
    "summary": "The court’s tentative ruling proposed denying Sunrun’s motion to compel arbitration and stay the case. Electronic assent was disputed. No final minute order was verified.",
    "sources": [
      [
        "April 2 tentative ruling",
        "https://www.fresno.courts.ca.gov/system/files/tentative-rulings/04-02-26-dept-502.pdf#page=7"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-26cecg00082",
    "name": "Case against Sunrun Installation Services · 26CECG00082",
    "state": "California",
    "court": "California Superior Court, Fresno County",
    "dockets": [
      "26CECG00082"
    ],
    "topic": "Arbitration",
    "evidence": "Tentative ruling",
    "eventDate": "2026-09-03",
    "summary": "The tentative ruling proposed compelling arbitration as to Sunrun Installation Services, severing a fee-shifting clause and staying the Sunrun and GoodLeap claims. No final minute order was verified.",
    "sources": [
      [
        "September 3 tentative ruling",
        "https://www.fresno.courts.ca.gov/system/files/tentative-rulings/09-03-26-dept-502-qop.pdf#page=3"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-25cv0066",
    "name": "Case against Sunrun · 25CV0066",
    "state": "California",
    "court": "California Superior Court, El Dorado County",
    "dockets": [
      "25CV0066"
    ],
    "topic": "Counsel withdrawal",
    "evidence": "Tentative ruling",
    "eventDate": "2026-09-11",
    "summary": "The court tentatively proposed allowing another defendant’s counsel to withdraw, absent objection. It did not decide the claims against Sunrun.",
    "sources": [
      [
        "September 11 tentative ruling",
        "https://www.eldorado.courts.ca.gov/system/files/tentative-rulings/tr-d-09-2026-09-11.pdf#page=1"
      ]
    ],
    "related": null
  }
] satisfies Case[]));

reviewed.push(...([
  {
    "id": "case-connecticut-uwy-cv26-6097582-s",
    "name": "Allstate Insurance Co. v. Bright Planet Solar and Sunrun",
    "state": "Connecticut",
    "court": "Connecticut Superior Court, Waterbury",
    "dockets": [
      "UWY-CV26-6097582-S"
    ],
    "topic": "Installer responsibility",
    "evidence": "Court filing",
    "eventDate": "2026-08-14",
    "summary": "Sunrun's cross-complaint seeks indemnification and reimbursement from Bright Planet Solar over alleged installation damage. It identifies a February 7, 2017 Master Turnkey Contract for the work at issue and quotes its indemnity and insurance provisions. Sunrun denies liability. These are party allegations; no finding of liability was verified.",
    "sources": [
      ["2026-07-13 · Complaint", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33091535"],
      [
        "Sunrun's August 14, 2026 cross-complaint (court PDF)",
        "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33333140"
      ],
      [
        "Sunrun's August 14, 2026 answer (court PDF)",
        "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33332525"
      ],
      [
        "Connecticut court docket",
        "https://civilinquiry.jud.ct.gov/CaseDetail/PublicCaseDetail.aspx?DocketNo=UWYCV266097582S"
      ]
    ],
    "related": null
  },
  {
    "id": "case-puerto-rico-cc-2024-0599",
    "name": "Case against Sunrun PR Operations and Máximo Solar · CC-2024-0599",
    "state": "Puerto Rico",
    "court": "Supreme Court of Puerto Rico",
    "dockets": [
      "CC-2024-0599"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Court order",
    "eventDate": "2026-07-10",
    "summary": "The homeowner challenged consent to a Sunrun lease after alleged system failures. Installer Máximo Solar invoked the lease's arbitration clause. The Puerto Rico Supreme Court held that the arbitrator must decide scope and applicability where the delegation clause was not specifically challenged, set aside the ordered evidentiary hearing, and stayed proceedings pending arbitration.",
    "sources": [
      [
        "July 10, 2026 opinion and judgment (official PDF)",
        "https://dts.poderjudicial.pr/ts/2026/2026tspr76.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2483cv00609",
    "name": "Contract claim by Sunrun · 2483CV00609",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Plymouth County",
    "dockets": [
      "2483CV00609"
    ],
    "topic": "Contract collection",
    "evidence": "Court filing",
    "eventDate": "2025-02-18",
    "summary": "A joint pretrial memorandum identifies Sunrun as the plaintiff in a contract dispute. It sets out Sunrun’s payment claim and the homeowner’s contention that she did not receive promised savings. The document presents the parties’ positions, not court findings. No final judgment has been verified.",
    "sources": [
      [
        "Filed joint pretrial memorandum preview (mirror)",
        "https://trellis.law/doc/266782903/sunrun-inc-f-d-b-a-vivint-solar-developer-llc-colette-currier-also-known-as-colette-jeanne-currier-a-k-a-colette-jeanne-wildman-s-jointmemorandum-pre-trial-memorandum"
      ]
    ],
    "related": null
  },
  {
    "id": "case-maryland-8-24-cv-01534",
    "name": "Case against Sunrun · 8:24-cv-01534",
    "state": "Maryland",
    "court": "U.S. District Court, District of Maryland",
    "dockets": [
      "8:24-cv-01534"
    ],
    "topic": "Arbitration and waiver",
    "evidence": "Court order",
    "eventDate": "2024-12-05",
    "summary": "The court granted Sunrun’s motion to compel arbitration and stayed the action. The plaintiff accepted that an arbitration agreement existed but argued Sunrun had waived enforcement through litigation. The court rejected waiver; it did not decide the underlying claims. The order was signed December 4 and filed December 5, 2024.",
    "sources": [
      [
        "Signed federal arbitration order (GovInfo PDF)",
        "https://www.govinfo.gov/content/pkg/USCOURTS-mdd-8_24-cv-01534/pdf/USCOURTS-mdd-8_24-cv-01534-0.pdf"
      ],
      [
        "GovInfo court record",
        "https://www.govinfo.gov/app/details/USCOURTS-mdd-8_24-cv-01534"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2385cv00200",
    "name": "Summit Solar Solutions contract case involving Sunrun · 2385CV00200",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Worcester County",
    "dockets": [
      "2385CV00200"
    ],
    "topic": "Commercial contract",
    "evidence": "Docket reference",
    "eventDate": "2023-06-12",
    "summary": "The public docket mirror names Sunrun as a defendant in a commercial contract action filed by Summit Solar Solutions. It lists a notice of voluntary dismissal as to Sunrun on June 12, 2023. That entry does not establish a ruling on the merits.",
    "sources": [
      [
        "Docket including June 12 voluntary dismissal (registration may be required)",
        "https://trellis.law/case/25027/2385cv00200/summit-solar-solutions-llc-d-b-a-summit-energy-group-vs-oppong-francis-et-al"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2483cv00914",
    "name": "Contract claim by Sunrun · 2483CV00914",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Plymouth County",
    "dockets": [
      "2483CV00914"
    ],
    "topic": "Contract collection and counterclaim",
    "evidence": "Docket reference",
    "eventDate": "2024-12-13",
    "summary": "Sunrun brought this contract action as plaintiff. The docket mirror records the defendant’s counterclaim in December 2024 and Sunrun’s answer and motion to dismiss that counterclaim on December 13. No ruling on the counterclaim has been verified.",
    "sources": [
      [
        "Public docket (mirror)",
        "https://trellis.law/case/25023/2483cv00914/sunrun-inc-f-d-b-a-vivint-solar-developer-llc-vs-alafia-spencer-also-known-as-alafia-rochshell-spencer"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2481cv02611",
    "name": "Contract claim by Sunrun · 2481CV02611",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Middlesex County",
    "dockets": [
      "2481CV02611"
    ],
    "topic": "Contract collection",
    "evidence": "Docket reference",
    "eventDate": "2024-12-04",
    "summary": "Sunrun filed this contract action as plaintiff on October 4, 2024. The docket mirror records receipt of the defendant’s answer on December 4. No judgment or other outcome has been verified.",
    "sources": [
      [
        "Docket including December 4 answer (registration may be required)",
        "https://trellis.law/case/25017/2481cv02611/sunrun-inc-f-d-b-a-vivint-solar-developer-llc-vs-william-marcotte-also-known-as-william-roland-marcotte"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2481cv02127",
    "name": "Contract claim by Sunrun · 2481CV02127",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Middlesex County (Lowell)",
    "dockets": [
      "2481CV02127"
    ],
    "topic": "Contract collection",
    "evidence": "Court order",
    "eventDate": "2025-03-10",
    "summary": "The cited court form records a clerk’s default judgment for Sunrun in a contract collection action. It lists $80,115.44 in damages and $7,459.31 in interest, totaling $87,574.75. The judgment was entered under Rule 55(b)(1). Later disposition has not been verified.",
    "sources": [
      [
        "March 10, 2025 default judgment preview (court form, mirror)",
        "https://trellis.law/doc/266906132/judgment-entered-on-this-date-default-judgment-mrcp-55-b-1-by-clerk-presiding-hon-brent-a-tingle-judgment-for-sunrun-inc-f-d-b-a-vivint-solar-developer-llc-judgment-against-trevor-nkuubi-terms-judgment-interest-begins-05-31-2024-jdgmnt-date-03-10"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-26stcv19004",
    "name": "Case against Sunrun Installation Services · 26STCV19004",
    "state": "California",
    "court": "California Superior Court, Los Angeles County",
    "dockets": [
      "26STCV19004"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Tentative ruling",
    "eventDate": "2026-11-06",
    "summary": "The reproduced tentative ruling proposes denying Sunrun’s motion to compel arbitration. It describes the plaintiff’s unrebutted account that he could electronically sign the agreement but could not review its contents, and analyzes fraud in the execution and electronic-record retention. A final order adopting the tentative ruling has not been verified.",
    "sources": [
      [
        "November 6, 2026 tentative ruling text (mirror)",
        "https://www.decisiondepot.legal/cases/384697"
      ]
    ],
    "related": null
  }
] satisfies Case[]));

reviewed.push({
  "id": "case-massachusetts-2673cv00415",
  "name": "Case against Sunrun and National Grid · 2673CV00415",
  "state": "Massachusetts",
  "court": "Massachusetts Superior Court, Bristol County",
  "dockets": [
    "2673CV00415"
  ],
  "topic": "Consumer protection",
  "evidence": "Court filing",
  "eventDate": "2026-05-11",
  "summary": "The May 11, 2026 complaint names Sunrun and National Grid and asserts a Chapter 93A claim. Paragraphs 23–27 describe an April 6 voicemail and quote an April 13 email attributed to Sunrun stating, “This list applies specifically to Sunrun and does not extend to independent third-party vendors.” The original email has not been separately verified. The docket lists the filing. The full text may require an account. No ruling has been verified.",
  "sources": [
    [
      "May 11 original complaint, paragraphs 23–27 (court-document mirror)",
      "https://trellis.law/doc/281835845/original-civil-complaint-filed"
    ],
    [
      "Public docket and May 11, 2026 entries (mirror)",
      "https://trellis.law/case/25005/2673cv00415/griffin-brendan-vs-sunrun-inc-a-delaware-corporation-et-al"
    ]
  ],
  "related": null
});

reviewed.push(...([
  {
    "id": "case-california-2-26-cv-02732",
    "name": "Case against Sunrun Inc. · 2:26-cv-02732",
    "state": "California",
    "court": "U.S. District Court, Eastern District of California",
    "dockets": [
      "2:26-cv-02732",
      "2:26-at-01340"
    ],
    "topic": "Debt collection and telemarketing",
    "evidence": "Court filing",
    "filedDate": "2026-08-09",
    "eventDate": "2026-10-27",
    "eventLabel": "Case termination listed on docket",
    "summary": "In a proposed class action, the plaintiff alleged Sunrun placed eight debt-collection calls from February 3 through February 12, 2026. The complaint asserted violations of the Fair Debt Collection Practices Act and California’s Rosenthal Act. The docket lists a notice of voluntary dismissal on October 25, 2026 (ECF 6), followed by an October 27 minute order marking the case terminated. The listings do not establish the dismissal terms or a decision on the merits. The ancillary docket covers the same dispute.",
    "sources": [
      [
        "Filed complaint and exhibit (PDF mirror)",
        "https://gryphon.ai/wp-content/uploads/2026/09/26-cv-02732-Teasley-vs-Sunrun-Debt-Collection-7x7-challenge.pdf"
      ],
      [
        "October 25 notice of voluntary dismissal, ECF 6 (docket only)",
        "https://www.courtlistener.com/docket/73743803/6/teasley-v-sunrun-inc/"
      ],
      [
        "CourtListener docket including the October 27 termination entry",
        "https://www.courtlistener.com/docket/73743803/teasley-v-sunrun-inc/"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2681cv02690",
    "name": "Case against Sunrun Inc. · 2681CV02690",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Middlesex County",
    "dockets": [
      "2681CV02690"
    ],
    "topic": "Consumer protection and contract promises",
    "evidence": "Court filing",
    "eventDate": "2026-10-08",
    "summary": "A six-page complaint filed October 8, 2026 alleges that Sunrun’s salesperson promised the system would cover two units with one bill and no further National Grid bills. The complaint also alleges a $1-per-month first-year promotion ended after three months and asserts a Massachusetts Chapter 93A claim. The mirror provides a preview. No merits ruling has been verified.",
    "sources": [
      [
        "October 8 filed complaint text (court-document mirror)",
        "https://trellis.law/doc/292559430/complaint-electronically-filed"
      ],
      [
        "Public state-court docket (mirror)",
        "https://trellis.law/case/25017/2681cv02690/gomez-yaritza-vs-sunrun-inc"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2684cv02778",
    "name": "Case against Sunrun and Greater Boston Roofing · 2684CV02778",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Suffolk County",
    "dockets": [
      "2684CV02778"
    ],
    "topic": "Roofing, financing and Chapter 93A",
    "evidence": "Court filing",
    "eventDate": "2026-09-15",
    "summary": "The September 15, 2026 complaint alleges a free roof was promised alongside a solar agreement, a $14,472.32 financing demand, $100 monthly and $80,000 lifetime savings promises, an unactivated system, and violations of Chapter 93A. Exhibit 3 reproduces Sunrun’s July 16 response: Sunrun claims it paid the roofing contractor out-of-pocket and that the customer breached the standalone home-improvement contract and solar PPA by failing to fund a loan. Sunrun asserts a zero balance and waived contractual penalty but declined roof/system removal. That response is Sunrun’s position, not independent payment proof. The linked 77-page initial complaint is available as text through a mirror; no court findings have been verified.",
    "sources": [
      [
        "September 15 initial complaint and Exhibit 3 response text (77-page filing mirror)",
        "https://trellis.law/doc/290682815/complaint-electronically-filed"
      ],
      [
        "Public state-court docket (mirror)",
        "https://trellis.law/case/25025/2684cv02778/sutherland-mark-et-al-vs-sunrun-inc-et-al"
      ]
    ],
    "related": null
  },
  {
    "id": "case-massachusetts-2677cv00744-b",
    "name": "Case against Sunrun · 2677CV00744-B",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Essex County",
    "dockets": [
      "2677CV00744-B"
    ],
    "topic": "System production and Chapter 93A",
    "evidence": "Court filing",
    "eventDate": "2026-06-15",
    "summary": "The June 15, 2026 complaint alleges a solar rental agreement in August 2022, zero system production beginning in July 2024, and no notice from system monitoring. It alleges Sunrun said the problem was resolved in November 2024, but the system was not fixed and repair outreach did not resume until October 2025. It cites an April 2025 Chapter 93A demand and seeks rescission and removal. The linked filing is available as text; the allegations have not been adjudicated.",
    "sources": [
      [
        "June 15 filed complaint, paragraphs 12–31 and 68–69 (court-document mirror)",
        "https://trellis.law/doc/285401024/complaint-electronically-filed"
      ]
    ],
    "related": null
  },
  {
    "id": "usaa-v-sunrun",
    "name": "USAA v. Sunrun (subrogation)",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Worcester County",
    "dockets": [
      "2685CV00794"
    ],
    "topic": "Roof leakage and property claims",
    "evidence": "Court filing",
    "eventDate": "2026-05-20",
    "summary": "An insurer’s May 20, 2026 subrogation complaint alleges a July 30, 2025 solar installation was followed the next day by a leak during rain. The insurer states it paid $61,939.45 on the property claim. The payment amount comes from the complaint. No finding of liability has been verified.",
    "sources": [
      [
        "May 20 original civil complaint, paragraphs 5–14 (court-document mirror)",
        "https://trellis.law/doc/283511336/original-civil-complaint-filed"
      ]
    ],
    "related": null
  },
  {
    "id": "brazilian-worker-center-v-sunrun",
    "name": "Brazilian Worker Center et al. v. Sunrun",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Suffolk County",
    "dockets": [
      "2684CV00256"
    ],
    "topic": "Employment and sales-representative oversight",
    "evidence": "Court filing",
    "eventDate": "2026-01-27",
    "summary": "The January 27, 2026 complaint alleges that door-to-door sales representatives were classified as independent contractors despite required training, quotas and oversight. The plaintiffs seek workers’ compensation premiums and benefits under Massachusetts Chapter 152, §25C(11). This labor dispute concerns sales oversight, not a consumer-liability finding. The linked filing is a court-document text mirror; no merits ruling has been verified.",
    "sources": [
      [
        "January 27 filed complaint, paragraphs 12–20 (court-document mirror)",
        "https://trellis.law/doc/273556869/complaint-electronically-filed"
      ]
    ],
    "related": null
  },
  {
    "id": "case-new-jersey-bur-l-002649-26",
    "name": "Case against Sunrun Inc. and Sunrun Installation Services · BUR-L-002649-26",
    "state": "New Jersey",
    "court": "Superior Court of New Jersey, Burlington County, Law Division",
    "dockets": [
      "BUR-L-002649-26"
    ],
    "topic": "Filing under review",
    "evidence": "Docket reference",
    "eventDate": "2026-11-10",
    "summary": "Verification pending. Our earlier record cites a November 10, 2026 complaint in Burlington County. We could not independently confirm the filing or check its text. Use the docket number above to search New Jersey’s civil case records.",
    "sources": [
      [
        "Complaint reference under review (registration may be required)",
        "https://trellis.law/doc/294668208/complaint-with-jury-demand-for-bur-l-002649-26-submitted-by-rivers-noel-rivers-law-firm-llc-on-behalf-leon-wojciechowski-against-sunrun-inc-sunrun-installation-services-inc-xyz-corporation-1-10-john-doe-1-10-1-complaint-with-jury-demand"
      ]
    ],
    "related": null
  },
  {
    "id": "case-texas-26-dcv-340616",
    "name": "Case against Sunrun Installation Services and Bravo Zulu Solar · 26-DCV-340616",
    "state": "Texas",
    "court": "434th District Court, Fort Bend County",
    "dockets": [
      "26-DCV-340616"
    ],
    "topic": "Roof penetration, leaks and warranty",
    "evidence": "Court filing",
    "eventDate": "2026-02-19",
    "summary": "The February 19, 2026 petition alleges a roof-penetration warranty, recurring leaks and decking damage. It cites alleged internal findings that flashings had been used as replacement tiles rather than properly installed components, and concerns about a possible void of an output guarantee. The plaintiff alleges release conditions on repairs and seeks remediation, removal and refund. The linked 158-page filing is available as text; no factual determination has been verified.",
    "sources": [
      [
        "February 19 original petition, pages 2–4 (court-document mirror)",
        "https://trellis.law/doc/275393171/plaintiff-s-original-complaint-petition-index-1"
      ]
    ],
    "related": null
  },
  {
    "id": "case-california-tcn-964622",
    "name": "Case against Sunrun Inc. · Trellis TCN-964622",
    "state": "California",
    "court": "California Superior Court, San Diego County",
    "dockets": [],
    "caseReference": "Trellis record TCN-964622 (official court docket number not verified)",
    "topic": "Disputed signatures and revised solar agreement",
    "evidence": "Court filing",
    "eventDate": "2026-09-14",
    "summary": "The September 14, 2026 complaint alleges forgery of a December 2025 agreement and January 2026 revised agreement (CAP), and denies authorizing the signer email. Two attached audit trails reportedly use the same disputed email address and IP address. That match does not authenticate the signer. The 81-page complaint is available as text in the linked mirror; the provider’s provisional reference is not an official docket number, and no court finding has been verified.",
    "sources": [
      [
        "September 14 complaint, paragraphs 17–23 and attached audit trails (court-document mirror)",
        "https://trellis.law/doc/290591965/complaint-unlimited"
      ],
      [
        "Public case record (Trellis provisional reference)",
        "https://trellis.law/case/tcn-964622/amalia-hernandez-vs-sunrun-inc"
      ]
    ],
    "related": null
  },
  {
    "id": "case-texas-4-25-cv-02848",
    "name": "Case against Sunrun Inc. · 4:25-cv-02848",
    "state": "Texas",
    "court": "U.S. District Court, Southern District of Texas",
    "dockets": [
      "4:25-cv-02848",
      "25-DCV-329333"
    ],
    "topic": "UCC filing, resale and arbitration",
    "evidence": "Court order",
    "eventDate": "2025-07-08",
    "summary": "The underlying May 6, 2025 Fort Bend County petition alleged a UCC filing after the buyer purchased the property prevented resale. The buyer alleged a demand for release on April 22 and sought quiet-title and declaratory relief and asserted slander of title. Sunrun’s June 16 answer sought arbitration. The case was removed June 18 and dismissed without prejudice on July 8 (ECF 5) following a notice; there was no merits determination.",
    "sources": [
      [
        "July 8 dismissal order, ECF 5 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txsd.2014682/gov.uscourts.txsd.2014682.5.0.pdf"
      ],
      [
        "State-court petition, ECF 1-2 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txsd.2014682/gov.uscourts.txsd.2014682.1.2_1.pdf"
      ],
      [
        "Sunrun’s answer, ECF 1-3 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txsd.2014682/gov.uscourts.txsd.2014682.1.3.pdf"
      ],
      [
        "CourtListener federal docket",
        "https://www.courtlistener.com/docket/70578462/correa-v-sunrun-inc/"
      ]
    ],
    "related": null
  },
  {
    "id": "case-texas-4-24-cv-04796",
    "name": "Case against Sunrun Inc. d/b/a Solar America · 4:24-cv-04796",
    "state": "Texas",
    "court": "U.S. District Court, Southern District of Texas",
    "dockets": [
      "4:24-cv-04796"
    ],
    "topic": "Telemarketing and consent",
    "evidence": "Court filing",
    "eventDate": "2026-09-29",
    "summary": "The December 6, 2024 complaint alleges eleven prerecorded solicitation calls from April 11–16, denies requesting solar information, and asserts TCPA and Texas telephone-solicitation registration claims. It alleges the calls arrived despite do-not-call registration. The September 29, 2026 docket mirror reports that a dismissal motion was denied without prejudice to renewal after limited class discovery (ECF 44); the docket entry is not a merits determination.",
    "sources": [
      [
        "Filed 17-page complaint, ECF 1 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txsd.1983574/gov.uscourts.txsd.1983574.1.0.pdf"
      ],
      [
        "September 29 ECF 44 docket listing (mirror)",
        "https://www.docketbird.com/court-cases/Wilson-v-Sunrun-Inc-d-b-a-Solar-America/txsd-4:2024-cv-04796"
      ],
      [
        "CourtListener federal docket",
        "https://www.courtlistener.com/docket/69444192/wilson-v-sunrun-inc-dba-solar-america/"
      ]
    ],
    "related": null
  },
  {
    "id": "ca-cslb-n2026-142",
    "name": "CSLB legal referrals: Sunrun Installation Services",
    "state": "California",
    "court": "California Contractors State License Board",
    "dockets": [],
    "topic": "Consumer complaints and oversight",
    "evidence": "Official agency record",
    "eventDate": "2026-09-24",
    "summary": "The CSLB public disclosure for license 750184 lists three complaints referred to legal action under one agency case, N 2026 142: SF 2025 513 on August 27 and SF 2025 8925 and NA 2025 4611 on September 24, 2026. Their official detail pages list alleged departures from trade standards, salesperson and contract violations, and other probable violations. NA 2025 4611 also lists a Penal Code §368 descriptor; no criminal charge or conviction has been verified. The dates are status dates. These linked disclosures record allegations and referral, not liability determinations, and do not establish any license revocation.",
    "sources": [
      [
        "CSLB license 750184 complaint disclosures",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintDisclosure.aspx?LicType=LIC&LicNum=750184"
      ],
      [
        "SF 2025 513 official alleged violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=S&District=F&FiscalYear=2025&SeqNbr=513&ActionCde=CRRD&StatusDt=08/27/2026&Status=REFERRED%20TO%20LEGAL%20ACTION&LicName=SUNRUN&CaseRegion=N&CaseFiscalYear=2026&CaseSeqNbr=2026"
      ],
      [
        "SF 2025 8925 official alleged violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=S&District=F&FiscalYear=2025&SeqNbr=8925&ActionCde=CRRD&StatusDt=09/24/2026&Status=REFERRED%20TO%20LEGAL%20ACTION&LicName=SUNRUN&CaseRegion=N&CaseFiscalYear=2026&CaseSeqNbr=2026"
      ],
      [
        "NA 2025 4611 official alleged violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=N&District=A&FiscalYear=2025&SeqNbr=4611&ActionCde=CRRD&StatusDt=09/24/2026&Status=REFERRED%20TO%20LEGAL%20ACTION&LicName=SUNRUN&CaseRegion=N&CaseFiscalYear=2026&CaseSeqNbr=2026"
      ]
    ],
    "attachments": [
      "SF 2025 513 — 08/27/2026 — §7109(a) trade standards",
      "SF 2025 8925 — 09/24/2026 — §§7109(a) trade standards, 7110 building laws, 7116 willful or fraudulent act, 7119 lack of reasonable diligence, 7159(d) no written contract before work began, 7113 exceeded contract amount",
      "NA 2025 4611 — 09/24/2026 — Penal Code §368 elder abuse descriptor; B&P §§7155.5 salesperson responsibility, 7153 registration, 7114.2 misuse contractor license, 7109(a) trade standards, 7110 law, 7109(b) departure from plans or specifications"
    ],
    "related": null
  },
  {
    "id": "ca-cslb-2026-admonishments",
    "name": "CSLB letters of admonishment: Sunrun 2026",
    "state": "California",
    "court": "California Contractors State License Board",
    "dockets": [],
    "topic": "Consumer complaints and oversight",
    "evidence": "Official agency record",
    "eventDate": "2026-08-25",
    "summary": "CSLB’s public disclosures show five complaints with the status “letter of admonishment issued” in 2026: four for Sunrun Installation Services license 750184 and one for Sunrun Inc. license 969975. Their linked official details list alleged violations involving misrepresentation, licensing and registration, work without a permit, contract language and payments beyond the work completed. The dates identify the CSLB status; the actual signed letters, underlying facts and merits have not been independently verified.",
    "sources": [
      [
        "CSLB license 750184 complaint disclosures",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintDisclosure.aspx?LicType=LIC&LicNum=750184"
      ],
      [
        "CSLB license 969975 complaint disclosures",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintDisclosure.aspx?LicType=LIC&LicNum=969975"
      ],
      [
        "SF 2025 8709 official listed violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=S&District=F&FiscalYear=2025&SeqNbr=8709&ActionCde=CADI&StatusDt=03/30/2026&Status=LETTER%20OF%20ADMONISHMENT%20ISSUED&LicName=SUNRUN&CaseRegion=&CaseFiscalYear=0&CaseSeqNbr=0"
      ],
      [
        "SF 2025 13892 official listed violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=S&District=F&FiscalYear=2025&SeqNbr=13892&ActionCde=CAD2&StatusDt=06/23/2026&Status=LETTER%20OF%20ADMONISHMENT%20ISSUED&LicName=SUNRUN&CaseRegion=&CaseFiscalYear=0&CaseSeqNbr=0"
      ],
      [
        "NA 2025 13584 official listed violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=N&District=A&FiscalYear=2025&SeqNbr=13584&ActionCde=CADI&StatusDt=06/23/2026&Status=LETTER%20OF%20ADMONISHMENT%20ISSUED&LicName=SUNRUN&CaseRegion=&CaseFiscalYear=0&CaseSeqNbr=0"
      ],
      [
        "NA 2025 11739 official listed violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Region=N&District=A&FiscalYear=2025&SeqNbr=11739&ActionCde=CADI&StatusDt=07/28/2026&Status=LETTER%20OF%20ADMONISHMENT%20ISSUED&LicName=SUNRUN&CaseRegion=&CaseFiscalYear=0&CaseSeqNbr=0"
      ],
      [
        "NA 2025 15673 official listed violations and status",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Region=N&District=A&FiscalYear=2025&SeqNbr=15673&ActionCde=CADI&StatusDt=08/25/2026&Status=LETTER%20OF%20ADMONISHMENT%20ISSUED&LicName=SUNRUN+INC&CaseRegion=&CaseFiscalYear=0&CaseSeqNbr=0"
      ]
    ],
    "attachments": [
      "SF 2025 8709 — 03/30/2026 — 750184 §§7109(a) trade standards, 7153 no HIS registration, 7154(d) employed nonregistered salesperson, 7161(b) misrepresentation to obtain contract, 7114(a) aided nonlicensee",
      "SF 2025 13892 — 06/23/2026 — 750184 §7169(d) contract different language than presentation",
      "NA 2025 13584 — 06/23/2026 — 750184 §7159.5(a)(5) more money than work completed",
      "NA 2025 11739 — 07/28/2026 — 750184 §7110 no permit",
      "NA 2025 15673 — 08/25/2026 — 969975 §7161(b) misrepresentation to obtain contract"
    ],
    "related": null
  },
  {
    "id": "ca-cslb-historical-citations",
    "name": "CSLB citations: Sunrun contractor licenses",
    "state": "California",
    "court": "California Contractors State License Board",
    "dockets": [],
    "topic": "Consumer complaints and oversight",
    "evidence": "Official agency record",
    "eventDate": "2026-02-20",
    "summary": "CSLB’s two license disclosures list 15 distinct historical citations in 18 license entries. The three shared citation identifiers, 2-2024-001659, 2-2023-001730 and 2-2022-001183, appear completed on license 750184 but pending on license 969975; they are counted once each, and the reason for the different statuses is not established here. Historical citation descriptions include contract-document fraud (2-2017-002803, also written 2-2017-2803), misrepresentation, unregistered salesperson activity, qualifier oversight, no permit and non-licensee work. The dates are portal status dates, not necessarily dates of issue. These official disclosures are not the underlying signed citation documents.",
    "sources": [
      [
        "CSLB license 750184 citation disclosures",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintDisclosure.aspx?LicType=LIC&LicNum=750184"
      ],
      [
        "CSLB license 969975 citation disclosures",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/ComplaintDisclosure.aspx?LicType=LIC&LicNum=969975"
      ],
      [
        "2-2024-001659 • 750184 • COMPLETED status 02/20/2026",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2024&SeqNbr=1659&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=02/20/2026"
      ],
      [
        "2-2024-001659 • 969975 • PENDING status 12/17/2024",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2024&SeqNbr=1659&ActionCde=P&Status=PENDING&LicName=SUNRUN+INC&StatusDt=12/17/2024"
      ],
      [
        "2-2023-001730 • 750184 • COMPLETED status 01/30/2024",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2023&SeqNbr=1730&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/30/2024"
      ],
      [
        "2-2023-001730 • 969975 • PENDING status 01/25/2024",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2023&SeqNbr=1730&ActionCde=P&Status=PENDING&LicName=SUNRUN+INC&StatusDt=01/25/2024"
      ],
      [
        "2-2022-001183 • 750184 • COMPLETED status 01/10/2023",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2022&SeqNbr=1183&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/10/2023"
      ],
      [
        "2-2022-001183 • 969975 • PENDING status 08/24/2022",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2022&SeqNbr=1183&ActionCde=P&Status=PENDING&LicName=SUNRUN+INC&StatusDt=08/24/2022"
      ],
      [
        "2-2021-001653 • 750184 • COMPLETED status 01/14/2022",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2021&SeqNbr=1653&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/14/2022"
      ],
      [
        "2-2021-001652 • 750184 • COMPLETED status 01/14/2022",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2021&SeqNbr=1652&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/14/2022"
      ],
      [
        "2-2021-001651 • 750184 • COMPLETED status 01/14/2022",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2021&SeqNbr=1651&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/14/2022"
      ],
      [
        "2-2021-001630 • 750184 • COMPLETED status 02/09/2022",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2021&SeqNbr=1630&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=02/09/2022"
      ],
      [
        "2-2019-002121 • 750184 • COMPLETED status 05/28/2020",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2019&SeqNbr=2121&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=05/28/2020"
      ],
      [
        "2-2019-001297 • 750184 • COMPLETED status 09/27/2019",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2019&SeqNbr=1297&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=09/27/2019"
      ],
      [
        "2-2017-003092 • 750184 • COMPLETED status 01/22/2019",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2017&SeqNbr=3092&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=01/22/2019"
      ],
      [
        "2-2013-001328 • 750184 • COMPLETED status 09/16/2013",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=750184&LmfPre=&Class=2&FiscalYear=2013&SeqNbr=1328&ActionCde=C&Status=COMPLETED&LicName=SUNRUN&StatusDt=09/16/2013"
      ],
      [
        "2-2020-001395 • 969975 • COMPLETED status 11/10/2020",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2020&SeqNbr=1395&ActionCde=C&Status=COMPLETED&LicName=SUNRUN+INC&StatusDt=11/10/2020"
      ],
      [
        "2-2018-001890 • 969975 • COMPLETED status 11/25/2019",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2018&SeqNbr=1890&ActionCde=C&Status=COMPLETED&LicName=SUNRUN+INC&StatusDt=11/25/2019"
      ],
      [
        "2-2017-002814 • 969975 • COMPLETED status 10/18/2019",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2017&SeqNbr=2814&ActionCde=C&Status=COMPLETED&LicName=SUNRUN+INC&StatusDt=10/18/2019"
      ],
      [
        "2-2017-002803 • 969975 • COMPLETED status 11/25/2019",
        "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CitationViolationDisclosure.aspx?LicType=LIC&LicNum=969975&LmfPre=&Class=2&FiscalYear=2017&SeqNbr=2803&ActionCde=C&Status=COMPLETED&LicName=SUNRUN+INC&StatusDt=11/25/2019"
      ]
    ],
    "attachments": [
      "2-2024-001659 — §7118 non-licensee — 750184 completed status 02/20/2026; 969975 pending status 12/17/2024",
      "2-2023-001730 — §7029.6 vehicle display — 750184 completed status 01/30/2024; 969975 pending status 01/25/2024",
      "2-2022-001183 — §7029.6 vehicle display — 750184 completed status 01/10/2023; 969975 pending status 08/24/2022",
      "2-2021-001653 — §7083 license changes — 750184 completed status 01/14/2022",
      "2-2021-001652 — §7154(c) salesperson reporting — 750184 completed status 01/14/2022",
      "2-2021-001651 — §7110 no permit — 750184 completed status 01/14/2022",
      "2-2021-001630 — §7068.1 qualifier oversight — 750184 completed status 02/09/2022",
      "2-2019-002121 — §7029.6 vehicle display — 750184 completed status 05/28/2020",
      "2-2019-001297 — §7154(c) salesperson reporting — 750184 completed status 09/27/2019",
      "2-2017-003092 — §§7029.6, 7030.5 no license number on ads or contracts — 750184 completed status 01/22/2019",
      "2-2013-001328 — §§7030.5, 7029.6 license number and vehicle display — 750184 completed status 09/16/2013",
      "2-2020-001395 — §§7068.1 qualifier oversight, 7154(d) unregistered salesperson, 7159(d)(2), (3), (10)(C), (11)(B) contract requirements — 969975 completed status 11/10/2020",
      "2-2018-001890 — §§7154(d) unregistered salesperson, 7157(a) kickback to enter contract, 7159(d)(3), (10)(B), (10)(C), (11)(B), (11)(A) — 969975 completed status 11/25/2019",
      "2-2017-002814 — §§7029.1 unlicensed JV, 7083, 7154(d), 7159(d)(2), 7161(b) misrepresentation, 7159(d)(3), (8)(C), (10)(C), (11)(B) — 969975 completed status 10/18/2019",
      "2-2017-002803 — §§7083, 7154(d), 7159, 7161(c) fraud involving contract document, 7159(d)(2), (3), (8)(C), (10)(C), (11)(B) — 969975 completed status 11/25/2019"
    ],
    "related": null
  },
  {
    "id": "case-washington-3-25-cv-05310",
    "name": "Case against Bright Solar Marketing LLC (Sunrun originally named) · 3:25-cv-05310",
    "state": "Washington",
    "court": "U.S. District Court, Western District of Washington",
    "dockets": [
      "3:25-cv-05310"
    ],
    "topic": "Telemarketing and consent",
    "evidence": "Court order",
    "eventDate": "2026-03-17",
    "summary": "This action was removed April 11, 2025 and originally named Sunrun and Clean Energy Experts. July 1 amended allegations concerned misleading consent through solar marketing. The October 9, 2025 order (ECF 32) records Sunrun and Clean Energy Experts’ voluntary dismissal on August 25 (ECF 24) and dismisses the Bright Solar Marketing complaint without prejudice for group pleading. The March 17, 2026 order concerns other defendants only. Neither order made a finding against Sunrun.",
    "sources": [
      [
        "October 9 order, ECF 32, pages 2 and 4–8 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.wawd.346945/gov.uscourts.wawd.346945.32.0.pdf"
      ],
      [
        "March 17 order concerning other defendants, ECF 40 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.wawd.346945/gov.uscourts.wawd.346945.40.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-illinois-1-24-cv-02798",
    "name": "Case against Sunrun · 1:24-cv-02798",
    "state": "Illinois",
    "court": "U.S. District Court, Northern District of Illinois",
    "dockets": [
      "1:24-cv-02798"
    ],
    "topic": "Telemarketing",
    "eventDate": "2024-04-08",
    "evidence": "Court filing",
    "summary": "The complaint alleges more than 100 calls after the plaintiff asked to pause a solar purchasing decision. The docket was closed August 8, 2024; no merits outcome has been verified.",
    "sources": [
      [
        "Original complaint (RECAP PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.ilnd.457358/gov.uscourts.ilnd.457358.1.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-illinois-2-23-cv-02215",
    "name": "Case against Sunrun · 2:23-cv-02215",
    "state": "Illinois",
    "court": "U.S. District Court, Central District of Illinois",
    "dockets": [
      "2:23-cv-02215"
    ],
    "topic": "Telemarketing",
    "eventDate": "2023-09-30",
    "evidence": "Court filing",
    "summary": "The complaint alleges unwanted calls to a number on the Do Not Call registry despite rejection of the offer. The docket was closed April 24, 2024; no merits outcome has been verified.",
    "sources": [
      [
        "Original complaint (RECAP PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.ilcd.90820/gov.uscourts.ilcd.90820.1.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-texas-4-22-cv-00792",
    "name": "Case against Sunrun · 4:22-cv-00792",
    "state": "Texas",
    "court": "U.S. District Court, Eastern District of Texas",
    "dockets": [
      "4:22-cv-00792"
    ],
    "topic": "Telemarketing",
    "eventDate": "2022-09-13",
    "evidence": "Court filing",
    "summary": "The complaint alleges at least 26 unauthorized calls within 30 days. The docket was closed November 10, 2022; no merits outcome has been verified.",
    "sources": [
      [
        "Original complaint (RECAP PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txed.217286/gov.uscourts.txed.217286.1.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "case-texas-4-22-cv-00694",
    "name": "Case against Sunrun · 4:22-cv-00694",
    "state": "Texas",
    "court": "U.S. District Court, Southern District of Texas",
    "dockets": [
      "4:22-cv-00694"
    ],
    "topic": "Telemarketing",
    "eventDate": "2022-03-04",
    "evidence": "Court filing",
    "summary": "The complaint alleges at least 65 unwanted calls between February 2021 and February 2022. The docket was closed April 28, 2022; no merits outcome has been verified.",
    "sources": [
      [
        "Original complaint (RECAP PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.txsd.1862830/gov.uscourts.txsd.1862830.1.0_1.pdf"
      ]
    ],
    "related": null
  }
] satisfies Case[]));

export const courtSortOptions = [
  { value: "newest", label: "Newest court activity" },
  { value: "oldest", label: "Oldest court activity" },
  { value: "added", label: "Recently added" },
  { value: "az", label: "Case name (A–Z)" },
] as const;

const addedById = new Map(Object.entries(additions).flatMap(([timestamp, ids]) =>
  ids.map(id => [id, timestamp] as const)
));
const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
function byName(a: Case, b: Case) {
  return collator.compare(a.name, b.name) || a.id.localeCompare(b.id);
}

function byActivity(a: Case, b: Case, oldest = false) {
  if (!a.eventDate || !b.eventDate) {
    return Number(!a.eventDate) - Number(!b.eventDate) || byName(a, b);
  }
  return (oldest ? 1 : -1) * a.eventDate.localeCompare(b.eventDate) || byName(a, b);
}

type Exhibit = { document: number; page: number };
type CourtReview = {
  group: string;
  findings?: string[];
  detail?: string;
  contract?: Exhibit;
  notice?: Exhibit & { electricityCents: number; makeWholeCents: number };
  sources?: string[][];
};
const reviewById: Record<string,CourtReview> = reviewData;
export const courtRecords = [...reviewed, ...corpus as Case[], ...northeast as Case[]].map(record => {
  const addedAt = addedById.get(record.id);
  if (!addedAt) throw new Error("Missing index publication date for " + record.id);
  const review = reviewById[record.id];
  if (!review) throw new Error("Missing review group for " + record.id);
  const additions = (review.sources ?? []).map(([label,url,...rest]): [string,string] => {
    if (!label || !url || rest.length) throw new Error("Invalid review source for " + record.id);
    return [label,url];
  });
  return {
    ...record, addedAt, group: review.group, findings: review.findings ?? [],
    reviewDetail: review.detail, contract: review.contract, notice: review.notice,
    sources: [...record.sources, ...additions],
  };
}).sort(byActivity);

export const reviewPagePath = courtRecordsPath + "?page=2";
export const firstPageCount = 5;
export function recordHref(record: (typeof courtRecords)[number]) {
  return (courtRecords.indexOf(record) < firstPageCount ? courtRecordsPath : reviewPagePath) + "#" + record.id;
}

const courtCases = courtRecords.filter(record => record.dockets.length > 0 || Boolean(record.caseReference));
export const courtRecordStats = {
  indexedRecords: courtRecords.length,
  courtCaseEntries: courtCases.length,
  historicalVivint: courtCases.filter(record => record.historicalVivint).length,
  regulatoryTopics: courtRecords.filter(record => !record.dockets.length && !record.caseReference && (record.evidence === "Official agency record" || record.evidence === "Regulatory archive summary")).length,
  advertisingReviews: courtRecords.filter(record => record.evidence === "Advertising self-regulation").length,
  jurisdictions: new Set(courtRecords.map(record => record.state).filter(state => state !== "Nationwide")).size,
};

const fold = (value: string) => value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
export function filterCourtRecords({q="",state="",topic="",evidence="",group="",finding="",sort="newest"}: {q?:string;state?:string;topic?:string;evidence?:string;group?:string;finding?:string;sort?:string}) {
  const terms = q.trim().slice(0,120).split(/\s+/).map(fold).filter(Boolean);
  // When a full docket is supplied, omit other cases that merely cite it.
  const docket = terms.join("");
  const exactDocket = docket && courtRecords.some(r => r.dockets.some(value => fold(value) === docket));
  const matches = courtRecords.filter(r => {
    if (exactDocket && !r.dockets.some(value => fold(value) === docket)) return false;
    // Keep party clarifications outside the search text so a Sunrun query excludes historical cases.
    const fields = [
      r.historicalVivint ? "Historical Vivint Solar" : r.vivintOnly ? "Vivint Solar" : "Sunrun",
      r.name, r.state, r.court, r.topic, r.evidence, r.summary, r.group, ...r.findings, r.reviewDetail,
      r.contract?.document, r.notice?.document,
      r.filedDate, r.eventDate, r.eventLabel, r.collection?.appearance, ...(r.priorNoticeDates ?? []),
      r.caseReference, r.sourceExcerpt?.text, ...(r.attachments ?? []),
      ...(r.evidenceNotes ?? []), ...(r.listedFilings ?? []),
      ...(r.filings ?? []).map(([label]) => label),
      ...r.sources.map(([label]) => label), ...r.dockets,
    ].filter(value => value !== undefined && value !== null).map(String);
    // Match the acronym as a word, not across words like “an ad”.
    if (terms.includes("nad") && !/\bNAD\b/i.test(fields.join(" "))) return false;
    // Preserve punctuation-insensitive docket matching without joining unrelated fields.
    const haystack = fields.map(fold).join(" ");
    return (!state || state === r.state) && (!topic || topic === r.topic) && (!evidence || evidence === r.evidence) &&
      (!group || group === r.group) && (!finding || r.findings.includes(finding)) && terms.every(t => haystack.includes(t));
  });
  // Stable sorting keeps each publication batch in newest activity order.
  if (sort === "added") return matches.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  if (sort === "oldest") return matches.sort((a, b) => byActivity(a, b, true));
  if (sort === "az") return matches.sort(byName);
  return matches;
}

// Keep this dated review independent of later additions to the national index.
const ctCases = courtRecords.filter(r => r.state === "Connecticut" && r.collection?.reviewedOn === "2026-12-30");
const ctClaims = ctCases.flatMap(r => r.collection ? [r.collection] : []);
const ctJudgments = ctClaims.filter(c => c.judgmentCents !== undefined);
const ctDefaults = ctClaims.filter(c => c.defaultOrders.length > 0);
const ctNoAppearance = ctJudgments.filter(c => c.outcome === "Damages hearing" &&
  c.defaultOrders.at(-1)?.ground === "Failure to appear");
const sumClaims = (rows: typeof ctClaims) => rows.reduce((sum,c) => sum + c.claimCents, 0);
const sumJudgments = (rows: typeof ctClaims) => rows.reduce((sum,c) => sum + (c.judgmentCents ?? 0), 0);
const liens = ctCases.flatMap(record => {
  const lien = record.collection?.reportedLien;
  if (!lien) return [];
  const foreclosure = courtRecords.find(r => r.id === lien.foreclosureId);
  const source = foreclosure?.sources.find(([,url]) => url.endsWith("DocumentNo=" + lien.document));
  if (!foreclosure || !source || !record.eventDate) throw new Error("Incomplete lien reference for " + record.id);
  return [{
    ...lien, record, foreclosure, complaintUrl: source[1] + "#page=" + lien.page,
    days: (Date.parse(lien.recorded) - Date.parse(record.eventDate)) / 86400000,
  }];
}).sort((a,b) => a.days - b.days);

export const ctCollectionReview = {
  cases: ctClaims.length,
  claims: sumClaims(ctClaims),
  matched: ctJudgments.length,
  matchedClaims: sumClaims(ctJudgments),
  judgments: sumJudgments(ctJudgments),
  byAgreement: ctJudgments.filter(c => c.outcome === "Stipulated").length,
  afterDefault: ctJudgments.filter(c => c.outcome === "Damages hearing").length,
  noAppearanceJudgments: ctNoAppearance.length,
  noAppearanceCents: sumJudgments(ctNoAppearance),
  defaults: ctDefaults.length,
  closedAfterDefault: ctDefaults.filter(c => ["Withdrawn","Nonsuit","Dismissed"].includes(c.outcome)).length,
  appearance: (["Non-appearing","Self-represented","Attorney listed"] as const).map(label => ({
    label, count: ctClaims.filter(c => c.appearance === label).length,
  })),
  liens,
  lienCents: liens.reduce((sum, l) => sum + l.amountCents, 0),
};
