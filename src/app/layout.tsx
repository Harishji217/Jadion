import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Barlow_Condensed,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/jadion";
import { ThemeProvider } from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-impact",
  weight: ["600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.tagline,
    template: "%s",
  },
  description:
    "Jadion is a web app, mobile app, and custom software development agency engineering fast Next.js websites, SaaS platforms, Android/iOS apps, and automations.",
  keywords: [
    "Jadion",
    "jadion.net",
    "web app development agency",
    "mobile app development agency",
    "custom software development agency",
    "website development agency",
    "Next.js agency India",
    "Hapur software agency",
  ],
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  icons: {
    icon: "/brand/jadion-icon.png",
    apple: "/brand/jadion-icon.png",
  },
  openGraph: {
    title: SITE_CONFIG.tagline,
    description:
      "We engineer high-converting websites, full-stack web apps, mobile apps, and custom software built for real-world scale.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brand/jadion-logo-light.png",
        width: 878,
        height: 332,
        alt: "Jadion — Web App, Mobile App & Custom Software Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.tagline,
    description:
      "Custom websites, SaaS web apps, mobile apps, and internal software engineered at 60fps.",
    images: ["/brand/jadion-logo-light.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/brand/jadion-icon.png`,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneE164,
        sameAs: [SITE_CONFIG.socials.linkedin],
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${SITE_CONFIG.url}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        image: `${SITE_CONFIG.url}/brand/jadion-logo-light.png`,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneE164,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.region,
          addressCountry: SITE_CONFIG.country,
        },
        areaServed: SITE_CONFIG.areaServed,
        sameAs: [SITE_CONFIG.socials.linkedin],
        description:
          "Jadion — Web App, Mobile App & Custom Software Development Agency building conversion-focused websites, full-stack SaaS platforms, Android/iOS apps, and internal automations.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.tagline,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
    ],
  };

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-KHGC9WGV";

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <GoogleTagManager gtmId={gtmId} />
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("jadion-theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-[#07080b] text-[#efebda] antialiased selection:bg-[#f14c2f]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
