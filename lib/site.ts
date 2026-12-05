/** Global site configuration — single source of truth for brand, nav, and conversion endpoints. */

/** Read a public env var; empty strings count as "not set". */
const env = (v: string | undefined, fallback = "") => (v && v.trim() ? v.trim() : fallback);

/*
  Every contact detail comes from environment variables (Vercel → Settings → Environment
  Variables, or .env.local), so they can be changed without touching code — redeploy after
  editing. The defaults below are the team's current channels.
*/
export const SITE = {
  name: "SmartWebCare",
  legalName: env(process.env.NEXT_PUBLIC_LEGAL_NAME, "SmartWebCare"),
  tagline: "Branding & Marketing Agency",
  description:
    "SmartWebCare is an AI, software and marketing agency founded by Jatin Gupta, helping businesses build, launch and grow — websites, AI tools, branding, PR and growth.",
  /** Resolved in next.config.ts (your env value → Vercel production domain → smartwebcare.com). */
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "https://smartwebcare.com").replace(/\/$/, ""),
  locale: "en",
  city: env(process.env.NEXT_PUBLIC_CONTACT_CITY, "New Delhi"),
  country: env(process.env.NEXT_PUBLIC_CONTACT_COUNTRY, "India"),
  /** Full postal address (optional) — shown in the footer and contact page when set. */
  address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
  /** Opening hours (optional), e.g. "Mon–Sat, 10am–7pm IST". */
  hours: env(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "info@smartwebcare.com"),
  /** Phone number as displayed; call links use its digits. */
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE, "+91 97790-68220"),
  /** WhatsApp chat link, used when NEXT_PUBLIC_WHATSAPP_NUMBER is not set. */
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_URL, "https://wa.me/919779068220"),
  /** Booking calendar. Empty = the booking page shows the enquiry form instead. */
  calendly: env(process.env.NEXT_PUBLIC_CALENDLY_URL),
  consultationValue: Number(env(process.env.NEXT_PUBLIC_CONSULTATION_VALUE, "175")) || 175,
  /** Company social profiles — each is hidden until its URL is set in the environment. */
  socials: {
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    x: env(process.env.NEXT_PUBLIC_X_URL),
  },
};

/** tel: link from any phone format ("+91 97790-68220" → "tel:+919779068220"). */
export const telHref = (phone: string = SITE.phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Replace {{EMAIL}} / {{PHONE}} / {{CITY}} / {{URL}} / {{DOMAIN}} placeholders in copy with the live contact details. */
export function withContacts<T>(value: T): T {
  if (typeof value === "string") {
    return value
      .replaceAll("{{EMAIL}}", SITE.email)
      .replaceAll("{{PHONE}}", SITE.phone)
      .replaceAll("{{CITY}}", SITE.city)
      .replaceAll("{{URL}}", SITE.url)
      .replaceAll("{{DOMAIN}}", SITE.url.replace(/^https?:\/\//, "")) as T;
  }
  if (Array.isArray(value)) return value.map((v) => withContacts(v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withContacts(v)])) as T;
  }
  return value;
}

export type NavLink = { label: string; href: string; description?: string };

export type NavItem = {
  label: string;
  href: string;
  /** "services" renders the grouped services mega-menu; "list" a compact dropdown. */
  panel?: "services" | "list";
  items?: NavLink[];
};

export const SEO_LINKS: NavLink[] = [
  { label: "SEO Standards", href: "/seo-standards", description: "How search works — the full framework" },
  { label: "Technical SEO", href: "/technical-seo", description: "Crawling, indexing, speed & structure" },
  { label: "On-Page SEO", href: "/on-page-seo", description: "Intent, content, titles & internal links" },
  { label: "Off-Page SEO", href: "/off-page-seo", description: "Earned links, PR & reputation" },
  { label: "SEO Services", href: "/seo", description: "Audit, strategy and implementation" },
  { label: "XML Sitemap", href: "/xml-sitemap", description: "What to include and how to submit" },
  { label: "Robots.txt", href: "/robots-txt", description: "Crawler rules done right" },
];

export const RESOURCE_LINKS: NavLink[] = [
  { label: "Resources hub", href: "/resources", description: "Every guide, tool and checklist" },
  { label: "FAQ", href: "/faq", description: "Straight answers, by topic" },
  { label: "Free tools", href: "/tools", description: "Generators & calculators" },
  { label: "Industries", href: "/industries", description: "What we do, sector by sector" },
  { label: "Journal", href: "/blog", description: "Notes from the studio" },
  { label: "Comparisons", href: "/compare", description: "Weigh up your options" },
];

export const COMPANY_LINKS: NavLink[] = [
  { label: "About", href: "/about", description: "The team & how we work" },
  { label: "Clients", href: "/clients", description: "Work, in clients' words" },
  { label: "Book a call", href: "/book-consultation", description: "Free 30-minute consultation" },
];

/**
  Main navigation; each heading opens its sub-pages.
*/
export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", panel: "services" },
  {
    label: "About",
    href: "/about",
    panel: "list",
    items: [
      { label: "About SmartWebCare", href: "/about", description: "Mission, team and philosophy" },
      { label: "Our story", href: "/about/our-story", description: "Why we exist and what we build" },
      { label: "Founder", href: "/about/founders", description: "Jatin Gupta & achievements" },
      { label: "How we work", href: "/about/how-we-work", description: "Process, updates & reporting" },
      { label: "Our values", href: "/about/values", description: "The principles behind the work" },
      { label: "Why SmartWebCare", href: "/about/why-smartwebcare", description: "An honest fit check" },
    ],
  },
  {
    label: "Achievements",
    href: "/clients",
    panel: "list",
    items: [
      { label: "Achievements & recognition", href: "/clients", description: "Jatin Gupta's awards and milestones" },
      { label: "Working with us", href: "/clients/working-with-us", description: "What being a client is like" },
      { label: "How we measure results", href: "/clients/how-we-measure-results", description: "Metrics that matter" },
    ],
  },
  {
    label: "Insights",
    href: "/insights",
    panel: "list",
    items: [
      { label: "All insights", href: "/insights", description: "Current guides for founders" },
      { label: "AI & Automation", href: "/insights/topic/ai-automation", description: "Agents, WhatsApp, AI receptionists" },
      { label: "Search, AEO & GEO", href: "/insights/topic/search-visibility", description: "Google, AI answers, local SEO" },
      { label: "Social & Content", href: "/insights/topic/social-content", description: "Instagram, LinkedIn, YouTube" },
      { label: "Brand & Growth", href: "/insights/topic/brand-growth", description: "Branding, data and budgets" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    panel: "list",
    items: [
      { label: "Contact us", href: "/contact", description: "Form, WhatsApp, phone & email" },
      { label: "Book a consultation", href: "/book-consultation", description: "Free 30-minute call" },
      { label: "Project brief guide", href: "/contact/project-brief", description: "What to share before we talk" },
      { label: "Contact FAQ", href: "/contact/faq", description: "Response times & next steps" },
    ],
  },
];

/** Footer columns. */
export const FOOTER_NAV = {
  quick: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Achievements", href: "/clients" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
    { label: "Sitemap", href: "/site-map" },
  ],
  services: [
    { label: "AI Agents & Automations", href: "/ai-agents" },
    { label: "Personal Branding", href: "/personal-branding" },
    { label: "Social Media Marketing", href: "/social-media-marketing" },
    { label: "Performance Marketing", href: "/performance-marketing" },
    { label: "Brand Playbook", href: "/brand-playbook" },
    { label: "Video & Graphic Design", href: "/graphic-design" },
  ],
  insights: [
    { label: "All insights", href: "/insights" },
    { label: "AI & Automation", href: "/insights/topic/ai-automation" },
    { label: "Search, AEO & GEO", href: "/insights/topic/search-visibility" },
    { label: "Social & Content", href: "/insights/topic/social-content" },
    { label: "Brand & Growth", href: "/insights/topic/brand-growth" },
    { label: "Free tools", href: "/tools" },
  ],
  /** Small bottom row: legal + the SEO/AEO/GEO resources. */
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "SEO Guides", href: "/resources" },
    { label: "FAQ", href: "/faq" },
  ],
} as const;
