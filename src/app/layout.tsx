import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Geist, Geist_Mono, Instrument_Serif, Reenie_Beanie } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CursorTrail, EasterEggs } from "@/components/scrap/Fun";
import { profile, site } from "@/content/profile";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const bubble = Bagel_Fat_One({ variable: "--font-bubble-face", weight: "400", subsets: ["latin"], display: "swap" });
const hand = Reenie_Beanie({ variable: "--font-hand-face", weight: "400", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif-face", weight: "400", style: ["normal", "italic"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s - ${profile.name}` },
  description: site.description,
  authors: [{ name: profile.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, creator: "@monii_k07" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efe8dc" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1518" },
  ],
};

/**
 * Runs before first paint: stored choice, else the OS preference. Prevents a
 * flash of the wrong theme. `theme-ready` is added a frame later so the very
 * first paint doesn't animate.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}requestAnimationFrame(function(){document.documentElement.classList.add('theme-ready')})})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  email: `mailto:${profile.email}`,
  jobTitle: "Computer Science & Engineering (Data Science) undergraduate",
  alumniOf: { "@type": "CollegeOrUniversity", name: "CMR Institute of Technology, Bengaluru" },
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.x],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${mono.variable} ${bubble.variable} ${hand.variable} ${serif.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CursorTrail />
        <EasterEggs />
      </body>
    </html>
  );
}
