import corpus from "./sunrun-court-corpus.json" with { type: "json" };

export const courtRecordsPath = "/cases/sunrun-court-records";
export const courtRecordsTitle = "Search Sunrun Court Records by Case, State or Issue";
export const courtRecordsDescription = "Search Sunrun lawsuits, court filings and regulatory records. Find complaints, motions, court orders and enforcement actions by case name, docket, state or issue.";
export const courtRecordsUpdated = "2026-12-25";

const diazFootnote = "https://www.govinfo.gov/content/pkg/USCOURTS-njd-1_24-cv-11462/pdf/USCOURTS-njd-1_24-cv-11462-0.pdf#page=4";
const newJerseySignatureReporting = "/research/sunrun-new-jersey-complaints-lawsuits";

type SourceExcerpt = { text: string; label: string; url: string };
type Case = { id: string; name: string; state: string; court: string; dockets: string[]; topic: string; evidence: "Court order" | "Official agency record" | "Court filing" | "Docket only" | "Docket reference" | "Regulatory archive summary" | "Tentative ruling"; eventDate: string | null; summary: string; sources: [string,string][]; related: string | null; attachments?: string[]; sourceExcerpt?: SourceExcerpt };
const reviewed: Case[] = [
  {
    "id": "gol-v-sunrun",
    "name": "Gol v. Sunrun Inc.",
    "state": "California",
    "court": "U.S. District Court, Southern District of California",
    "dockets": [
      "3:26-cv-07036"
    ],
    "topic": "Telemarketing",
    "evidence": "Court filing",
    "eventDate": "2026-12-11",
    "summary": "In a proposed class action filed December 11, 2026, Gol alleges he received three marketing texts despite being on the National Do Not Call Registry. Screenshots on pages 4 and 5 advertise three months of solar for $3 and say California homeowners may qualify for a backup battery at no additional cost. The complaint attributes the messages to Sunrun. The screenshots alone do not establish who sent them.",
    "sources": [
      [
        "Original complaint with text messages, pages 4–5 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.casd.881837/gov.uscourts.casd.881837.1.0.pdf"
      ]
    ],
    "related": null
  },
  {
    "id": "strickland-v-sunrun",
    "name": "Strickland v. Sunrun Inc.",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:23-cv-05034",
      "5:23-cv-05034"
    ],
    "topic": "Telemarketing",
    "evidence": "Court filing",
    "eventDate": "2026-11-19",
    "summary": "Sunrun said Astoria Company supplied a lead from a QuoteWallet form. Sunrun attributed the calls to its former subsidiary Clean Energy Experts LLC (Solar America) and identified Zeus as Solar America’s dialing platform. Strickland denied submitting her information for a solar quote on or about July 8, 2023. The parties’ 2025 discovery responses were filed on November 19, 2026, in a dispute over substituting a plaintiff. These are competing accounts of consent.",
    "attachments": [
      "101-1 • Declaration supporting the sealing request",
      "101-2 • Proposed sealing order",
      "101-3 • Deposition excerpts filed with the sealing request",
      "102-3 • Deposition excerpts filed with the opposition",
      "102-5 • Plea agreement from a separate 2012 proceeding"
    ],
    "sources": [
      [
        "Sunrun’s answers on lead sources and consent, pages 3–6 (PDF)",
        "https://storage.courtlistener.com/recap/gov.uscourts.cand.418865/gov.uscourts.cand.418865.102.2.pdf"
      ],
      [
        "Strickland’s answers to requests for admission, page 2 (PDF)",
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
    "id": "banks-v-sunrun",
    "name": "Banks v. Sunrun Inc.",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:24-cv-07877"
    ],
    "topic": "Telemarketing",
    "evidence": "Court order",
    "eventDate": "2026-12-07",
    "summary": "Sunrun asked for records of settlements involving other telephone marketing claims. Banks objected on confidentiality and burden grounds. On December 7, 2026, Judge Peter H. Kang ordered Banks to search for and produce responsive documents. The order addressed discovery and did not decide whether Sunrun violated the Telephone Consumer Protection Act (TCPA).",
    "attachments": [
      "87-1 • Supplemental responses to document requests",
      "87-2 • Privilege log",
      "88-1 • Responses and objections to document requests"
    ],
    "sources": [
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
    "id": "lombardi-v-sunrun",
    "name": "Lombardi v. Sunrun Installation Services",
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
    "id": "smith-v-sunrun-pinellas",
    "name": "Smith v. Sunrun Installation Services",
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
    "eventDate": "2026-10-23",
    "summary": "Connecticut’s attorney general alleged that salespeople forged signatures and impersonated consumers. Connecticut later announced settlements with Sunrun and several other defendants without admissions of liability. The attorney general said the case against Bright Planet Solar remained pending at the time.",
    "sources": [
      ["2024 Connecticut attorney general's lawsuit announcement", "https://portal.ct.gov/ag/press-releases/2024-press-releases/attorney-general-tong-sues-sunrun"],
      [
        "Connecticut attorney general announcement",
        "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief"
      ]
    ],
    "related": "/cases/connecticut-attorney-general-sunrun-lawsuit"
  },
  {
    "id": "mishler-v-sunrun",
    "name": "Mishler v. Sunrun",
    "state": "Connecticut",
    "court": "Connecticut Superior Court, New Britain",
    "dockets": [
      "HHB-CV25-6096501-S"
    ],
    "topic": "Roofing and contract costs",
    "evidence": "Court order",
    "eventDate": "2026-08-11",
    "summary": "The August 11 order says the parties reported a settlement and takes the pending dates off the calendar. The order does not disclose terms or decide who was responsible for the roof. The linked reporting documents later withdrawals.",
    "sources": [
      [
        "August 11 Connecticut court order (PDF)",
        "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33305031"
      ]
    ],
    "related": "/research/sunrun-mishler-roofing-lawsuit"
  },
  {
    "id": "dow-v-sunrun",
    "name": "Dow v. Sunrun",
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
        "October 2025 federal remand order",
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
    "id": "diaz-v-sunrun",
    "name": "Diaz v. Sunrun",
    "state": "New Jersey",
    "court": "U.S. District Court, District of New Jersey",
    "dockets": [
      "1:24-cv-11462",
      "CAM-L-3134-24"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Court order",
    "eventDate": "2025-07-18",
    "summary": "Diaz alleged that her signature on the solar agreement was forged. Chief Judge Renée Marie Bumb cited Valerio, Pereira, Tighe and Baldassano in her opinion. Bumb denied Sunrun’s first motion to compel arbitration without prejudice and ordered limited discovery into assent.",
    "sourceExcerpt": {
      "text": "In this District alone, Sunrun has been sued on numerous occasions based upon strikingly similar allegations of forged customer signatures.",
      "label": "Judge Bumb’s opinion, page 4, footnote 2 (PDF)",
      "url": diazFootnote
    },
    "sources": [
      [
        "Federal opinion, GovInfo",
        "https://www.govinfo.gov/app/details/USCOURTS-njd-1_24-cv-11462"
      ],
      [
        "Removal entry on federal docket (mirror)",
        "https://dockets.justia.com/docket/new-jersey/njdce/1%3A2024cv11462/560500"
      ]
    ],
    "related": newJerseySignatureReporting
  },
  {
    id: "valerio-v-sunrun",
    name: "Valerio v. Sunrun",
    state: "New Jersey",
    court: "U.S. District Court, District of New Jersey",
    dockets: ["2:25-cv-03099"],
    topic: "Signatures and arbitration",
    evidence: "Docket reference",
    eventDate: "2026-01-08",
    summary: "Judge Bumb cited Valerio in Diaz as a case involving similar allegations of forged customer signatures. The docket records limited discovery on arbitrability and a January 2026 stipulated dismissal with prejudice.",
    sources: [["Federal docket (mirror)", "https://www.pacermonitor.com/public/case/57755177/VALERIO_et_al_v_SUNRUN_INC_et_al"], ["Citation in the Diaz opinion (PDF)", diazFootnote]],
    related: newJerseySignatureReporting,
  },
  {
    id: "pereira-v-sunrun",
    name: "Pereira v. Sunrun",
    state: "New Jersey",
    court: "U.S. District Court, District of New Jersey",
    dockets: ["1:24-cv-06651"],
    topic: "Signature disputes",
    evidence: "Docket reference",
    eventDate: "2025-12-02",
    summary: "Judge Bumb cited Pereira in Diaz as a case involving similar allegations of forged customer signatures. The Pereira docket shows discovery activity and a December 2025 dismissal with prejudice. The docket lists 1:24-cv-06651, while the Diaz opinion prints 06551.",
    sources: [["Federal docket (mirror)", "https://www.pacermonitor.com/public/case/53772193/PEREIRA_v_SUNRUN,_INC_et_al"], ["Citation in the Diaz opinion (PDF)", diazFootnote]],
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
    "id": "slovin-v-sunrun",
    "name": "Slovin v. Sunrun",
    "state": "California",
    "court": "U.S. District Court, Northern District of California",
    "dockets": [
      "4:15-cv-05340"
    ],
    "topic": "Telemarketing",
    "evidence": "Court order",
    "eventDate": "2019-07-19",
    "summary": "The judge entered an amended final approval order and judgment in the telemarketing class settlement. This is a historical record, not notice of an open claim process.",
    "sources": [
      [
        "Amended final approval and judgment (court document)",
        "https://law.justia.com/cases/federal/district-courts/california/candce/4%3A2015cv05340/293131/213/"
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
    "topic": "Docket reference",
    "evidence": "Docket only",
    "eventDate": null,
    "summary": "The public docket names Sunrun as a defendant. This entry does not establish the substance of the allegations, current status, or outcome.",
    "sources": [
      [
        "Federal docket (mirror)",
        "https://dockets.justia.com/docket/massachusetts/madce/1%3A2024cv11112/269822"
      ]
    ],
    "related": null
  }
];

reviewed.push({
  id: "taylor-v-sunrun",
  name: "Taylor v. Sunrun",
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
    id: "lara-v-sunrun", name: "Lara v. Sunrun", state: "Massachusetts",
    court: "Massachusetts Superior Court, Suffolk County", dockets: ["2484-CV-03201"],
    topic: "Signatures and solar billing", evidence: "Court filing", eventDate: "2024-12-10",
    summary: "The complaint alleges that the consumer never signed the solar contract and was billed despite an inoperable system. Co-counsel National Consumer Law Center reports a favorable resolution for the consumer but does not give the terms on its case page.",
    sources: [["Filed complaint (co-counsel copy)", "https://www.nclc.org/wp-content/uploads/2024/12/2024.12.10_Cases_Lara-Complaint.pdf"], ["Co-counsel report of resolution", "https://www.nclc.org/resources/lara-v-sunrun-inc-et-al/"]],
    related: null,
  },
  {
    id: "darko-v-sunrun", name: "Darko v. Sunrun Installation Service", state: "New Jersey",
    court: "New Jersey Superior Court, Appellate Division", dockets: ["A-0471-24", "PAS-L-1446-23"],
    topic: "Solar installation and property claims", evidence: "Court order", eventDate: "2026-05-22",
    summary: "In a dispute arising from solar installation, the Appellate Division affirmed summary judgment for Sunrun. The opinion is unpublished and is not binding precedent.",
    sources: [["May 22 appellate opinion (court text, mirror)", "https://law.justia.com/cases/new-jersey/appellate-division-unpublished/2026/a-0471-24.html"]],
    related: null,
  },
  {
    id: "langevin-v-sunrun", name: "Langevin v. Sunrun", state: "Connecticut",
    court: "Connecticut Superior Court, Tolland", dockets: ["TTD-CV25-6032106-S"],
    topic: "Solar installation and arbitration", evidence: "Court filing", eventDate: "2026-10-16",
    summary: "A withdrawal signed October 16 states the plaintiffs withdrew the action as to all defendants without costs. The filing gives no reason for the withdrawal or terms of any agreement.",
    sources: [["Withdrawal of action (Connecticut court filing)", "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33808728"]],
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
    "id": "calderon-v-sunrun",
    "name": "Calderon v. Sunrun Installation Services",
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
    "id": "blair-v-sunrun",
    "name": "Blair v. Sunrun Installation Services",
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
    "id": "farahmand-v-sunrun",
    "name": "Farahmand v. Sunrun",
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
    "id": "allstate-nicholson-v-bright-planet-sunrun",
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
    "id": "sierra-lugo-v-sunrun",
    "name": "Sierra Lugo v. Sunrun PR Operations and Máximo Solar",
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
    "id": "sunrun-v-currier",
    "name": "Sunrun v. Currier",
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
    "id": "seals-v-sunrun",
    "name": "Seals v. Sunrun",
    "state": "Maryland",
    "court": "U.S. District Court, District of Maryland",
    "dockets": [
      "8:24-cv-01534"
    ],
    "topic": "Arbitration and waiver",
    "evidence": "Court order",
    "eventDate": "2024-12-05",
    "summary": "The court granted Sunrun’s motion to compel arbitration and stayed the action. Seals accepted that an arbitration agreement existed but argued Sunrun had waived enforcement through litigation. The court rejected waiver; it did not decide the underlying claims. The order was signed December 4 and filed December 5, 2024.",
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
    "id": "summit-v-oppong-sunrun",
    "name": "Summit Solar Solutions v. Oppong and Sunrun",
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
        "Public docket (mirror)",
        "https://trellis.law/case/25027/2385cv00200/summit-solar-solutions-llc-d-b-a-summit-energy-group-vs-oppong-francis-et-al"
      ]
    ],
    "related": null
  },
  {
    "id": "sunrun-v-spencer",
    "name": "Sunrun v. Spencer",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Plymouth County",
    "dockets": [
      "2483CV00914"
    ],
    "topic": "Contract collection and counterclaim",
    "evidence": "Docket reference",
    "eventDate": "2024-12-13",
    "summary": "Sunrun brought this contract action as plaintiff. The docket mirror records Spencer’s counterclaim in December 2024 and Sunrun’s answer and motion to dismiss that counterclaim on December 13. No ruling on the counterclaim has been verified.",
    "sources": [
      [
        "Public docket (mirror)",
        "https://trellis.law/case/25023/2483cv00914/sunrun-inc-f-d-b-a-vivint-solar-developer-llc-vs-alafia-spencer-also-known-as-alafia-rochshell-spencer"
      ]
    ],
    "related": null
  },
  {
    "id": "sunrun-v-marcotte",
    "name": "Sunrun v. Marcotte",
    "state": "Massachusetts",
    "court": "Massachusetts Superior Court, Middlesex County",
    "dockets": [
      "2481CV02611"
    ],
    "topic": "Contract collection",
    "evidence": "Docket reference",
    "eventDate": "2024-12-04",
    "summary": "Sunrun filed this contract action as plaintiff on October 4, 2024. The docket mirror records receipt of Marcotte’s answer on December 4. No judgment or other outcome has been verified.",
    "sources": [
      [
        "Public docket (mirror)",
        "https://trellis.law/case/25017/2481cv02611/sunrun-inc-f-d-b-a-vivint-solar-developer-llc-vs-william-marcotte-also-known-as-william-roland-marcotte"
      ]
    ],
    "related": null
  },
  {
    "id": "sunrun-v-nkuubi",
    "name": "Sunrun v. Nkuubi",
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
    "id": "acuna-v-sunrun",
    "name": "Acuna v. Sunrun Installation Services",
    "state": "California",
    "court": "California Superior Court, Los Angeles County",
    "dockets": [
      "26STCV19004"
    ],
    "topic": "Signatures and arbitration",
    "evidence": "Tentative ruling",
    "eventDate": "2026-11-06",
    "summary": "The reproduced tentative ruling proposes denying Sunrun’s motion to compel arbitration. It describes Acuna’s unrebutted account that he could electronically sign the agreement but could not review its contents, and analyzes fraud in the execution and electronic-record retention. A final order adopting the tentative ruling has not been verified.",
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
  "id": "griffin-v-sunrun-national-grid",
  "name": "Griffin v. Sunrun and National Grid",
  "state": "Massachusetts",
  "court": "Massachusetts Superior Court, Bristol County",
  "dockets": [
    "2673CV00415"
  ],
  "topic": "Consumer protection",
  "evidence": "Docket reference",
  "eventDate": "2026-05-11",
  "summary": "The public docket mirror identifies Sunrun and National Grid as defendants and lists a May 11, 2026 Chapter 93A claim, complaint and notice to the Massachusetts Attorney General. The source was last refreshed May 12, 2026. Later case activity and any ruling have not been verified.",
  "sources": [
    [
      "Public docket and May 11, 2026 entries (mirror)",
      "https://trellis.law/case/25005/2673cv00415/griffin-brendan-vs-sunrun-inc-a-delaware-corporation-et-al"
    ]
  ],
  "related": null
});

export const courtRecords: Case[] = [...reviewed, ...corpus as Case[]];

export const courtRecordStats = {
  indexedRecords: courtRecords.length,
  courtCaseEntries: courtRecords.filter(record => record.dockets.length > 0).length,
  regulatoryTopics: courtRecords.filter(record => record.evidence === "Regulatory archive summary").length,
  jurisdictions: new Set(courtRecords.map(record => record.state)).size,
};

const fold = (value: string) => value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
export function filterCourtRecords({q="",state="",topic="",evidence=""}: {q?:string;state?:string;topic?:string;evidence?:string}) {
  const terms = q.trim().slice(0,120).split(/\s+/).map(fold).filter(Boolean);
  return courtRecords.filter(r => {
    const haystack = fold(["Sunrun",r.name,r.state,r.court,r.topic,r.evidence,r.summary,r.sourceExcerpt?.text,...(r.attachments ?? []),...r.sources.map(([label]) => label),...r.dockets].join(" "));
    return (!state || state === r.state) && (!topic || topic === r.topic) && (!evidence || evidence === r.evidence) && terms.every(t => haystack.includes(t));
  });
}
