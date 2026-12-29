import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { content } from "@/config/content";
import { siteConfig } from "@/config/site";
import "./globals.css";

const rethinkSans = localFont({ src: "./fonts/rethink-sans.woff2", weight: "400 800", display: "swap" });

const title = "Muhammad Zain, founder of PhishSlayer";
const description =
  "Muhammad Zain is CEO and director of Cygnus Ventures and founder of PhishSlayer, building autonomous security operations for managed security providers.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  authors: [{ name: content.hero.name, url: siteConfig.url }],
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "mzain.me", locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description, creator: "@mzain2004" },
};

export const viewport: Viewport = { themeColor: "#f4f8fa" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: content.hero.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/muhammad-zain.jpg`,
  jobTitle: "CEO and director",
  description,
  email: siteConfig.email,
  sameAs: siteConfig.socials.map((social) => social.href),
  worksFor: { "@type": "Organization", name: "Cygnus Ventures SMC Pvt Ltd" },
  brand: { "@type": "Brand", name: "PhishSlayer", url: siteConfig.phishSlayerUrl },
  affiliation: { "@type": "CollegeOrUniversity", name: "Air University Multan Campus" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={rethinkSans.className}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
