import { createSupabaseAdminClient } from "./supabase/server";
import { IntakeUnavailableError, saveGoogleSheetsIntake } from "./google-sheets-intake";

type Contact = { email: string; state_code: string; city: string; body: string };
type Source = { url: string; title: string | null; note: string; email: string | null };

async function store(intake: { kind: "contact"; data: Contact } | { kind: "source"; data: Source }) {
  // Keep the existing provider until the Google receiver has been deployed and verified.
  const provider = process.env.INTAKE_STORAGE || "supabase";
  if (provider === "google_sheets") return saveGoogleSheetsIntake(intake);
  if (provider !== "supabase") throw new IntakeUnavailableError();
  const { error } = await createSupabaseAdminClient()
    .from(intake.kind === "contact" ? "contact_requests" : "source_submissions")
    .insert({ id: crypto.randomUUID(), ...intake.data });
  if (error) throw new IntakeUnavailableError();
}

export const saveContactRequest = (data: Contact) => store({ kind: "contact", data });
export const saveSourceSubmission = (data: Source) => store({ kind: "source", data });
