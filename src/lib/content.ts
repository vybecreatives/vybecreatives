export type ServiceIconKey = "palette" | "monitor" | "brain" | "smartphone" | "layers";

export type Service = {
  id: string;
  number: string;
  icon: ServiceIconKey;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problemSolved: string;
  suitableFor: string;
  items: string[];
  relatedIds: string[];
};

export const services: Service[] = [
  {
    id: "branding-identity",
    number: "01",
    icon: "palette",
    title: "Branding & Visual Identity",
    shortTitle: "Branding",
    tagline: "Distinctive identities built for recognition.",
    description:
      "We shape the strategy, mark, typography, and colour system that make your brand unmistakable across every touchpoint.",
    problemSolved:
      "Replaces fragmented visuals and forgettable positioning with a cohesive identity system.",
    suitableFor:
      "Founders launching a new venture or growing teams ready for a sharper market presence.",
    items: [
      "Brand Strategy",
      "Brand Positioning",
      "Logo Design",
      "Visual Identity",
      "Typography & Colour Systems",
      "Brand Guidelines",
      "Creative Direction",
    ],
    relatedIds: ["website-design-development", "ui-ux-product-design"],
  },
  {
    id: "website-design-development",
    number: "02",
    icon: "monitor",
    title: "Website Design & Development",
    shortTitle: "Websites",
    tagline: "Fast, conversion-focused websites built to stand apart.",
    description:
      "We unite strategy, UI/UX, and frontend engineering to build responsive websites with strong technical SEO and smooth motion.",
    problemSolved:
      "Eliminates slow, template-bound sites that fail to communicate value or convert visitors.",
    suitableFor:
      "Businesses and startups seeking a high-craft flagship website or custom interactive launch.",
    items: [
      "Website Strategy",
      "UI/UX Design",
      "Website Development",
      "Business Websites",
      "Landing Pages",
      "Custom Interactive Websites",
      "Responsive Development",
      "Website Optimisation",
    ],
    relatedIds: ["branding-identity", "ai-agents-automation"],
  },
  {
    id: "ai-agents-automation",
    number: "03",
    icon: "brain",
    title: "AI Agents & Automation",
    shortTitle: "AI & Automation",
    tagline: "Intelligent workflows that remove repetitive work.",
    description:
      "We design custom AI assistants, lead qualification agents, and connected workflow automations integrated with your business tools.",
    problemSolved:
      "Solves slow enquiry handling, scattered knowledge, and manual operational bottlenecks.",
    suitableFor:
      "Teams ready to automate customer support, lead routing, and internal productivity.",
    items: [
      "Custom AI Agents",
      "AI Assistants",
      "AI-Powered Customer Support",
      "Lead Qualification Automation",
      "Workflow Automation",
      "Business Process Automation",
      "AI Integrations",
    ],
    relatedIds: ["website-design-development", "mobile-app-development"],
  },
  {
    id: "mobile-app-development",
    number: "04",
    icon: "smartphone",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "From product concept to a dependable mobile app.",
    description:
      "We take mobile products through strategy, UX/UI, Android and iOS development, backend integration, testing, and deployment.",
    problemSolved:
      "Turns early app ideas into cohesive, reliable mobile products ready for real users.",
    suitableFor:
      "Founders building a mobile-first product or businesses extending services to Android and iOS.",
    items: [
      "Mobile App Strategy",
      "UI/UX Design",
      "Android Development",
      "iOS Development",
      "Cross-Platform Development (where supported)",
      "API & Backend Integration",
      "App Testing & Deployment",
    ],
    relatedIds: ["ui-ux-product-design", "ai-agents-automation"],
  },
  {
    id: "ui-ux-product-design",
    number: "05",
    icon: "layers",
    title: "UI/UX & Digital Product Design",
    shortTitle: "UI/UX Design",
    tagline: "Intuitive product experiences shaped with clarity.",
    description:
      "We craft user journeys, wireframes, interactive prototypes, and scalable design systems that make complex products effortless.",
    problemSolved:
      "Fixes confusing user flows and inconsistent interfaces that slow down adoption.",
    suitableFor:
      "Product teams, SaaS platforms, and businesses building customer portals or web apps.",
    items: [
      "User Journeys",
      "Wireframes",
      "Prototyping",
      "Interface Design",
      "Design Systems",
      "Digital Product Experiences",
    ],
    relatedIds: ["website-design-development", "mobile-app-development"],
  },
];

export const aiSpectrum = [
  {
    type: "Simple Chatbot",
    role: "Rule-based Q&A",
    summary: "Follows predefined scripts for predictable, repetitive questions.",
  },
  {
    type: "AI Assistant",
    role: "Knowledge-grounded",
    summary: "Answers nuanced questions using your curated documents and context.",
  },
  {
    type: "Autonomous Agent",
    role: "Goal-driven actions",
    summary: "Qualifies leads and triggers supported tool actions within clear guardrails.",
  },
  {
    type: "Automated Workflow",
    role: "Connected operations",
    summary: "Moves data reliably between forms, CRMs, and notifications without manual work.",
  },
] as const;

export const capabilitiesMatrix = [
  {
    number: "01",
    from: "From brand identity",
    to: "to a complete digital presence",
    description: "Strategy, visual language, and a fast website built as one cohesive system.",
    serviceId: "branding-identity",
  },
  {
    number: "02",
    from: "From repetitive tasks",
    to: "to intelligent AI workflows",
    description: "Custom AI assistants, lead qualification, and connected business automations.",
    serviceId: "ai-agents-automation",
  },
  {
    number: "03",
    from: "From an app concept",
    to: "to a functional mobile product",
    description: "UX flows, backend integration, and mobile engineering shaped for daily use.",
    serviceId: "mobile-app-development",
  },
  {
    number: "04",
    from: "From a product idea",
    to: "to an intuitive interface system",
    description: "Wireframes, interactive prototypes, and design systems built for scale.",
    serviceId: "ui-ux-product-design",
  },
] as const;

export const differentiators = [
  {
    number: "01",
    title: "Creativity backed by strategy",
    text: "Every visual and technical choice starts with what your business needs to achieve.",
  },
  {
    number: "02",
    title: "Design with purpose",
    text: "Interfaces and identities crafted to communicate clearly, not decorate.",
  },
  {
    number: "03",
    title: "Practical technology",
    text: "Fast web engineering, mobile apps, and AI workflows built for real-world reliability.",
  },
  {
    number: "04",
    title: "One connected studio",
    text: "Brand, UX, code, and automation under one roof—zero fragmented handoffs.",
  },
  {
    number: "05",
    title: "Obsessive detail",
    text: "Typography, motion, accessibility, and responsiveness refined down to every pixel.",
  },
  {
    number: "06",
    title: "Collaborative execution",
    text: "Direct, transparent partnership from initial discovery through launch.",
  },
] as const;

export type ProcessIconKey = "search" | "compass" | "pen" | "code" | "rocket";

export const processSteps = [
  {
    number: "01",
    icon: "search" as ProcessIconKey,
    title: "Discover",
    summary: "Understand your business, audience, challenges, and core objectives.",
    activities: ["Initial conversation", "Business & audience research", "Requirement gathering"],
    output: "Shared clarity on project goals.",
  },
  {
    number: "02",
    icon: "compass" as ProcessIconKey,
    title: "Define",
    summary: "Turn discovery insights into a clear scope, architecture, and direction.",
    activities: ["Strategy & positioning", "Information architecture", "Scope & roadmap"],
    output: "Agreed direction and project scope.",
  },
  {
    number: "03",
    icon: "pen" as ProcessIconKey,
    title: "Design",
    summary: "Craft the visual identity, wireframes, prototypes, and interface system.",
    activities: ["Wireframes & flows", "Visual & UI/UX design", "Interactive prototypes"],
    output: "Approved design direction.",
  },
  {
    number: "04",
    icon: "code" as ProcessIconKey,
    title: "Develop",
    summary: "Engineer the frontend, backend, AI workflows, and motion with rigour.",
    activities: ["Frontend & backend build", "AI & API integrations", "Performance & QA"],
    output: "Functional solution ready for review.",
  },
  {
    number: "05",
    icon: "rocket" as ProcessIconKey,
    title: "Deliver",
    summary: "Launch cleanly, hand over documentation, and support future evolution.",
    activities: ["Final QA & deployment", "Handover & training", "Post-launch refinements"],
    output: "Production-ready launch.",
  },
] as const;

export const aboutBeliefs = [
  "Ideas deserve thoughtful execution.",
  "Design should communicate, not just decorate.",
  "Technology should make things better.",
  "Every interaction shapes an experience.",
  "Good collaboration creates better outcomes.",
] as const;

export const approachPillars = [
  { number: "01", title: "Think", text: "Clarify the problem and direction before touching pixels or code." },
  { number: "02", title: "Create", text: "Shape a distinctive identity and interface system built for recognition." },
  { number: "03", title: "Build", text: "Engineer fast websites, mobile apps, and practical AI workflows." },
  { number: "04", title: "Evolve", text: "Refine and expand your digital capabilities as you grow." },
] as const;

export const audienceGroups = [
  "Startups and founders",
  "Small and growing businesses",
  "Established brands",
  "Businesses modernising their digital presence",
  "Teams exploring AI and automation",
  "Organisations building digital products",
] as const;

export const projectCategories = [
  "All",
  "Branding",
  "Websites",
  "AI & Automation",
  "Mobile Apps",
  "UI/UX Design",
] as const;

export type Project = {
  slug: string;
  title: string;
  categories: string[];
  image: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  result?: string;
  gallery?: Array<{ src: string; alt: string; width: number; height: number }>;
  externalUrl?: string;
  disciplines: string[];
};

// Future-ready portfolio store: intentionally empty until verified client projects are ready to publish.
export const projects: Project[] = [];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const getRelatedProjects = (slug: string) => projects.filter((project) => project.slug !== slug).slice(0, 2);
