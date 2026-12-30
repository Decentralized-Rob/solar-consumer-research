import Link from "next/link";
import { InfoPage } from "../../components/info-page";

export const metadata = {
  title: "About | Solar Consumer Research",
  description: "How SolarComplaint.com was built with ChatGPT and Codex, how AI conducts research and writes every story, and who decides what gets published.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage
      className="publication-page"
      eyebrow="About"
      title="Solar Consumer Research"
      lede={[
        "SolarComplaint.com was built using artificial intelligence. AI writes the code, develops the research tools, conducts the research and writes every story published on this website.",
        "My role is to direct that work, challenge the results and decide what gets published.",
      ]}
      byline={
        <p className="publisher-credit">
          <strong>Rob Beland</strong> <span>Founder and Publisher</span>
        </p>
      }
    >
      <section className="info-section">
        <h2>Building a website with AI</h2>
        <p>Development began in August 2026 with a website supporting a single state, Massachusetts. Within days, it expanded to all 50 states.</p>
        <p>The development process starts with a conversation. I describe what I want the website to do, work through the requirements with ChatGPT and use OpenAI&apos;s Codex to implement those ideas.</p>
        <p>Codex writes the software, examines existing code, identifies potential problems and develops automated tests. I review the results, request revisions and approve changes before they reach the public website.</p>
        <p>That process continues today. The website is constantly evolving as the research creates new demands on the technology behind it.</p>
      </section>
      <section className="info-section">
        <h2>The technology behind SolarComplaint.com</h2>
        <p>The website is built with <strong>React and TypeScript</strong>, using Vinext as its application framework. <strong>Supabase</strong> provides the underlying PostgreSQL database, while <strong>Cloudflare Workers</strong> delivers the website to visitors.</p>
        <p><strong>GitHub</strong> maintains the development history. Proposed changes undergo automated testing and code review before publication. <strong>Playwright</strong> allows AI to open the website in a real browser, interact with its features and examine how pages appear on desktop and mobile devices.</p>
        <p>The website&apos;s <a href="https://github.com/Decentralized-Rob/solar-consumer-research">source code and development history</a> are publicly available.</p>
      </section>
      <section className="info-section">
        <h2>AI as a research tool</h2>
        <p>One of the most interesting aspects of this project is the ability to develop custom software for a research task as the need arises.</p>
        <p>ChatGPT can identify an approach to a problem, and Codex can write a Python program to carry it out. That program can process thousands of documents, organize information into searchable datasets and perform calculations that can be independently repeated.</p>
        <p>Those tools become available for future research and can be modified as new questions emerge.</p>
        <p><Link href="/technology">Explore the technology</Link></p>
      </section>
      <section className="info-section">
        <h2>AI and editorial responsibility</h2>
        <p>AI participates in every stage of publication, from developing research questions through writing and revising the finished article.</p>
        <p>Artificial intelligence makes mistakes. It can misinterpret language, overlook context and produce convincing explanations that are incorrect. Original sources remain central to the research process and are made available so readers can examine the work themselves.</p>
        <p>I remain responsible for what appears on this website.</p>
        <p><Link href="/methodology">Research methodology</Link> · <Link href="/corrections">Corrections</Link></p>
      </section>
      <section className="info-section">
        <h2>Contact</h2>
        <p>Solar Consumer Research is an independent publication, free to access.</p>
        <p><a href="mailto:contact@solarcomplaint.com">contact@solarcomplaint.com</a></p>
      </section>
    </InfoPage>
  );
}
