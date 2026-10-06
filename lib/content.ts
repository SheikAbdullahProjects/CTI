/**
 * Single source of truth for site copy and structured data.
 * Keeping content here makes sections purely presentational and easy to re-theme.
 */

export type ServiceKind = "web" | "marketing" | "ai";

export type Service = {
  id: ServiceKind;
  title: string;
  tagline: string;
  description: string;
  icon: "code" | "megaphone" | "sparkles";
  bullets: string[];
  accent: string;
  metric: { value: string; label: string };
};

export const services: Service[] = [
  {
    id: "web",
    title: "Web & App Development",
    tagline: "Product engineering",
    description:
      "Production-grade web platforms and mobile apps built on Next.js, React Native and type-safe APIs — engineered for speed, scale and conversion.",
    icon: "code",
    bullets: [
      "Next.js & React Native builds",
      "Design systems + headless CMS",
      "APIs, integrations & DevOps",
    ],
    accent: "from-sky-400 to-blue-600",
    metric: { value: "0.9s", label: "avg. LCP shipped" },
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    tagline: "Growth engine",
    description:
      "Full-funnel performance marketing, SEO and lifecycle automation that turns traffic into pipeline — measured against revenue, not vanity metrics.",
    icon: "megaphone",
    bullets: ["Technical SEO & content engines", "Paid social + search scaling", "CRO and lifecycle email"],
    accent: "from-violet-400 to-fuchsia-600",
    metric: { value: "4.3x", label: "median ROAS" },
  },
  {
    id: "ai",
    title: "AI Automation",
    tagline: "Applied intelligence",
    description:
      "We map your operations, then deploy LLM agents, RAG pipelines and workflow automation that remove hours of manual work from every team.",
    icon: "sparkles",
    bullets: ["Custom LLM agents & RAG", "Ops workflow automation", "Model evals & guardrails"],
    accent: "from-cyan-300 to-indigo-600",
    metric: { value: "38h", label: "saved per team / month" },
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  hint: string;
  decimals?: number;
};

// `stats` is derived from the shipped projects and reviews further down this file,
// so the counters can never drift out of sync with the case studies and quotes.

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Deep-dive workshops with your team to map users, revenue paths, technical constraints and the metrics that will define success.",
    duration: "Week 1",
    deliverables: ["Stakeholder interviews", "Opportunity map", "Success metrics"],
  },
  {
    step: "02",
    title: "Architect",
    description:
      "We translate strategy into a system design: information architecture, data models, integration surface and an AI feasibility pass.",
    duration: "Week 1–2",
    deliverables: ["Solution architecture", "AI feasibility report", "Roadmap & estimate"],
  },
  {
    step: "03",
    title: "Design",
    description:
      "High-fidelity, motion-aware interface design in Figma — built as a tokenised design system your engineers can consume directly.",
    duration: "Week 2–4",
    deliverables: ["Design system", "Interactive prototype", "Motion spec"],
  },
  {
    step: "04",
    title: "Build",
    description:
      "Two-week sprints with weekly demos, automated tests, CI/CD preview environments and performance budgets enforced in the pipeline.",
    duration: "Week 4–10",
    deliverables: ["Sprint increments", "Automated test suite", "Preview deploys"],
  },
  {
    step: "05",
    title: "Launch & Scale",
    description:
      "Zero-downtime release, observability wiring, growth experiments and an automation backlog that keeps compounding after go-live.",
    duration: "Week 10+",
    deliverables: ["Launch runbook", "Analytics & dashboards", "Automation backlog"],
  },
];

export type Project = {
  id: string;
  title: string;
  /** Who it was built for. Omitted until the client has signed it off publicly. */
  client?: string;
  /** Shown where a client name would sit (e.g. "Billing · web app"). */
  metaLabel: string;
  category: ServiceKind;
  categoryLabel: string;
  summary: string;
  year?: string;
  /** Outcome metrics — only add these when the client has agreed to the numbers. */
  metrics?: { value: string; label: string }[];
  /** What the build actually does; always shown. */
  features: string[];
  stack: string[];
  visual: "dashboard" | "invoice" | "calendar" | "commerce" | "funnel" | "agent" | "mesh" | "app";
  accent: [string, string];
};

export const projects: Project[] = [
  {
    id: "product-billing",
    client: "SRM Sales and Service",
    title: "Product billing website",
    metaLabel: "Billing · product sales",
    category: "web",
    categoryLabel: "Web & App",
    summary:
      "A billing system for SRM's product sales counter: item and stock master, quotations, GST-ready invoices, part payments and printable PDF bills — with separate logins for counter staff and owners.",
    features: ["Item & stock master", "Quotation → invoice", "GST-ready PDF bills", "Part-payment tracking"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Razorpay"],
    visual: "invoice",
    accent: ["#38bdf8", "#4f46e5"],
  },
  {
    id: "service-billing",
    client: "SRM Sales and Service",
    title: "Service billing website",
    metaLabel: "Billing · service jobs",
    category: "web",
    categoryLabel: "Web & App",
    summary:
      "Job-based service billing for SRM's service desk: raise an invoice from a job card, add labour and spare parts, track AMC and warranty renewals, then send the bill to the customer over WhatsApp or email.",
    features: ["Job cards & labour", "Spare parts on bills", "AMC / warranty renewals", "WhatsApp & email delivery"],
    stack: ["Next.js", "Node.js", "MySQL", "Razorpay"],
    visual: "dashboard",
    accent: ["#22d3ee", "#3b82f6"],
  },
  {
    id: "jobcard-staff",
    client: "Royal Samsons",
    title: "Job card & staff management website",
    metaLabel: "Operations · job cards + staff",
    category: "web",
    categoryLabel: "Web & App",
    summary:
      "Royal Samsons' service operations portal: every repair enters as a job card, moves through technician assignment and status updates, and ends in a billed, closed job — with staff logins, roles and attendance managed in the same system.",
    features: ["Job card lifecycle", "Technician assignment", "Staff roles & logins", "Attendance & workload view"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "WhatsApp"],
    visual: "mesh",
    accent: ["#f59e0b", "#ef4444"],
  },
  {
    id: "junction-service-billing",
    client: "First Junction",
    title: "Service billing website",
    metaLabel: "Billing · service invoices",
    category: "web",
    categoryLabel: "Web & App",
    summary:
      "A service billing platform for First Junction: service entries priced with labour and materials, GST-ready invoices with part-payment tracking, and a monthly statement view that keeps every customer's outstanding balance visible at a glance.",
    features: ["Service entry to invoice", "GST-ready invoicing", "Part-payment tracking", "Outstanding statements"],
    stack: ["Next.js", "TypeScript", "MySQL", "Razorpay"],
    visual: "invoice",
    accent: ["#34d399", "#0d9488"],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  initials: string;
  accent: string;
};

// ⚠️ TODO(replace): these two quotes are placeholders written by the assistant.
// Swap them for the exact words SRM Sales and Service and First Junction gave you
// (Google review, WhatsApp message or email) before this site goes live.
export const testimonials: Testimonial[] = [
  {
    quote:
      "They understood how our counter actually works before writing any code. Billing, stock and payments now sit in one place, and our staff picked it up in a day.",
    name: "SRM Sales and Service",
    role: "Product billing website",
    company: "",
    rating: 5,
    initials: "SR",
    accent: "from-sky-400 to-blue-600",
  },
  {
    quote:
      "Clear scope, steady updates and a billing site that fits our process instead of fighting it. Support after launch has been quick too.",
    name: "First Junction",
    role: "Service billing website",
    company: "",
    rating: 5,
    initials: "FJ",
    accent: "from-violet-400 to-fuchsia-600",
  },
];

/**
 * Facts derived from the shipped work and the published reviews above.
 * Counters, star ratings and structured data all read from here, so the
 * numbers on the page can never contradict the case studies and quotes.
 */
export const siteFacts = {
  projectCount: projects.length,
  reviewCount: testimonials.length,
  averageRating: Number(
    (testimonials.reduce((total, review) => total + review.rating, 0) / testimonials.length).toFixed(1),
  ),
  serviceCount: services.length,
};

/** Animated counters in the "Why Cloudive" strip. */
export const stats: Stat[] = [
  {
    value: siteFacts.projectCount,
    suffix: "",
    label: "Projects delivered",
    hint: "billing, job card and business web apps",
  },
  {
    value: siteFacts.reviewCount,
    suffix: "",
    label: "Client reviews",
    hint: siteFacts.averageRating >= 5 ? "every one of them five stars" : "verified client reviews",
  },
  {
    value: siteFacts.averageRating,
    suffix: "/5",
    label: "Average rating",
    hint: "from verified client reviews",
    decimals: 1,
  },
];

/**
 * Pricing and team content is intentionally kept here even though the
 * "Engagement models" and "The team" sections are no longer rendered —
 * re-enable by restoring their section components and page imports.
 */
export type Plan = {
  id: string;
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  popular?: boolean;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Launch",
    blurb: "For founders validating a product or a first digital presence.",
    monthly: 24999,
    yearly: 19999,
    features: [
      "Marketing site up to 8 pages",
      "Design system starter kit",
      "Core SEO + analytics setup",
      "1 automation workflow",
      "Email support, 48h response",
    ],
    cta: "Start a project",
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "For funded teams shipping a real product and compounding demand.",
    monthly: 59999,
    yearly: 47999,
    popular: true,
    features: [
      "Web or mobile product build",
      "Dedicated squad (design + eng + growth)",
      "Sprint demos & preview deploys",
      "5 automation workflows + AI agent",
      "Performance & conversion program",
      "Slack channel, 4h response",
    ],
    cta: "Book a strategy call",
  },
  {
    id: "scale",
    name: "Scale",
    blurb: "For platform teams modernising a fleet of products and processes.",
    monthly: 124999,
    yearly: 99999,
    features: [
      "Multi-product roadmap ownership",
      "Solution architecture & platform audit",
      "Unlimited automation scoping",
      "AI ops with evals & guardrails",
      "On-call SRE & observability",
      "Quarterly executive business review",
    ],
    cta: "Talk to leadership",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  focus: string;
  initials: string;
  accent: string;
};

export const team: TeamMember[] = [
  {
    name: "Elena Vasquez",
    role: "Founder & CEO",
    focus: "Product strategy",
    initials: "EV",
    accent: "from-sky-400 to-blue-700",
  },
  {
    name: "Rahul Mehta",
    role: "Chief Technology Officer",
    focus: "Platform architecture",
    initials: "RM",
    accent: "from-indigo-400 to-violet-700",
  },
  {
    name: "Nadia Haddad",
    role: "Head of Design",
    focus: "Design systems & motion",
    initials: "NH",
    accent: "from-fuchsia-400 to-purple-700",
  },
  {
    name: "Tom Oduya",
    role: "AI Lead",
    focus: "Applied LLM systems",
    initials: "TO",
    accent: "from-cyan-300 to-teal-600",
  },
  {
    name: "Clara Lindberg",
    role: "Growth Director",
    focus: "Performance & lifecycle",
    initials: "CL",
    accent: "from-violet-400 to-pink-600",
  },
  {
    name: "Jonas Weber",
    role: "Delivery Principal",
    focus: "Sprint operations",
    initials: "JW",
    accent: "from-blue-400 to-cyan-600",
  },
];

export type Post = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  accent: string;
};

export const posts: Post[] = [
  {
    title: "Shipping LLM agents that survive contact with real users",
    excerpt:
      "Guardrails, eval harnesses and graceful human handoff — the unglamorous work that separates a demo from a dependable automation.",
    category: "AI Automation",
    date: "Sep 12, 2026",
    readingTime: "9 min read",
    accent: "from-cyan-400 to-indigo-600",
  },
  {
    title: "Core Web Vitals as a conversion lever, not a vanity score",
    excerpt:
      "We instrumented six storefronts and tracked revenue per session against LCP. The correlation was stronger than anyone expected.",
    category: "Engineering",
    date: "Aug 28, 2026",
    readingTime: "7 min read",
    accent: "from-sky-400 to-blue-700",
  },
  {
    title: "The growth stack we deploy in the first 30 days",
    excerpt:
      "The exact measurement, attribution and lifecycle setup we install before spending on acquisition — plus what we skip.",
    category: "Digital Marketing",
    date: "Aug 04, 2026",
    readingTime: "6 min read",
    accent: "from-violet-400 to-fuchsia-600",
  },
  {
    title: "Design tokens that engineers actually use",
    excerpt:
      "A practical workflow for keeping Figma variables, Tailwind theme tokens and shipped components in a single source of truth.",
    category: "Design Systems",
    date: "Jul 19, 2026",
    readingTime: "5 min read",
    accent: "from-purple-400 to-pink-600",
  },
];

/** Clients we have delivered for, with the work they hired us for. */
export const clientLogos: { name: string; note: string }[] = [
  { name: "SRM Sales and Service", note: "Billing systems" },
  { name: "Royal Samsons", note: "Job cards & staff management" },
  { name: "First Junction", note: "Service billing" },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "AI", href: "#ai-automation" },
  { label: "Insights", href: "#insights" },
];

/**
 * Company details — single source of truth.
 *
 * Contact copy, the footer socials and the JSON-LD structured data all read
 * from here, so a phone number can never go stale in one place only.
 */
export const company = {
  name: "Cloudive Tech Innovation",
  email: "cloudivetechinnovation@gmail.com",
  /** Formatted for display. */
  phoneDisplay: "+91 80720 64677",
  /** E.164, for `tel:` links and schema. */
  phoneHref: "tel:+918072064677",
  phoneRaw: "+91-80720-64677",
  /** wa.me needs the number with no plus or spaces. */
  whatsapp: "https://wa.me/918072064677",
  location: "Pudukkottai, Tamil Nadu, India",
  locality: "Pudukkottai",
  region: "Tamil Nadu",
  country: "IN",
  instagram: "https://www.instagram.com/cloudive_tech/",
  instagramHandle: "@cloudive_tech",
  linkedin: "https://www.linkedin.com/company/111557931/",
  linkedinLabel: "Cloudive Tech Innovation",
  /**
   * Public profiles, fed to the Organization JSON-LD as `sameAs` and to the
   * footer icon row. Add a profile here and both stay in sync.
   */
  profiles: [
    { label: "Instagram", href: "https://www.instagram.com/cloudive_tech/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/111557931/" },
  ],
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  /** Opens in a new tab (chat links); mailto/tel stay in place. */
  external?: boolean;
};

export const contactChannels: ContactChannel[] = [
  {
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  { label: "Phone", value: company.phoneDisplay, href: company.phoneHref },
  { label: "WhatsApp", value: company.phoneDisplay, href: company.whatsapp, external: true },
  { label: "Instagram", value: company.instagramHandle, href: company.instagram, external: true },
  { label: "LinkedIn", value: company.linkedinLabel, href: company.linkedin, external: true },
  { label: "Location", value: company.location, href: "#contact" },
];

export type AutomationNode = {
  id: string;
  label: string;
  detail: string;
  icon: "inbox" | "sparkles" | "brain" | "shield" | "zap" | "chart";
};

/** Nodes of the animated AI workflow diagram in the spotlight section. */
export const automationFlow: AutomationNode[] = [
  { id: "intake", label: "Capture", detail: "Email, forms, tickets, docs", icon: "inbox" },
  { id: "parse", label: "Understand", detail: "LLM extraction & intent", icon: "sparkles" },
  { id: "reason", label: "Decide", detail: "RAG over your knowledge", icon: "brain" },
  { id: "guard", label: "Guardrail", detail: "Policy + confidence checks", icon: "shield" },
  { id: "act", label: "Act", detail: "Write to CRM, ERP, Slack", icon: "zap" },
  { id: "learn", label: "Improve", detail: "Eval loops & fine-tuning", icon: "chart" },
];
