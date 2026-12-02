import type { Metadata, Viewport } from "next";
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
  title: "Jadion — Modern Software, Web & Mobile App Development Agency",
  description:
    "Jadion is a modern software, web application, and mobile app development agency — engineering fast, conversion-focused digital products for ambitious businesses worldwide.",
  keywords: [
    "Jadion",
    "jadion.net",
    "software development agency",
    "web application development",
    "mobile app agency",
    "Next.js agency",
    "custom software engineering",
  ],
  icons: {
    icon: "/brand/jadion-icon.png",
    apple: "/brand/jadion-icon.png",
  },
  openGraph: {
    title: "Jadion — Software, Web App & Mobile App Development Agency",
    description:
      "We engineer high-converting websites, full-stack web apps, mobile apps, and custom software built for real-world scale.",
    url: SITE_CONFIG.url,
    siteName: "Jadion",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneDisplay,
    areaServed: "Worldwide",
    description:
      "Modern Software, Web Application, Mobile App, and Conversion-Focused Website Development Agency.",
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
