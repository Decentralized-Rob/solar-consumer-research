import type { Metadata } from "next";
import { ResearchApp } from "../components/research-app";

const homeTitle = "Sunrun Complaints, Lawsuits, and Court Records | Solar Consumer Research";
const homeDescription =
  "Sunrun court records, lawsuits, and settlements. Find out where to file a complaint and which records to gather.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    type: "website",
    images: [
      {
        url: "https://solarcomplaint.com/og.png",
        width: 1200,
        height: 630,
        alt: "Solar Consumer Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["https://solarcomplaint.com/og.png"],
  },
};

export default function Home() {
  return <ResearchApp />;
}
