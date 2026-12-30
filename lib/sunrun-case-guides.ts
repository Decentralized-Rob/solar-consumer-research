import { courtRecords } from "./sunrun-court-records";

export const caseGuides = [
  {
    slug: "new-jersey",
    label: "New Jersey signature disputes",
    title: "Sunrun Lawsuits in New Jersey | Diaz, Valerio, Pereira and more",
    heading: "New Jersey Sunrun lawsuits over disputed signatures",
    description: "Follow the cases cited in the Diaz arbitration opinion. Compare the five federal cases cited in Diaz and the separate Morales state complaint. See why one Pereira number differs from the printed opinion.",
    question: "Which docket number should I search?",
    detail: "For Pereira, search the federal docket using 1:24-cv-06651. The Diaz opinion prints 06551. For Diaz, the number beginning CAM is the New Jersey state case number. Use 1:24-cv-11462 for the federal opinion.",
    context: "Start with page 4 of the Diaz opinion for the connection between these cases. The judge’s reference to similar allegations does not establish that anyone forged a signature. Morales is an additional state complaint, not a case named in the Diaz opinion.",
    ids: ["diaz-v-sunrun", "valerio-v-sunrun", "pereira-v-sunrun", "sf-c27", "sf-c28", "morales-v-sunrun-nj"],
  },
  {
    slug: "vivint",
    label: "Vivint and Sunrun cases",
    title: "Vivint and Sunrun Lawsuits | Solar Agreements and Court Orders",
    heading: "Which Vivint and Sunrun lawsuit are you looking for?",
    description: "Find the Arizona consumer agreement, the Utah commercial order and federal records on disputed solar contracts, credit checks and signatures.",
    question: "Where can homeowners find the consumer agreement?",
    detail: "Look for the Arizona case numbered CV2025-017541. The state brought that case against Sunrun and Vivint Solar. The Arizona attorney general links the consumer instructions to that agreement.",
    context: "The Utah docket starts with 2:24-cv-00034. Vivint brought that case against Sunrun. Document 174 addresses a request for a preliminary injunction in a commercial dispute. Mayhew and Griffin name Sunrun as a defendant. The historical records include court proceedings in California and New Mexico and agency agreements in New Jersey and New York.",
    ids: [
      "arizona-v-sunrun", "vivint-v-sunrun", "mayhew-v-vivint-sunrun", "griffin-v-vivint-sunrun-nmd",
      "california-vivint-solar-settlement", "new-mexico-v-vivint-solar",
      "new-york-vivint-solar-assurance", "new-jersey-vivint-solar-consent-order",
      "sf-c27", "sf-c31", "reilly-v-vivint-solar", "littlejohn-v-vivint-solar", "droney-v-vivint-solar",
      "brown-cardona-v-vivint-solar-mosaic", "del-llano-v-vivint-solar", "shackleford-v-vivint-solar",
      "dekker-v-vivint-solar", "crumrine-v-vivint-solar",
    ],
  },
  {
    slug: "2026",
    label: "2026 filings and court orders",
    title: "Sunrun Lawsuits in 2026 | Court Orders and Case Filings",
    heading: "Sunrun lawsuits with court activity in 2026",
    description: "Read selected 2026 Sunrun filings and orders on marketing texts, roof costs and contract disputes, with docket numbers and links to source documents.",
    question: "Which cases were filed in 2026?",
    detail: "Gol is a December 2026 complaint about marketing texts. Banks began in 2024. Its December 2026 order concerns the exchange of documents. In Strickland, a December 23 motion withdrew earlier denials and requests dismissal of individual claims; it is not a ruling. The date on a filing can be years after a lawsuit began.",
    context: "For roofing disputes, compare the August order in Mishler with the April entry in Dow. Both mention reported settlements. Neither discloses the terms. The dates below refer to the documents cited in this selection.",
    ids: ["gol-v-sunrun", "banks-v-sunrun", "strickland-v-sunrun", "mishler-v-sunrun", "dow-v-sunrun"],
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
