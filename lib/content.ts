/**
 * Single source of truth for site copy and structured data.
 * Keeping content here makes sections purely presentational and easy to re-theme.
 *
 * The site is written for shop owners and small business clients, so copy stays
 * plain: what we build, what it does for them, what it costs them to get started.
 */

export type ServiceKind = "billing" | "ecommerce" | "operations";

export type Service = {
  id: ServiceKind;
  title: string;
  tagline: string;
  description: string;
  icon: "receipt" | "store" | "support";
  bullets: string[];
  accent: string;
};

export const services: Service[] = [
  {
    id: "billing",
    title: "Billing & inventory software",
    tagline: "For shops",
    description:
      "Software that runs your counter: make a bill in seconds, keep stock up to date, and see what sold today without opening a notebook.",
    icon: "receipt",
    bullets: [
      "GST invoices, quotations and print-outs",
      "Item, price and stock management",
      "Part payments and customer balances",
    ],
    accent: "from-sky-400 to-blue-600",
  },
  {
    id: "ecommerce",
    title: "Websites & online stores",
    tagline: "For selling online",
    description:
      "A simple, fast website for your business or an online store your customers can order from on their phone.",
    icon: "store",
    bullets: ["Business website with your contact details", "Online store with cart and checkout", "Easy admin to add products and prices"],
    accent: "from-violet-400 to-fuchsia-600",
  },
  {
    id: "operations",
    title: "Staff & job tracking",
    tagline: "For daily work",
    description:
      "Track every job, repair or service from entry to completion, so nothing is forgotten and every staff member knows what to do next.",
    icon: "support",
    bullets: ["Job cards and status updates", "Staff logins and roles", "Attendance and workload at a glance"],
    accent: "from-cyan-300 to-indigo-600",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  hint: string;
  decimals?: number;
};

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
    title: "Talk",
    description:
      "A short call or WhatsApp chat about your shop: what you sell, how billing works today and what you want to stop doing on paper.",
    duration: "Day 1",
    deliverables: ["Short call", "Clear list of what you need"],
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We send one page: exactly what the software will do, how long it will take and the price. You approve before we start.",
    duration: "Day 2–3",
    deliverables: ["Fixed price", "Timeline"],
  },
  {
    step: "03",
    title: "Build",
    description:
      "We build it and show you a working demo each week, so you can correct anything while it is still easy to change.",
    duration: "2–6 weeks",
    deliverables: ["Weekly demo", "Your feedback added"],
  },
  {
    step: "04",
    title: "Handover",
    description:
      "We install it, enter your items and staff, train your team on it, and stay reachable for questions after launch.",
    duration: "After launch",
    deliverables: ["Staff training", "Support after launch"],
  },
];

export type Project = {
  id: string;
  title: string;
  /** Who it was built for. */
  client?: string;
  /** Shown where a client name would sit (e.g. "Billing · electronics shop"). */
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
    id: "srm-electronics",
    client: "SRM Electronics",
    title: "Electronics billing software",
    metaLabel: "Billing · electronics shop",
    category: "billing",
    categoryLabel: "Billing software",
    summary:
      "Billing software for an electronics shop: add items and prices, make a bill or quotation, record part payments and print a GST invoice. Counter staff and the owner each get their own login.",
    features: [
      "Billing and quotations",
      "Item and stock master",
      "GST invoices, print and share",
      "Part payments and balances",
    ],
    stack: ["Next.js", "TypeScript", "MySQL"],
    visual: "invoice",
    accent: ["#38bdf8", "#4f46e5"],
  },
  {
    id: "dht-recharge",
    client: "DHT",
    title: "Recharge billing & maintenance",
    metaLabel: "Billing · recharge and repairs",
    category: "billing",
    categoryLabel: "Billing software",
    summary:
      "A recharge and service billing system: record daily recharge entries, keep customer dues in one place, and track every maintenance job until it is closed and billed.",
    features: [
      "Daily recharge entries",
      "Customer dues and history",
      "Maintenance job register",
      "Monthly billing reports",
    ],
    stack: ["Next.js", "Node.js", "MySQL"],
    visual: "dashboard",
    accent: ["#22d3ee", "#3b82f6"],
  },
  {
    id: "royal-jobcards",
    client: "Royal",
    title: "Job card & staff management",
    metaLabel: "Operations · job cards and staff",
    category: "operations",
    categoryLabel: "Operations",
    summary:
      "A service operations portal: every repair enters as a job card, moves through technician assignment and status updates, and ends as a billed, closed job. Staff logins, roles and attendance sit in the same system.",
    features: [
      "Job card lifecycle",
      "Technician assignment",
      "Staff roles and logins",
      "Attendance and workload view",
    ],
    stack: ["Next.js", "Node.js", "MySQL", "WhatsApp"],
    visual: "mesh",
    accent: ["#f59e0b", "#ef4444"],
  },
  {
    id: "balaji-crackers",
    client: "Balaji Crackers",
    title: "Crackers online store",
    metaLabel: "Online store · crackers",
    category: "ecommerce",
    categoryLabel: "Online store",
    summary:
      "An online crackers shop: a product list with prices and offers, cart and checkout, and order confirmation for the customer. The owner gets a simple admin screen to add products, change stock and see every order.",
    features: [
      "Product list with prices and offers",
      "Cart and checkout",
      "Order confirmation",
      "Admin for products and orders",
    ],
    stack: ["Next.js", "TypeScript", "Node.js"],
    visual: "commerce",
    accent: ["#fb923c", "#ef4444"],
  },
  {
    id: "genziio",
    client: "Genziio",
    title: "Menswear billing & inventory",
    metaLabel: "Billing · clothing store",
    category: "billing",
    categoryLabel: "Billing software",
    summary:
      "Billing and stock control for a menswear shop: stock kept size and colour wise, quick counter billing, purchase entries and a daily sales report the owner can check from the phone.",
    features: [
      "Size and colour wise stock",
      "Fast counter billing",
      "Purchase and stock updates",
      "Daily sales reports",
    ],
    stack: ["Next.js", "TypeScript", "MySQL"],
    visual: "app",
    accent: ["#818cf8", "#6366f1"],
  },
  {
    id: "super-cakes",
    client: "Super Cakes",
    title: "Shop billing & inventory",
    metaLabel: "Billing · bakery",
    category: "billing",
    categoryLabel: "Billing software",
    summary:
      "Billing and inventory for a cake shop: take counter and advance orders, print bills, track ingredients and finished stock, and see what sold each day.",
    features: [
      "Counter and advance orders",
      "Bill printing",
      "Ingredient and stock tracking",
      "Daily sales summary",
    ],
    stack: ["Next.js", "TypeScript", "MySQL"],
    visual: "calendar",
    accent: ["#f472b6", "#db2777"],
  },
];

/** Clients we have delivered for, with the work they hired us for. */
export const clientLogos: { name: string; note: string }[] = [
  { name: "SRM Electronics", note: "Billing software" },
  { name: "DHT", note: "Recharge billing & maintenance" },
  { name: "Royal", note: "Job cards & staff management" },
  { name: "Balaji Crackers", note: "Online store" },
  { name: "Genziio", note: "Billing & inventory" },
  { name: "Super Cakes", note: "Billing & inventory" },
];

/**
 * Facts derived from the shipped work above.
 * Counters and structured data read from here, so the numbers on the page
 * can never contradict the case studies.
 */
export const siteFacts = {
  projectCount: projects.length,
  clientCount: clientLogos.length,
  serviceCount: services.length,
};

/** Animated counters in the "Why us" strip. */
export const stats: Stat[] = [
  {
    value: siteFacts.projectCount,
    suffix: "",
    label: "Projects delivered",
    hint: "billing, inventory and online store software",
  },
  {
    value: siteFacts.clientCount,
    suffix: "",
    label: "Client businesses",
    hint: "shops and small companies in Tamil Nadu",
  },
];

export const navLinks = [
  { label: "What we do", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "How it works", href: "#process" },
  { label: "Why us", href: "#why-us" },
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
