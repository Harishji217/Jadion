export type ProjectCategory = "All" | "Website" | "Web Apps" | "Mobile Apps";

export interface ProjectItem {
  id: string;
  slotLabel: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  liveUrl: string;
  domainLabel: string;
  hasLiveEmbed: boolean;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  previewTheme: "crimson" | "cyan" | "emerald" | "amber" | "violet";
  mockHeadline: string;
  mockSubcopy: string;
  mockUiType: "portfolio" | "saas" | "commerce" | "mobile" | "service";
}

export interface ServiceItem {
  id: string;
  slug:
    | "web-development"
    | "web-applications"
    | "mobile-app-development"
    | "custom-software";
  number: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  accent: string;
  highlightBadge: string;
  visualType: "webapp" | "mobile" | "software" | "website";
}

export interface ServiceDetailPageData {
  slug:
    | "web-development"
    | "web-applications"
    | "mobile-app-development"
    | "custom-software";
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  heroSummary: string;
  accent: string;
  highlights: { title: string; detail: string }[];
  capabilities: string[];
  stack: string[];
  faqs: { question: string; answer: string }[];
}

export const SITE_CONFIG = {
  brandName: "Jadion",
  tagline: "Jadion — Web App, Mobile App & Custom Software Development Agency",
  domain: "jadion.net",
  url: "https://jadion.net",
  email: "hello@jadion.net",
  phoneDisplay: process.env.NEXT_PUBLIC_JADION_PHONE || "7895256021",
  phoneE164: "+917895256021",
  whatsappDigits: process.env.NEXT_PUBLIC_JADION_WHATSAPP || "917895256021",
  city: "Hapur",
  region: "Uttar Pradesh",
  country: "IN",
  areaServed: ["Hapur", "Uttar Pradesh", "Delhi NCR", "Worldwide"],
  socials: {
    linkedin: "https://www.linkedin.com/in/harish-pal-611982414/",
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hi Jadion team! I'd like to discuss building a software/web/mobile project.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${text}`;
}

export function getGmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: SITE_CONFIG.email,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const NAV_LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Selected Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export const SERVICE_ROUTES: ServiceDetailPageData[] = [
  {
    slug: "web-development",
    title: "Website Development",
    metaTitle:
      "Business Website & Landing Page Development Agency | Jadion",
    metaDescription:
      "Jadion builds high-converting business websites, creator portfolios, and SEO-first landing pages engineered in Next.js for speed, clarity, and instant leads.",
    keywords: [
      "website development agency",
      "business website design",
      "Next.js landing page developer",
      "SEO website agency Hapur",
      "high converting websites India",
    ],
    eyebrow: "01 • Website Development",
    h1: "High-Converting Business Websites & Flagship Landing Pages.",
    heroSummary:
      "We design and engineer fast, mobile-first websites with editorial typography, Liquid Glass UI, technical SEO, and direct WhatsApp & Gmail conversion flows.",
    accent: "#F14C2F",
    highlights: [
      {
        title: "Conversion-First Architecture",
        detail:
          "Every headline, interactive showcase, and CTA is structured to turn visitors into qualified inquiries without clutter or friction.",
      },
      {
        title: "Technical SEO & Core Web Vitals",
        detail:
          "Semantic HTML, canonical URLs, JSON-LD rich results, fast LCP, and responsive layouts built to rank cleanly on Google.",
      },
      {
        title: "60fps Interactive Polish",
        detail:
          "Hardware-accelerated motion, live preview stages, and dark/light Liquid Glass surfaces that feel tailored across desktop, tablet, and phone.",
      },
    ],
    capabilities: [
      "Custom Next.js / React marketing websites & creator portfolios",
      "Structured JSON-LD schema, Open Graph & sitemap optimization",
      "Direct WhatsApp, Gmail & interactive inquiry configurators",
      "Responsive 320px–4K layouts with dark & light theme support",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel Edge"],
    faqs: [
      {
        question: "How fast can Jadion launch a custom business website?",
        answer:
          "Most custom business websites and landing page systems move from architecture and visual direction to production deployment within 1 to 2 weeks, depending on page count and interactive scope.",
      },
      {
        question: "Are Jadion websites optimized for Google SEO out of the box?",
        answer:
          "Yes. Every build includes clean heading hierarchy, dynamic sitemaps, canonical metadata, Open Graph tags, Schema.org structured data, and fast Core Web Vitals.",
      },
      {
        question: "Do you work with local businesses in Hapur / Delhi NCR and global clients?",
        answer:
          "Yes. We partner directly with founders and local businesses across Hapur, Uttar Pradesh, Delhi NCR, and international teams worldwide.",
      },
    ],
  },
  {
    slug: "web-applications",
    title: "Web Applications",
    metaTitle:
      "Custom SaaS & Full-Stack Web Application Development | Jadion",
    metaDescription:
      "Full-stack Next.js, React, and TypeScript web applications engineered by Jadion — SaaS platforms, AI tools, real-time dashboards, and scalable APIs.",
    keywords: [
      "web application development agency",
      "custom SaaS development",
      "Next.js full stack agency",
      "React TypeScript web app developers",
      "AI web app development",
    ],
    eyebrow: "02 • Web Applications",
    h1: "Custom SaaS Platforms & Full-Stack Web Applications Built to Scale.",
    heroSummary:
      "From AI-powered career tools and curated deal engines to real-time customer portals — we engineer sub-second React and Next.js web apps with clean databases and APIs.",
    accent: "#38BDF8",
    highlights: [
      {
        title: "Full-Stack TypeScript Reliability",
        detail:
          "End-to-end type safety across App Router frontends, REST/GraphQL endpoints, authentication, and PostgreSQL/Supabase schemas.",
      },
      {
        title: "AI & Real-Time Workflows",
        detail:
          "Integrate LLM pipelines, automated data feeds, smart filtering, and instant state updates without sluggish page reloads.",
      },
      {
        title: "Production-Grade UX",
        detail:
          "Calm, high-clarity interfaces designed for daily power users on both desktop monitors and mobile browsers.",
      },
    ],
    capabilities: [
      "Multi-tenant SaaS dashboards, billing & role-based access",
      "AI-assisted document, resume, and workflow web tools",
      "Automated indexing engines, search & filter workspaces",
      "Edge deployment, analytics & observability setup",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "OpenAI / Gemini"],
    faqs: [
      {
        question: "What kind of web applications does Jadion specialize in?",
        answer:
          "We build SaaS MVPs, AI productivity tools (like ResumeRewire), automated deal/commerce platforms (like AMZ Jadion), client portals, and internal operational dashboards.",
      },
      {
        question: "Can you take an existing web app and rebuild or scale it?",
        answer:
          "Yes. We regularly audit slow or brittle web apps, upgrade their UI/UX and Core Web Vitals, and refactor APIs and databases for cleaner long-term velocity.",
      },
      {
        question: "Do we own the source code and repository?",
        answer:
          "100%. Every build is delivered cleanly in your GitHub repository with production deployment on Vercel or your preferred cloud.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    metaTitle:
      "Android & iOS Mobile App Development Agency | Jadion",
    metaDescription:
      "Jadion builds fast, native-feel Android (Kotlin) and cross-platform iOS/Android (React Native & Expo) mobile apps engineered for daily reliability.",
    keywords: [
      "mobile app development agency",
      "Android Kotlin app developer",
      "iOS React Native agency",
      "cross platform mobile app development",
      "mobile app developers India",
    ],
    eyebrow: "03 • Mobile App Development",
    h1: "Native Android & Cross-Platform iOS Mobile Apps Users Open Daily.",
    heroSummary:
      "We engineer lightweight native Kotlin Android utilities and fluid React Native / Expo iOS & Android apps with offline resilience, real-time sync, and crisp gesture physics.",
    accent: "#22C55E",
    highlights: [
      {
        title: "Native & Cross-Platform Craft",
        detail:
          "Whether pure Kotlin for deep Android system telemetry or React Native & Expo for unified iOS/Android releases, performance comes first.",
      },
      {
        title: "Zero-Bloat Telemetry & Sync",
        detail:
          "Efficient background data handling, secure authentication, push notifications, and instant WhatsApp/deep-link handoffs.",
      },
      {
        title: "Store-Ready Delivery",
        detail:
          "Clean signing, store asset preparation, and release pipelines for Google Play Store and Apple App Store.",
      },
    ],
    capabilities: [
      "Native Android engineering in Kotlin & Jetpack",
      "Cross-platform iOS & Android apps in React Native / Expo",
      "Real-time APIs, payments, push notifications & deep linking",
      "Device QA across screen sizes and network conditions",
    ],
    stack: ["Kotlin", "React Native", "Expo", "Push APIs", "Supabase"],
    faqs: [
      {
        question: "Should I choose native Kotlin or React Native for my mobile app?",
        answer:
          "If you need deep Android OS/hardware integration or ultra-lightweight utility performance, native Kotlin is ideal. If you want simultaneous iOS and Android launches from a shared codebase, React Native with Expo delivers fast iteration.",
      },
      {
        question: "Can Jadion connect the mobile app to a web dashboard or existing backend?",
        answer:
          "Yes. We frequently pair mobile apps with Next.js admin panels and unified REST/PostgreSQL APIs so your web and mobile data stay synchronized in real time.",
      },
      {
        question: "Do you handle Play Store and App Store publishing?",
        answer:
          "Yes, we assist with production builds, signing keys, store metadata, and review readiness.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software & Automation",
    metaTitle:
      "Custom Software, Internal Tools & AI Automation Agency | Jadion",
    metaDescription:
      "Replace manual spreadsheets and repetitive workflows with bespoke internal tools, CRM/WhatsApp automations, scrapers, and AI software engineered by Jadion.",
    keywords: [
      "custom software development agency",
      "internal business tools developer",
      "WhatsApp CRM automation",
      "AI workflow engineering",
      "bespoke software India",
    ],
    eyebrow: "04 • Custom Software & Automation",
    h1: "Bespoke Internal Software, Data Pipelines & AI Automation Engines.",
    heroSummary:
      "We replace fragmented spreadsheets and manual operational bottlenecks with custom software tailored cleanly around how your team works and scales.",
    accent: "#F59E0B",
    highlights: [
      {
        title: "Automated Pipelines & Scrapers",
        detail:
          "Scheduled data ingestion, price-drop monitoring, catalog formatting, and webhook synchronization built for continuous reliability.",
      },
      {
        title: "Custom Admin & Ops Portals",
        detail:
          "Role-based permissions, audit logs, billing workflows, and clean dashboards designed around your exact business rules.",
      },
      {
        title: "AI Agent & Messaging Workflows",
        detail:
          "Connect OpenAI/Gemini workflows with WhatsApp, Razorpay/Stripe, and CRM hooks to automate repetitive coordination.",
      },
    ],
    capabilities: [
      "Automated deal, catalog & data ingestion engines",
      "Custom admin panels, permission systems & reporting",
      "WhatsApp, Razorpay/Stripe & REST webhook automations",
      "AI document processing, enrichment & workflow agents",
    ],
    stack: ["Node.js", "Python", "Workers", "Webhooks", "OpenAI / Gemini"],
    faqs: [
      {
        question: "How is custom software better than stitching together no-code tools?",
        answer:
          "No-code tools work for simple prototypes, but become expensive and fragile at scale. Custom Node.js, Python, and TypeScript software gives you full control, zero per-task SaaS markups, and exact business logic.",
      },
      {
        question: "Can you automate WhatsApp lead routing and CRM updates?",
        answer:
          "Yes. We wire direct WhatsApp conversion flows, pre-filled inquiry payloads, and webhook automations into your CRM or operational inbox.",
      },
      {
        question: "How do we start scoping a custom software build?",
        answer:
          "Share your current bottleneck via WhatsApp or Gmail (`hello@jadion.net`), and we map out the technical architecture, milestones, and fixed delivery scope.",
      },
    ],
  },
];

export const HERO_FLOATING_BADGES = [
  {
    id: "badge-1",
    label: "Next.js & React",
    sub: "60fps Architecture",
  },
  {
    id: "badge-2",
    label: "iOS & Android",
    sub: "Cross-Platform Apps",
  },
  {
    id: "badge-3",
    label: "WhatsApp + Lead Flow",
    sub: "Conversion Engineered",
  },
];

export interface PartnerLogo {
  name: string;
  tagline?: string;
  accent: string;
  kind:
    | "growthschool"
    | "unacademy"
    | "vedantu"
    | "physicswallah"
    | "100xengineers"
    | "munchable"
    | "grantly"
    | "tanuj"
    | "resumerewire"
    | "jadionamz";
}

export const TRUST_PARTNERS: PartnerLogo[] = [
  { name: "GrowthSchool", accent: "#22C55E", kind: "growthschool" },
  { name: "Unacademy", accent: "#08BD80", kind: "unacademy" },
  { name: "Vedantu", accent: "#FF6B2C", kind: "vedantu" },
  { name: "PhysicsWallah", accent: "#6366F1", kind: "physicswallah" },
  { name: "100xEngineers", accent: "#F14C2F", kind: "100xengineers" },
  { name: "Munchable", accent: "#F59E0B", kind: "munchable" },
  { name: "Grantly", accent: "#38BDF8", kind: "grantly" },
  { name: "Tanuj Edits", accent: "#F14C2F", kind: "tanuj" },
  { name: "ResumeRewire", accent: "#A78BFA", kind: "resumerewire" },
  { name: "AMZ Jadion", accent: "#F59E0B", kind: "jadionamz" },
];

export const CAPABILITY_PILLS = [
  "Website Development",
  "Web Apps",
  "Mobile Apps",
  "Custom Softwares",
  "Liquid Glass UI/UX",
  "AI & Automation Workflows",
  "Full-Stack SaaS",
  "Performance SEO",
];

export const SERVICES_STACK: ServiceItem[] = [
  {
    id: "website-development",
    slug: "web-development",
    number: "01",
    title: "WEBSITE DEVELOPMENT",
    headline: "Flagship agency, startup & brand websites built to win clients.",
    description:
      "No bloated templates or generic layouts. Editorial typography, magnetic motion, instant WhatsApp lead routing, and technical SEO built for real conversion.",
    deliverables: [
      "Bespoke motion direction & Apple-style Liquid Glass UI",
      "Technical SEO, structured JSON-LD & Core Web Vitals",
      "Interactive service showcases & WhatsApp booking flows",
      "Mobile-first responsive layouts across every viewport",
    ],
    stack: ["Next.js", "GSAP", "Framer Motion", "Schema.org", "Vercel Edge"],
    accent: "#F14C2F",
    highlightBadge: "Conversion First",
    visualType: "website",
  },
  {
    id: "web-apps",
    slug: "web-applications",
    number: "02",
    title: "WEB APPS",
    headline: "Full-stack platforms built for speed, clarity, and scale.",
    description:
      "From SaaS dashboards and AI tools to real-time customer portals — engineered in Next.js, React, and TypeScript with sub-second interactions.",
    deliverables: [
      "Custom React / Next.js App Router systems",
      "Auth, billing, dashboards & REST/GraphQL APIs",
      "60fps GPU-accelerated UI & dark/glass design systems",
      "Database architecture, analytics & edge deployment",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "Framer Motion"],
    accent: "#38BDF8",
    highlightBadge: "SaaS & Platforms",
    visualType: "webapp",
  },
  {
    id: "mobile-apps",
    slug: "mobile-app-development",
    number: "03",
    title: "MOBILE APPS",
    headline: "Native-feel iOS & Android experiences users open daily.",
    description:
      "Tactile gestures, fluid transitions, offline resilience, and instant push/WhatsApp integrations designed for both consumer products and operational teams.",
    deliverables: [
      "Native Kotlin / Android & cross-platform React Native builds",
      "Haptic-first navigation & smooth 60fps micro-interactions",
      "Secure auth, payments, real-time sync & deep linking",
      "App Store & Play Store release pipeline",
    ],
    stack: ["Kotlin", "React Native", "Expo", "Push APIs", "Supabase"],
    accent: "#22C55E",
    highlightBadge: "iOS & Android",
    visualType: "mobile",
  },
  {
    id: "custom-softwares",
    slug: "custom-software",
    number: "04",
    title: "CUSTOM SOFTWARES",
    headline: "Tailored internal tools, automations & AI-powered workflows.",
    description:
      "We replace messy spreadsheets and repetitive manual bottlenecks with bespoke software engines built cleanly around how your team actually operates.",
    deliverables: [
      "Automated data pipelines, deal/price scrapers & CRM sync",
      "Custom admin panels, role permissions & audit logs",
      "WhatsApp, Razorpay/Stripe & webhook automations",
      "AI agent workflows, search & document automation",
    ],
    stack: ["Node.js", "Python", "Workers", "Webhooks", "OpenAI / Gemini"],
    accent: "#F59E0B",
    highlightBadge: "Automation & AI",
    visualType: "software",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "tanuj-edits",
    slotLabel: "Website 01 • Creator Portfolio System",
    title: "Tanuj Edits",
    subtitle: "Interactive Portfolio & Lead Conversion Website",
    category: "Website",
    tags: ["Portfolio System", "Motion Design", "Lead Flow"],
    liveUrl: "https://tanujedits.vercel.app",
    domainLabel: "tanujedits.vercel.app",
    hasLiveEmbed: true,
    problem:
      "Needed a high-impact dark showcase to convert brand founders watching reels directly into booked projects without friction.",
    solution:
      "Built a custom interactive portfolio website featuring floating liquid-glass nav pills, categorized video reel previews, 3-step process breakdown, and instant conversion triggers.",
    deliverables: [
      "Custom interactive portfolio architecture",
      "Segmented short-form & long-form showcase players",
      "Liquid-glass floating navigation & smooth motion",
    ],
    metrics: [
      { label: "Category", value: "Website" },
      { label: "Frame Budget", value: "60fps" },
      { label: "Core Goal", value: "Instant Bookings" },
    ],
    accentColor: "#F14C2F",
    previewTheme: "crimson",
    mockHeadline: "Turning raw footage into cinematic stories.",
    mockSubcopy: "One studio, three crafts — interactive reel showcase & direct booking flow.",
    mockUiType: "portfolio",
  },
  {
    id: "portfolio-217",
    slotLabel: "Website 02 • Flagship Developer Portfolio",
    title: "Portfolio 217",
    subtitle: "Premium Developer Showcase & Motion Architecture",
    category: "Website",
    tags: ["Next.js", "Editorial UI", "SEO"],
    liveUrl: "https://www.portfolio217.com/",
    domainLabel: "portfolio217.com",
    hasLiveEmbed: true,
    problem:
      "Needed a flagship web presence that immediately demonstrates engineering craft, speed, and design authority to high-ticket founders.",
    solution:
      "Engineered a high-contrast dark studio website with liquid-glass navigation, interactive project staging, smooth typography hierarchy, and direct client booking flows.",
    deliverables: [
      "Custom Next.js dark-mode design system",
      "Interactive portfolio staging & micro-interactions",
      "Performance-tuned SEO metadata & typography",
    ],
    metrics: [
      { label: "Category", value: "Website" },
      { label: "Stack", value: "Next.js" },
      { label: "Focus", value: "Brand Authority" },
    ],
    accentColor: "#A3E635",
    previewTheme: "emerald",
    mockHeadline: "Websites people can't stop watching.",
    mockSubcopy: "High-contrast developer showcase built for creators, startups, and brands.",
    mockUiType: "portfolio",
  },
  {
    id: "grantly",
    slotLabel: "Website 03 • Scholarship Discovery Platform",
    title: "Grantly",
    subtitle: "Scholarship Discovery & Deadline Tracker Website",
    category: "Website",
    tags: ["EdTech", "Fast Discovery", "Responsive UI"],
    liveUrl: "https://harishpalji217.github.io/grantly/",
    domainLabel: "harishpalji217.github.io/grantly",
    hasLiveEmbed: true,
    problem:
      "Students lose thousands in funding because verified scholarships, eligibility criteria, and deadlines are fragmented across cluttered directories.",
    solution:
      "Engineered a calm, unified discovery website with smart eligibility filtering, deadline urgency tracking, saved shortlist state, and fast search.",
    deliverables: [
      "Filterable scholarship search & match engine",
      "Deadline tracker & student application organizer",
      "Responsive UI optimized for mobile & desktop",
    ],
    metrics: [
      { label: "Category", value: "Website" },
      { label: "Experience", value: "Zero Clutter" },
      { label: "UX Focus", value: "Fast Discovery" },
    ],
    accentColor: "#38BDF8",
    previewTheme: "cyan",
    mockHeadline: "Find the funding you deserve, without missing a deadline.",
    mockSubcopy: "Unified discovery, saved deadlines, and guided eligibility filters.",
    mockUiType: "saas",
  },
  {
    id: "amazon-deals",
    slotLabel: "Web App 01 • Jadion Ecosystem",
    title: "Amazon Deals",
    subtitle: "Automated Price-Drop & Curated Deals Web App",
    category: "Web Apps",
    tags: ["Automation", "Commerce App", "amz.jadion.net"],
    liveUrl: "https://amz.jadion.net/",
    domainLabel: "amz.jadion.net",
    hasLiveEmbed: true,
    problem:
      "Manual deal curation is slow and misses flash price drops before shoppers check out.",
    solution:
      "Built an automated affiliate & price-drop web application hosted on the Jadion subdomain with instant deal refreshes, category filtering, discount badges, and tap-ready product cards.",
    deliverables: [
      "Automated deal ingestion & price-drop formatting",
      "High-speed product card grid & category routing",
      "SEO-friendly deal pages & outbound tracking",
    ],
    metrics: [
      { label: "Host", value: "amz.jadion.net" },
      { label: "Architecture", value: "Automated Feed" },
      { label: "Mobile UX", value: "Tap-Ready" },
    ],
    accentColor: "#F59E0B",
    previewTheme: "amber",
    mockHeadline: "Curated tech drops & real-time price alerts.",
    mockSubcopy: "Automated deal indexing with instant discount comparison.",
    mockUiType: "commerce",
  },
  {
    id: "resumerewire",
    slotLabel: "Web App 02 • AI Career SaaS",
    title: "ResumeRewire",
    subtitle: "AI ATS Resume Optimization & Rewriting Web App",
    category: "Web Apps",
    tags: ["AI Web App", "Next.js", "ATS Engine"],
    liveUrl: "https://resumerewire.vercel.app/",
    domainLabel: "resumerewire.vercel.app",
    hasLiveEmbed: true,
    problem:
      "Qualified candidates get filtered out by automated ATS parsers because legacy resumes lack clean formatting and keyword alignment.",
    solution:
      "Built an interactive web app that ingests LinkedIn profiles or existing resumes and restructures them into crisp, ATS-friendly, recruiter-ready layouts in minutes.",
    deliverables: [
      "LinkedIn & resume ingestion workflow",
      "AI-assisted ATS keyword & bullet rewriting",
      "Clean template export & responsive web workspace",
    ],
    metrics: [
      { label: "Category", value: "AI Web App" },
      { label: "Turnaround", value: "< 2 Mins" },
      { label: "Output", value: "ATS-Ready" },
    ],
    accentColor: "#A78BFA",
    previewTheme: "violet",
    mockHeadline: "From rejected to hired.",
    mockSubcopy: "Turn LinkedIn profiles or old resumes into ATS-ready layouts in 2 minutes.",
    mockUiType: "saas",
  },
  {
    id: "data-usage-app",
    slotLabel: "Mobile App 01 • Native Android Utility",
    title: "Data Usage App",
    subtitle: "Native Kotlin Android Network & Data Monitor",
    category: "Mobile Apps",
    tags: ["Kotlin", "Android", "System Telemetry"],
    liveUrl: "https://github.com/harishpalji217/data-usuage-app",
    domainLabel: "github.com/harishpalji217/data-usuage-app",
    hasLiveEmbed: false,
    problem:
      "Users on metered mobile & Wi-Fi plans lack lightweight, transparent visibility into per-app data consumption without bloated background ads.",
    solution:
      "Engineered a native Kotlin Android application tracking real-time cellular and Wi-Fi bandwidth consumption with clean daily quotas and zero-bloat UI.",
    deliverables: [
      "Native Kotlin Android application architecture",
      "Per-app Wi-Fi & mobile data usage telemetry",
      "Lightweight threshold alerts & clean Material UI",
    ],
    metrics: [
      { label: "Platform", value: "Android" },
      { label: "Language", value: "Kotlin" },
      { label: "Source", value: "GitHub Open" },
    ],
    accentColor: "#22C55E",
    previewTheme: "emerald",
    mockHeadline: "Real-time mobile data telemetry in Kotlin.",
    mockSubcopy: "Lightweight native Android utility tracking cellular and Wi-Fi usage.",
    mockUiType: "mobile",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Delivered a website that looks cinematic and actually converts. Our bounce rate dropped immediately.",
    author: "Akash",
    role: "Verified Founder",
  },
  {
    quote:
      "Built a stellar landing system that helped us close high-ticket retainers within the first week.",
    author: "Vishal Dake",
    role: "Agency Partner",
  },
  {
    quote:
      "Best investment we made for our online presence. Speed, clarity, and polish are unmatched.",
    author: "Vikram",
    role: "Business Owner",
  },
  {
    quote:
      "Fast turnaround, crisp communication, and a final product that feels custom-crafted down to the last pixel.",
    author: "Prachi",
    role: "Verified Client",
  },
  {
    quote:
      "From concept to live launch in days. Responsive across every screen and obsessed with the tiny details.",
    author: "Dhruvil Patel",
    role: "Startup Founder",
  },
  {
    quote:
      "Smooth process, zero technical headaches, and an interface our customers keep complimenting.",
    author: "Neha",
    role: "Product Lead",
  },
];
