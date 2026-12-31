import { courtRecords, courtRecordsPath } from "./sunrun-court-records";

type RecordEntry = (typeof courtRecords)[number];

export const residentialGroup = "Residential suits against Sunrun";
const contractsGroup = "Contract suits filed by Sunrun";
export const directoryGroups = [
  residentialGroup,
  "Individual suits with uncertain residential link",
  contractsGroup,
  "Vivint-only customer cases",
];

export const hasArbitrationRequest = (r: RecordEntry) => r.findings.includes("Sunrun arbitration request in individual suit");
export const hasArbitrationClause = (r: RecordEntry) => r.findings.includes("Arbitration clause in collection file");
export const hasAgreedMotion = (r: RecordEntry) => r.findings.includes("Agreed arbitration motion at filing");

export const courtTopics = [
  {
    slug: "arbitration",
    label: "Arbitration requests",
    title: "When did Sunrun ask for arbitration?",
    description: "Find Sunrun arbitration motions and demands by docket. Compare residential cases with cases where the residential connection is unclear.",
    matches: hasArbitrationRequest,
  },
  {
    slug: "collections",
    label: "Contract and collection suits",
    title: "Sunrun contract lawsuits and collection notices",
    description: "Compare contract suits filed by Sunrun by state. Find files with arbitration clauses and itemized deactivation notices.",
    matches: (r: RecordEntry) => r.group === contractsGroup,
  },
  {
    slug: "disputed-signatures",
    label: "Signatures and consent",
    title: "Sunrun and Vivint Solar signature and consent disputes",
    description: "Trace disputed signatures and questions about consent through court filings, agency appeals and enforcement records. Check which cases also involve arbitration.",
    matches: (r: RecordEntry) => r.findings.includes("Signature or consent"),
  },
] as const;

export const topicPath = (slug: string) => courtRecordsPath + "/" + slug;

// Keep captions, narrative text and external document URLs off topic pages.
export function recordReference(record: RecordEntry) {
  const docket = record.dockets[0]?.split(/[ ;]/)[0];
  if (docket && /^(?=.*\d)[A-Za-z0-9:-]+$/.test(docket)) return docket;
  return record.caseReference?.match(/\bTCN-\d+\b/)?.[0] ?? record.evidence;
}
