import { getResearchStoriesForState } from "./research-stories";
import { courtRecords, courtRecordsUpdated } from "./sunrun-court-records";

// These four custom guides do not render the shared research feed.
const guideDates: Record<string, string> = {
  AZ: "2026-12-31", FL: "2026-12-27", ME: "2026-12-27", MI: "2026-12-27",
};

export function statePageDate(state: { code: string; name: string }) {
  if (guideDates[state.code]) return guideDates[state.code];
  const dates = [["MN", "NY"].includes(state.code) ? "2026-12-31" : "2026-12-27", ...getResearchStoriesForState(state.code).map(story => story.dateModified)];
  if (courtRecords.some(record => record.state === state.name)) dates.push(courtRecordsUpdated);
  return dates.sort().at(-1)!;
}
