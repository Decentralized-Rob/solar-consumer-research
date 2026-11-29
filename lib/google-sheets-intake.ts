type Intake =
  | { kind: "contact"; data: { email: string; state_code: string; city: string; body: string } }
  | { kind: "source"; data: { email: string | null; url: string; title: string | null; note: string } };

export class IntakeUnavailableError extends Error {
  constructor() { super("Submission storage is unavailable."); }
}

/** Only called on the server, after input validation and Turnstile verification. */
export async function saveGoogleSheetsIntake(intake: Intake) {
  const endpoint = process.env.GOOGLE_SHEETS_INTAKE_URL;
  const secret = process.env.GOOGLE_SHEETS_INTAKE_SECRET;
  // Never send private submissions to an arbitrary URL from configuration.
  if (!endpoint || !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)
      || !secret || secret.length < 32) throw new IntakeUnavailableError();

  const id = crypto.randomUUID();
  const payload = JSON.stringify({ ...intake, id, createdAt: new Date().toISOString() });
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(payload))),
    byte => byte.toString(16).padStart(2, "0")).join("");

  try {
    // Do not retry ambiguous writes automatically; a lost response could follow a successful append.
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ payload, signature }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = await response.json().catch(() => null) as { received?: boolean; id?: string } | null;
    if (!response.ok || result?.received !== true || result.id !== id) throw new IntakeUnavailableError();
  } catch {
    // Never return Google errors, credentials or private submission text to the browser/logs.
    throw new IntakeUnavailableError();
  }
}
