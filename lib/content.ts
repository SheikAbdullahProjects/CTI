/**
 * Single source of truth for site copy and structured data.
 *
 * Written for shop owners and small business clients: plain words for what we
 * do, what it costs to start and what happens after launch.
 */

export type ProjectCategory = "billing" | "ecommerce" | "operations" | "booking";

export type Service = {
  id: "web" | "ads" | "ai";
  title: string;
  tagline: string;
  description: string;
  icon: "web" | "ads" | "ai";
  bullets: string[];
  accent: string;
};

export const services: Service[] = [
  {
    id: "web",
    title: "Websites, apps & billing software",
    tagline: "For shops & businesses",
    description:
      "Business websites, online stores and custom software for billing, stock, appointments and staff — built around how your business works today.",
    icon: "web",
    bullets: [
      "Business websites & online stores",
      "Billing, stock & booking software",
      "Staff logins, roles and reports",
    ],
    accent: "from-sky-400 to-blue-600",
  },
  {
    id: "ads",
    title: "Google & Meta performance ads",
    tagline: "More leads & sales",
    description:
      "Performance marketing for businesses that want more enquiries and orders. We plan the ads, track every lead and report the numbers that matter each month.",
    icon: "ads",
    bullets: [
      "Google Search & Performance Max ads",
      "Facebook & Instagram ads (Meta)",
      "Tracking, landing pages & monthly reports",
    ],
    accent: "from-violet-400 to-fuchsia-600",
  },
  {
    id: "ai",
    title: "AI automation",
    tagline: "Less repeat work",
    description:
      "Simple automation for the repeat work: replying to common customer questions, collecting enquiries in one place and sending reminders on time.",
    icon: "ai",
    bullets: [
      "WhatsApp & enquiry auto-replies",
      "Leads collected into Google Sheets",
      "Automatic reminders & daily reports",
    ],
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
      "A short call or WhatsApp chat about your business: what you sell, where you lose time or leads, and what you want to fix first.",
    duration: "Day 1",
    deliverables: ["Short call", "Clear list of what you need"],
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We send one page: exactly what we will do, how long it will take and the price. You approve before we start.",
    duration: "Day 2–3",
    deliverables: ["Fixed price", "Timeline"],
  },
  {
    step: "03",
    title: "Build & launch",
    description:
      "We build the software, set up the ad campaigns or wire the automation, and show you progress every week so you can correct anything early.",
    duration: "1–6 weeks",
    deliverables: ["Weekly demo or report", "Your feedback added"],
  },
  {
    step: "04",
    title: "Handover & support",
    description:
      "We train your team, hand over all logins, and stay reachable after launch. Ad accounts and automation stay in your name.",
    duration: "After launch",
    deliverables: ["Training & handover", "Support after launch"],
  },
];

export type Project = {
  id: string;
  title: string;
  /** Client name shown on the card. */
  client?: string;
  /** Shown where a client name would sit (e.g. "Billing · electronics shop"). */
  metaLabel: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  year?: string;
  /** Outcome metrics — only add these when the client has agreed to the numbers. */
  metrics?: { value: string; label: string }[];
  /** What the build actually does; always shown. */
  features: string[];
  stack: string[];
  visual: "dashboard" | "invoice" | "calendar" | "commerce" | "mesh" | "app" | "booking";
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
  {
    id: "mayov-spa",
    client: "Mayov",
    title: "Spa booking, billing & staff",
    metaLabel: "Booking · spa and salon",
    category: "booking",
    categoryLabel: "Booking software",
    summary:
      "Spa management software: customers book appointments, the front desk sees today's schedule at a glance, bills are made at checkout, and staff see their own appointments, attendance and duties.",
    features: [
      "Appointment booking",
      "Today's schedule view",
      "Billing and part payments",
      "Staff logins, roles and attendance",
    ],
    stack: ["Next.js", "TypeScript", "MySQL"],
    visual: "booking",
    accent: ["#2dd4bf", "#0ea5e9"],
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
  { name: "Mayov", note: "Spa booking & billing" },
];

/** Businesses currently running Google / Meta ad campaigns with us. */
export const marketingClientCount = 10;

export const siteFacts = {
  projectCount: projects.length,
  clientCount: clientLogos.length,
  serviceCount: services.length,
  marketingClientCount,
};

export const stats: Stat[] = [
  {
    value: siteFacts.projectCount,
    suffix: "",
    label: "Web & app projects delivered",
    hint: "billing, stock, booking and online stores",
  },
  {
    value: siteFacts.marketingClientCount,
    suffix: "+",
    label: "Businesses run ads with us",
    hint: "Google and Meta performance campaigns",
  },
];

export const navLinks = [
  { label: "What we do", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "How it works", href: "#process" },
  { label: "Questions", href: "#faq" },
];

export type Faq = { question: string; answer: string };

/** Short answers shown on the page and fed to Google as FAQ structured data. */
export const faqs: Faq[] = [
  {
    question: "What services does Cloudive Tech Innovation offer?",
    answer:
      "We provide three services: web and app development (websites, online stores, billing, stock, booking and staff software), social media performance marketing on Google Ads and Meta (Facebook and Instagram) ads, and AI automation for repeat tasks like replies and reminders.",
  },
  {
    question: "How much does a website or billing software cost?",
    answer:
      "It depends on what you need, so we send one page with a fixed price before any work starts. Small business websites usually cost less, and larger software with billing, stock and staff logins costs more. There are no hidden charges after you approve the price.",
  },
  {
    question: "Do you run Google Ads and Meta ads?",
    answer:
      "Yes. We manage Google Search, Performance Max and Meta (Facebook and Instagram) ad campaigns for 10+ businesses. We handle campaign setup, ad creatives with your approval, conversion tracking, landing pages and a simple monthly report.",
  },
  {
    question: "How long does it take to build software or launch ads?",
    answer:
      "Most billing, inventory, booking and job-card software is ready in 2 to 6 weeks, depending on how much you want in the first version. A website can be ready in 1 to 2 weeks. Ad campaigns usually go live within 3 to 5 working days after we agree the plan.",
  },
  {
    question: "Do you work with businesses outside Tamil Nadu?",
    answer:
      "Yes. We are based in Pudukkottai, Tamil Nadu and work with clients across India. Calls, demos and support all happen over phone, WhatsApp and video calls, so location is not a problem.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We train your staff, hand over all logins and accounts, and stay reachable on WhatsApp for questions and small changes. Ad accounts and automation tools stay in your name, so you keep full control.",
  },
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
  whatsappEnquiry:
    "https://wa.me/918072064677?text=" +
    encodeURIComponent("Hi Cloudive, I would like to know about your services."),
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
    label: "WhatsApp",
    value: company.phoneDisplay,
    href: company.whatsappEnquiry,
    external: true,
  },
  { label: "Phone", value: company.phoneDisplay, href: company.phoneHref },
  {
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  { label: "Instagram", value: company.instagramHandle, href: company.instagram, external: true },
  { label: "LinkedIn", value: company.linkedinLabel, href: company.linkedin, external: true },
  { label: "Location", value: company.location, href: "#contact" },
];
