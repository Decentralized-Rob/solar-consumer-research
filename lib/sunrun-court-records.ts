import corpus from "./sunrun-court-corpus.json" with { type: "json" };

export const courtRecordsPath = "/cases/sunrun-court-records";
export const courtRecordsTitle = "Sunrun Lawsuits and Court Records";
export const courtRecordsDescription = "Search Sunrun lawsuits, court filings and regulatory complaints involving solar contracts, arbitration, disputed signatures and roof damage. Filter by state or docket.";
export const courtRecordsUpdated = "2026-12-06";

const diazFootnote = "https://www.govinfo.gov/content/pkg/USCOURTS-njd-1_24-cv-11462/pdf/USCOURTS-njd-1_24-cv-11462-0.pdf#page=4";
const newJerseySignatureReporting = "/research/sunrun-new-jersey-complaints-lawsuits";

type SourceExcerpt = { text: string; label: string; url: string };
type Case = { id: string; name: string; state: string; court: string; dockets: string[]; topic: string; evidence: "Court order" | "Official agency record" | "Court filing" | "Docket only" | "Docket reference" | "Regulatory archive summary" | "Tentative ruling"; eventDate: string | null; summary: string; sources: [string,string][]; related: string | null; sourceExcerpt?: SourceExcerpt };
const reviewed: Case[] = [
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

export const courtRecords: Case[] = [...reviewed, ...corpus as Case[]];

const fold = (value: string) => value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
export function filterCourtRecords({q="",state="",topic="",evidence=""}: {q?:string;state?:string;topic?:string;evidence?:string}) {
  const terms = q.trim().slice(0,120).split(/\s+/).map(fold).filter(Boolean);
  return courtRecords.filter(r => {
    const haystack = fold(["Sunrun",r.name,r.state,r.court,r.topic,r.evidence,r.summary,r.sourceExcerpt?.text,...r.dockets].join(" "));
    return (!state || state === r.state) && (!topic || topic === r.topic) && (!evidence || evidence === r.evidence) && terms.every(t => haystack.includes(t));
  });
}
