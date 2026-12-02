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

export interface ProcessStep {
  step: string;
  shortTitle: string;
  title: string;
  duration: string;
  summary: string;
  outputs: string[];
}

export const SITE_CONFIG = {
  brandName: "Jadion",
  domain: "jadion.net",
  url: "https://jadion.net",
  email: "hello@jadion.net",
  phoneDisplay: process.env.NEXT_PUBLIC_JADION_PHONE || "7895256021",
  whatsappDigits: process.env.NEXT_PUBLIC_JADION_WHATSAPP || "917895256021",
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
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Selected Work", href: "#work" },
  { label: "Contact", href: "#contact" },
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

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    shortTitle: "Discovery",
    title: "Discovery & Architecture",
    duration: "Day 1–2",
    summary:
      "We map your business goals, user bottlenecks, conversion paths, and exact technical stack — zero fluff or endless meetings.",
    outputs: ["Scope & Conversion Blueprint", "Database & Stack Spec", "Delivery Timeline"],
  },
  {
    step: "02",
    shortTitle: "Prototype",
    title: "UI/UX Liquid Prototype",
    duration: "Day 3–5",
    summary:
      "High-contrast typography, tactile motion choreography, and responsive mobile/desktop frames validated before heavy engineering.",
    outputs: ["Interactive Design System", "Motion & UI Specs", "Mobile-First Layouts"],
  },
  {
    step: "03",
    shortTitle: "Build",
    title: "Full-Stack Engineering",
    duration: "Week 1–3",
    summary:
      "Clean TypeScript, React/Next.js or React Native builds with hardware-accelerated 60fps animations, APIs, and WhatsApp/CRM workflows.",
    outputs: ["Production Frontend & APIs", "60fps GSAP/Motion Pass", "QA Across Devices"],
  },
  {
    step: "04",
    shortTitle: "Launch",
    title: "Launch, SEO & Scale",
    duration: "Go-Live+",
    summary:
      "Edge deployment, Core Web Vitals optimization, Google Search Console & analytics wiring, and ongoing iteration support.",
    outputs: ["Edge Hosting & SSL", "Structured SEO & Analytics", "Post-Launch Support"],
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
