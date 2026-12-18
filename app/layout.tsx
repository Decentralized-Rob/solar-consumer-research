import type { Metadata, Viewport } from "next";
import { GooglePreferredSource } from "../components/google-preferred-source";
import "./globals.css";
import "./site-skin.css";
import "./newsroom.css";
import "./mobile-app-scale.css";
import "./article-share.css";
import "./site-link-policy.css";
import { SiteLinkPolicy } from "../components/site-link-policy";
import { SiteFooter } from "../components/home/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://solarcomplaint.com"),
  title: "Solar Consumer Research",
  description:
    "Verified public resources, practical guides, and updates for residential solar consumers.",
  openGraph: {
    title: "Solar Consumer Research",
    description: "Verified public resources and source-based guides for residential solar consumers.",
    url: "https://solarcomplaint.com",
    siteName: "Solar Consumer Research",
    type: "website",
    locale: "en_US",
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
    title: "Solar Consumer Research",
    description: "Verified public resources and source-based guides for residential solar consumers.",
    images: ["https://solarcomplaint.com/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Solar Research",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b4d3b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://solarcomplaint.com/#website",
                  name: "Solar Consumer Research",
                  url: "https://solarcomplaint.com",
                  description: "Verified public resources and source-based guides for residential solar consumers.",
                  inLanguage: "en-US",
                  publisher: { "@id": "https://solarcomplaint.com/#publisher" },
                },
                {
                  "@type": "Organization",
                  "@id": "https://solarcomplaint.com/#publisher",
                  name: "Solar Consumer Research",
                  url: "https://solarcomplaint.com",
                  sameAs: ["https://www.facebook.com/SolarComplaint/"],
                  publishingPrinciples: "https://solarcomplaint.com/methodology",
                  ethicsPolicy: "https://solarcomplaint.com/corrections",
                },
              ],
            }),
          }}
        />
        <SiteLinkPolicy />
        {children}
        <GooglePreferredSource />
        <SiteFooter />
      </body>
    </html>
  );
}
