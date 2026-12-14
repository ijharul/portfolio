import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import {
  education,
  experiences,
  profile,
  siteUrl,
  stats,
} from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const pageTitle = `${profile.name} — ${profile.role}`;
const currentRole = experiences[0];
const primaryEducation = education[0];
const dsaStat = stats[0];
const sqlStat = stats[1];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: pageTitle,
    template: `%s — ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    profile.name,
    "Software Engineer",
    "Software Engineer Intern",
    "Full-Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Express.js",
    "REST APIs",
    "Java",
    "C++",
    "SQL",
    "MongoDB",
    "YoForex",
    "Techno Main Salt Lake",
    "Kolkata",
    "Data Structures and Algorithms",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: profile.name,
    title: pageTitle,
    description: profile.tagline,
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: profile.tagline,
    images: ["/og-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: currentRole
    ? `${currentRole.heading} · ${profile.role}`
    : profile.role,
  description: `Final-year B.Tech CSE undergraduate at ${
    primaryEducation?.institution ?? "Techno Main Salt Lake, Kolkata"
  } and ${currentRole?.heading ?? "Software Engineer Intern"} at ${
    currentRole?.subheading ?? "YoForex"
  }, Kolkata with ${dsaStat?.value ?? "350+"} DSA and ${
    sqlStat?.value ?? "60+"
  } SQL problems solved on LeetCode.`,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  image: `${siteUrl}${profile.portrait}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  sameAs: [
    profile.social.github,
    profile.social.linkedin,
    profile.social.leetcode,
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: primaryEducation?.institution ?? "Techno Main Salt Lake, Kolkata",
  },
  worksFor: {
    "@type": "Organization",
    name: currentRole?.subheading ?? "YoForex",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressCountry: "IN",
    },
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "MERN Stack",
    "REST API Design",
    "Data Structures and Algorithms",
    "Java",
    "C++",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Node.js",
    "Express.js",
    "SQL",
    "MongoDB",
  ],
};

const serializedJsonLd = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:border-accent focus:bg-surface-elevated focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-sm"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
        />

        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <MobileBottomNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
