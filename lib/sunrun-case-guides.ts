import { courtRecords } from "./sunrun-court-records";

export const caseGuides = [
  {
    slug: "new-jersey",
    label: "New Jersey signature disputes",
    title: "Sunrun Lawsuits in New Jersey | Disputed signatures",
    heading: "New Jersey Sunrun lawsuits and signature disputes",
    description: "Compare five federal signature disputes and a separate state complaint. Check the docket number that differs from the printed arbitration opinion.",
    question: "Which docket number should I search?",
    detail: "Search the federal docket using 1:24-cv-06651. The opinion in 1:24-cv-11462 prints 06551. Its state case number begins with CAM. Use 1:24-cv-11462 for the federal opinion.",
    context: "Start with page 4 of the opinion in 1:24-cv-11462 for the connection between these cases. The judge’s reference to similar allegations does not establish that anyone forged a signature. BUR-L-000722-23 is a separate state complaint that the judge did not cite.",
    ids: ["case-new-jersey-1-24-cv-11462", "case-new-jersey-2-25-cv-03099", "case-new-jersey-1-24-cv-06651", "sf-c27", "sf-c28", "case-new-jersey-bur-l-000722-23"],
  },
  {
    slug: "vivint",
    label: "Vivint and Sunrun cases",
    title: "Vivint and Sunrun Lawsuits | Solar Agreements and Court Orders",
    heading: "Which Vivint and Sunrun lawsuit are you looking for?",
    description: "Find the Arizona consumer agreement, the Utah commercial order and federal records on disputed solar contracts, credit checks and signatures.",
    question: "Where can homeowners find the consumer agreement?",
    detail: "Look for the Arizona case numbered CV2025-017541. The state brought that case against Sunrun and Vivint Solar. The Arizona attorney general links the consumer instructions to that agreement.",
    context: "The Utah docket starts with 2:24-cv-00034. Vivint brought that case against Sunrun. Document 174 addresses a request for a preliminary injunction in a commercial dispute. 1:24-cv-01668 and 1:21-cv-00138 name Sunrun as a defendant. In Massachusetts, 1:16-cv-10517 and 1:17-cv-12343 concern the same reported explosion. The first is the residents’ case. The second is the insurer’s case against Vivint Solar and the electrical permit holder.",
    ids: [
      "arizona-v-sunrun", "vivint-v-sunrun", "case-maryland-1-24-cv-01668", "case-new-mexico-1-21-cv-00138",
      "california-vivint-solar-settlement", "new-mexico-v-vivint-solar",
      "new-york-vivint-solar-assurance", "new-jersey-vivint-solar-consent-order",
      "sf-c27", "sf-c31", "case-new-jersey-1-18-cv-12356", "case-new-jersey-1-16-cv-09446", "case-new-jersey-1-18-cv-00849",
      "case-florida-8-18-cv-02838", "case-california-3-17-cv-01429", "case-maryland-1-19-cv-00954",
      "case-california-3-19-cv-07918", "crumrine-v-vivint-solar",
      "case-massachusetts-1-16-cv-10517",
      "case-massachusetts-1-17-cv-12343",
      "case-massachusetts-1-20-cv-11464",
      "case-massachusetts-1-17-cv-10398",
      "case-massachusetts-3-21-cv-11324",
      "case-massachusetts-4-25-cv-40087",
      "case-massachusetts-1-24-cv-12339",
    ],
  },
  {
    slug: "2026",
    label: "2026 filings and court orders",
    title: "Sunrun Lawsuits in 2026 | Court Orders and Case Filings",
    heading: "Sunrun lawsuits with court activity in 2026",
    description: "Read selected 2026 Sunrun filings and orders on marketing texts, roof costs and contract disputes, with docket numbers and links to source documents.",
    question: "Which cases were filed in 2026?",
    detail: "3:26-cv-07036 is a December 2026 complaint about marketing texts. 4:24-cv-07877 began in 2024. Its December 2026 order concerns the exchange of documents. In 4:23-cv-05034, a December 23 motion withdrew earlier denials and requests dismissal of individual claims; it is not a ruling. The date on a filing can be years after a lawsuit began.",
    context: "For roofing disputes, compare the August order in HHB-CV25-6096501-S with the April entry in 8:25-cv-02459. Both mention reported settlements. Neither discloses the terms. The dates below refer to the documents cited in this selection.",
    ids: ["case-california-3-26-cv-07036", "case-california-4-24-cv-07877", "case-california-4-23-cv-05034", "case-connecticut-hhb-cv25-6096501-s", "case-florida-8-25-cv-02459"],
  },
];

export function guidePath(slug: string) {
  return "/cases/sunrun/" + slug;
}

export function guideRecords(guide: typeof caseGuides[number]) {
  return guide.ids.map(id => {
    const record = courtRecords.find(item => item.id === id);
    if (!record) throw new Error("Unknown Sunrun case ID " + id);
    return record;
  });
}
