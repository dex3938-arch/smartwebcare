/*
  Home / brand content for SmartWebCare, founded by Jatin Gupta.
  Only true, checkable statements: no client numbers, ratings or testimonials until
  SmartWebCare has its own to publish.
*/

export const HERO = {
  eyebrow: "AI · Software · Marketing · Made in India",
  headline: ["Grow Your Brand", "With SmartWebCare"],
  lead:
    "SmartWebCare, founded by Jatin Gupta, brings websites, AI tools and marketing together for growing businesses — from startup strategy and MVPs to branding, PR and growth.",
};

/** Hero cards — facts about the offer, not client numbers. */
export const STATS = [
  { value: 28, suffix: "", label: "Services under one roof" },
  { value: 14, suffix: "", label: "Areas of founder expertise" },
  { value: 9, suffix: "", label: "Free marketing tools" },
] as const;

/** Trust strip under the hero. */
export const TRUST = [
  { icon: "lock", title: "Confidential", body: "Your ideas stay with us" },
  { icon: "message", title: "WhatsApp-First", body: "Direct, human replies" },
  { icon: "award", title: "Award-recognised founder", body: "Jatin Gupta, honoured at industry events" },
  { icon: "rocket", title: "Startup to scale", body: "From MVP to steady growth" },
  { icon: "clock", title: "Quick replies", body: "Call or WhatsApp us" },
  { icon: "flag", title: "Made in India", body: "Serving India and abroad" },
] as const;

/** Services section intro. */
export const SERVICES_INTRO = {
  heading: "Let's Grow Your Brand",
  lead:
    "Websites, AI, branding and marketing under one roof — planned together so every piece pulls in the same direction, from your first idea to steady growth.",
  bestSellers: ["ai-agents", "web-development", "personal-branding"],
};

/** Free consultation block. */
export const CONSULT = {
  badge: "Free consultation",
  title: "Talk to SmartWebCare for 30 minutes",
  worth: "",
  lead: "Tell us where your business is and where you want it to go — you'll leave with a clear next step, whether or not we work together.",
  facts: [
    { label: "Consultation", value: "30 minutes, free" },
    { label: "Follow-up", value: "By call or WhatsApp" },
  ],
  cta: "Book Your Free Consultation",
  note: "No obligation — just honest advice",
};

/** Contact block. */
export const CONTACT = {
  eyebrow: "Get In Touch",
  title: "Let's Chat on WhatsApp!",
  lead: "Skip the form-filling and message us directly. We'll get back to you on WhatsApp or by phone to talk through your idea.",
  features: ["Quick Replies", "Direct Chat", "No Forms"],
  cta: "Message Us on WhatsApp",
  note: "Prefer to talk? Tap Call and speak to the team.",
};

export const MARQUEE = [
  "Startup consulting",
  "MVP development",
  "AI agents & automation",
  "Marketing & branding",
  "Influencer marketing",
  "PR & digital",
  "Performance marketing",
  "IT consulting",
];

export const PROMISES = [
  { title: "Quick replies", body: "Call or WhatsApp — you'll reach a person, not a ticket queue." },
  { title: "WhatsApp-first", body: "Direct, human communication from day one." },
  { title: "Confidential", body: "Your ideas and numbers stay with us." },
  { title: "Made in India", body: "Supporting businesses in India and abroad." },
] as const;

/** "Why SmartWebCare" — shown as glass cards (icon + point). */
export const WHY = {
  eyebrow: "Why SmartWebCare",
  heading: "One partner for your website, AI and growth.",
  points: [
    { icon: "award", title: "Founder-led by Jatin Gupta, recognised at industry award ceremonies" },
    { icon: "rocket", title: "Startup know-how: consulting, mentoring and MVPs built in" },
    { icon: "sparkles", title: "Websites, AI and marketing planned as one system" },
    { icon: "message", title: "WhatsApp-first: direct, quick and reachable" },
    { icon: "users", title: "Human-first communication, client-first culture" },
    { icon: "target", title: "Clear scopes, honest reporting, work delivered as promised" },
  ],
  closer: "With SmartWebCare, one team owns the whole picture — and answers for it.",
} as const;

export const ABOUT = {
  eyebrow: "About SmartWebCare",
  mission:
    "SmartWebCare is an AI, software and marketing agency founded by Jatin Gupta to help businesses build, launch and grow.",
  pillarsLine: "We build what you need online. We launch it with strategy. And we grow it with purpose.",
  pillars: [
    { k: "Build", v: "Websites, apps and AI tools that work." },
    { k: "Launch", v: "Strategy, branding and PR to go to market." },
    { k: "Grow", v: "Marketing and growth that compound." },
  ],
  body: [
    "Jatin's experience spans startup consulting and mentoring, MVP development, marketing and branding, influencer and celebrity collaborations, PR and IT consulting. SmartWebCare puts that range to work for every client.",
    "We don't do templated work, and we don't disappear after onboarding. We work with you as partners, not vendors, because building a business online is a responsibility, not just a service.",
    "Whether you're launching your first product or rebuilding how you show up online, SmartWebCare is the team that makes it happen.",
  ],
  cta: "Learn More About Us",
};

/** Jatin Gupta's areas of expertise (from his own profile material). */
export const EXPERTISE = [
  "Startup Consulting",
  "Business Mentoring",
  "Equity & Debt Funding",
  "MVP Development",
  "Legal Compliance",
  "Influencer Marketing",
  "Brand Collaborations",
  "Celebrity Endorsements",
  "Event Planning",
  "Product Photoshoots",
  "Marketing & Branding",
  "PR & Digital Services",
  "Growth Hacking",
  "IT Consulting",
] as const;

/** Home "services" scroll list. */
export const SERVICE_SCROLL: { slug: string; icon: string; points?: string[] }[] = [
  { slug: "personal-branding", icon: "user" },
  { slug: "instagram-marketing", icon: "camera" },
  { slug: "linkedin-marketing", icon: "briefcase" },
  { slug: "ai-agents", icon: "bot" },
  { slug: "ai-automations", icon: "workflow" },
  { slug: "ai-receptionist", icon: "phone" },
  { slug: "social-media-marketing", icon: "share" },
  { slug: "performance-marketing", icon: "trend" },
  { slug: "whatsapp-marketing", icon: "message" },
];

export type Testimonial = {
  quote: string;
  role: string;
  context: string;
  service: string;
  outcome?: string;
};

/** Client testimonials — add SmartWebCare's own here when clients share them. */
export const TESTIMONIALS: Testimonial[] = [];

export const PROCESS = [
  { n: "01", title: "Discovery", body: "Understand your business, goals, and the audience you need to reach." },
  { n: "02", title: "Strategy", body: "Platform-specific strategy and positioning built around those goals." },
  { n: "03", title: "Build & content", body: "Websites, AI tools, design and content tailored to each channel." },
  { n: "04", title: "Launch & growth", body: "Launch, track performance, and improve for results — every month." },
] as const;
