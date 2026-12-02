import corpus from "./sunrun-court-corpus.json" with { type: "json" };

export const courtRecordsPath = "/cases/sunrun-court-records";
export const courtRecordsTitle = "Sunrun Legal Record: Search Cases and Complaints";
export const courtRecordsDescription = "Search Sunrun court cases, dockets and regulatory complaints by state, keyword, record type or docket number.";
export const courtRecordsUpdated = "2026-12-01";

type Case = { id: string; name: string; state: string; court: string; dockets: string[]; topic: string; evidence: "Court order" | "Official agency record" | "Court filing" | "Docket only" | "Docket reference" | "Regulatory archive summary"; eventDate: string | null; summary: string; sources: [string,string][]; related: string | null };
const reviewed: Case[] = [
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
    "summary": "Connecticut announced settlements with Sunrun and several other defendants without admissions of liability. The attorney general said Bright Planet Solar was not part of those settlements and remained pending at the time.",
    "sources": [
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
    "summary": "The customer disputed an electronic signature. The judge denied Sunrun’s first motion to compel arbitration without prejudice and ordered limited discovery. The court did not decide the underlying claims. The state number identifies the same dispute before removal.",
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
    "related": "/research/sunrun-new-jersey-complaints-lawsuits"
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

export const courtRecords: Case[] = [...reviewed, ...corpus as Case[]];

const fold = (value: string) => value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
export function filterCourtRecords({q="",state="",topic="",evidence=""}: {q?:string;state?:string;topic?:string;evidence?:string}) {
  const terms = q.trim().slice(0,120).split(/\s+/).map(fold).filter(Boolean);
  return courtRecords.filter(r => {
    const haystack = fold(["Sunrun",r.name,r.state,r.court,r.topic,r.evidence,r.summary,...r.dockets].join(" "));
    return (!state || state === r.state) && (!topic || topic === r.topic) && (!evidence || evidence === r.evidence) && terms.every(t => haystack.includes(t));
  });
}
