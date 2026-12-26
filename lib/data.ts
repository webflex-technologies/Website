export const site = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
};

// [division, value, offerings, deliverable]
export const services: [string, string, string[], string][] = [
  ["Web and digital development", "A presence that earns trust and turns visits into enquiries.", ["Business websites", "Web applications", "Landing pages", "Online enquiry flows"], "A responsive site or app, ready to launch, with handover notes."],
  ["Business process automation", "Give your team its hours back.", ["Repetitive task automation", "Excel and PDF workflows", "Tool integrations", "Scheduled jobs"], "A working automation with checks for the cases that need a person."],
  ["Artificial intelligence solutions", "Intelligence applied where it is useful.", ["Assistants and search", "Document understanding", "Computer vision", "AI added to existing apps"], "An AI feature tested on your examples, with its limits explained."],
  ["Custom software development", "Software that follows the way you work.", ["Internal tools", "Customer portals", "APIs and backends", "Workflow systems"], "An application built to your scope, with its source code."],
  ["Data intelligence and analytics", "Turn scattered information into decisions.", ["Data extraction", "Cleaning and processing", "Dashboards", "Automated reports"], "Structured data and a report or dashboard you can rerun."],
  ["Research, innovation and prototyping", "Find out whether an idea works before betting on it.", ["Feasibility research", "MVPs", "Technical experiments", "Applied R&D concepts"], "Findings, a recommendation and a prototype where it helps."],
];

export const audiences = [
  ["Businesses", "Manual work and disconnected tools slow you down."],
  ["Startups", "You need a first version to put in front of users."],
  ["Entrepreneurs", "You have an idea and need a technical route to it."],
  ["Content creators", "Editing, publishing and admin eat your creative time."],
  ["Professionals", "Your expertise deserves a credible home and less paperwork."],
  ["Organizations", "Information is spread across files, people and systems."],
  ["Individuals", "You have a specific problem no ready-made app solves."],
];

export interface SolutionItem {
  title: string;
  tag: string;
  problem: string;
  solution: string;
  receives: string;
  capabilities: string[];
}

export const solutions: SolutionItem[] = [
  {
    title: "Business websites and ecommerce platforms",
    tag: "Capability example",
    problem: "Outdated or generic websites fail to communicate credibility, load slowly on mobile, and lose potential enquiries or sales.",
    solution: "A fast, custom-designed website or online storefront structured around your offerings, clear calls to action, and seamless enquiry or checkout flows.",
    receives: "A responsive, production-ready website or storefront with SEO fundamentals, enquiry/order handling, and handover documentation.",
    capabilities: ["Custom responsive design", "Product & catalogue management", "Enquiry & checkout flows", "Performance & SEO setup"],
  },
  {
    title: "Custom web applications and dashboards",
    tag: "Capability example",
    problem: "Teams outgrow spreadsheets and off-the-shelf tools when managing operations, client portals, or multi-step internal workflows.",
    solution: "A tailored web application with role-based views, clean data tables, and real-time operational dashboards built around your exact process.",
    receives: "A secure web application, database schema, deployment setup, and full source code ownership.",
    capabilities: ["Role-based portals", "Interactive data tables", "Operational KPI views", "Authentication & permissions"],
  },
  {
    title: "Business process automation systems",
    tag: "Capability example",
    problem: "Hours are lost every week copying data between emails, spreadsheets, PDFs, and separate software tools.",
    solution: "Automated pipelines that capture inputs, validate rules, transform files, and trigger actions across your existing tools on schedule or on demand.",
    receives: "A reliable automation workflow with error handling, activity logs, and clear fallback rules for edge cases.",
    capabilities: ["Scheduled & event triggers", "Excel & PDF processing", "Cross-tool syncing", "Exception & alert handling"],
  },
  {
    title: "AI-powered assistants and business tools",
    tag: "Capability example",
    problem: "Staff and customers spend too much time searching through long documents, policies, or support histories for answers.",
    solution: "A focused AI assistant grounded in your business documents and rules, capable of answering questions, summarizing records, or drafting responses.",
    receives: "An evaluated AI tool integrated into your workflow, tested against your real examples with clear guardrails.",
    capabilities: ["Document search & Q&A", "Structured summarization", "Workflow-embedded AI", "Accuracy & limit testing"],
  },
  {
    title: "Data extraction and reporting systems",
    tag: "Capability example",
    problem: "Valuable information is locked inside invoices, reports, web sources, or scattered files, making regular reporting slow and error-prone.",
    solution: "An automated extraction and cleaning pipeline that structures raw inputs into consistent datasets and generates repeatable reports.",
    receives: "Clean structured outputs (CSV, Excel, or database) and an automated reporting view you can rerun anytime.",
    capabilities: ["Document & web extraction", "Data cleaning & validation", "Automated report generation", "Repeatable export pipelines"],
  },
  {
    title: "Custom software and integrations",
    tag: "Capability example",
    problem: "Critical business systems—CRM, accounting, inventory, or legacy tools—do not talk to each other, creating silos and duplicate entry.",
    solution: "Custom middleware, APIs, and backend services that connect your software stack reliably and extend it where off-the-shelf tools stop.",
    receives: "Documented APIs or integration services, monitoring hooks, and maintainable source code.",
    capabilities: ["REST & webhook APIs", "Third-party integrations", "Background job workers", "Custom backend logic"],
  },
];

export const whyWebFlex: [string, string][] = [
  ["Problem-first engineering", "We start by understanding your operational bottleneck, then choose the simplest technology that solves it reliably."],
  ["Direct founder-led execution", "You work directly with the person designing and building your solution—no layers of translation or handoffs."],
  ["Scoped, visible delivery", "Work moves in clear stages with realistic test inputs so you see progress before launch."],
  ["Built for ownership", "You receive clean, maintainable systems and clear handover notes—not black-box lock-in."],
];

export interface ConceptItem {
  title: string;
  category: string;
  description: string;
  image: string;
}

export const concepts: ConceptItem[] = [
  {
    title: "LensNest: Wilder World in Focus",
    category: "Photography & Editorial",
    description: "An immersive visual showcase pairing full-bleed wildlife imagery with restrained editorial typography.",
    image: "/concepts/LensNest_ Wilder World in Focus.png",
  },
  {
    title: "NexaBank Neo-Dark Financial Dashboard",
    category: "Fintech & Analytics",
    description: "A high-contrast financial interface designed for clear cash-flow tracking, card controls, and account oversight.",
    image: "/concepts/NexaBank Neo-Dark Financial Dashboard-1.png",
  },
  {
    title: "The Tamarind Table Restaurant Website",
    category: "Hospitality & Dining",
    description: "A warm, atmospheric dining experience built around curated menus, storytelling, and table reservations.",
    image: "/concepts/The Tamarind Table Restaurant Website-4.png",
  },
  {
    title: "Wanderly Travel Dashboard",
    category: "Travel & Planning",
    description: "An organized itinerary and trip-management workspace bringing routes, stays, and budgets into one view.",
    image: "/concepts/Wanderly Travel Dashboard-5.png",
  },
  {
    title: "Bookify Appointment Dashboard",
    category: "Scheduling & Operations",
    description: "A streamlined booking and calendar interface for managing client sessions, availability, and reminders.",
    image: "/concepts/Bookify Appointment Dashboard-3.png",
  },
  {
    title: "IronFit Gym: Stronger Than Yesterday",
    category: "Fitness & Membership",
    description: "A bold, energetic fitness platform highlighting training programs, coaching, and membership sign-ups.",
    image: "/concepts/IronFit Gym_ Stronger Than Yesterday-2.png",
  },
  {
    title: "Learnify Dark-Themed Learning Dashboard",
    category: "EdTech & E-Learning",
    description: "A focused dark-mode learning environment structured around course progress, modules, and study milestones.",
    image: "/concepts/Learnify Dark-Themed Learning Dashboard-6.png",
  },
];
