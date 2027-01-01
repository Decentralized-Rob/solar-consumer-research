import { InfoPage } from "../../components/info-page";
import Link from "next/link";

export const metadata = {
  title: "Privacy | Solar Consumer Research",
  description: "How Solar Consumer Research handles account, email, and private-question information.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

export default function PrivacyPage() {
  const sheetsIntake = process.env.INTAKE_STORAGE === "google_sheets";
  return (
    <InfoPage
      eyebrow="Privacy"
      title="Public research. Private questions."
      lede="You can browse without an account. If you email a question or suggest a public source, we receive your email address and the information you include."
    >
      <section className="info-section">
        <h2>Information collected</h2>
        <ul>
          <li>Email address used to respond to a submitted question</li>
          <li>State or city, if supplied</li>
          <li>Questions intentionally submitted by the user</li>
          <li>Links and explanations sent with a suggested public source</li>
          <li>Basic technical records needed to operate and protect the service</li>
          <li>Anonymous counts of article-link clicks and when story lists become visible, including the on-site source and destination paths; no search terms or personal identifiers are included in these events</li>
        </ul>
      </section>
      <section className="info-section">
        <h2>How it is used</h2>
        <p>Aggregate navigation counts help us understand whether readers can find reporting from the homepage, search results and related-story links. Cloudflare processes these events without names, account identifiers, search terms or cookies set by this feature.</p>
        <p>Email addresses are used to respond to submitted questions or to follow up about a suggested source. State and city information helps identify relevant public resources. Submitted questions and source suggestions are available only to authorized site administrators and service providers needed to deliver the submission notification.</p>
      </section>
      <section className="info-section">
        <h2>What is not done</h2>
        <p>Personal information is not published, sold, or used for paid listings or contractor referrals. The site does not request account numbers, financial details, Social Security numbers, or other sensitive identifiers.</p>
      </section>
      <section className="info-section">
        <h2>Service providers and requests</h2>
        <p>Supabase stores historical question and source-suggestion submissions. New questions and suggestions can be sent directly by email. Cloudflare hosts the site and processes normal web requests. To request access, correction, or deletion of submitted information, use the <Link href="/#questions">direct contact email</Link> and identify the message as a privacy request.</p>
        {sheetsIntake && <p>Google Sheets and Google Apps Script store submissions sent through website forms in a private spreadsheet. FormSubmit delivers contact notifications, and Cloudflare provides form verification.</p>}
      </section>
    </InfoPage>
  );
}
