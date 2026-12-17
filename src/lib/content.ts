export type ServiceIconKey =
  | "palette"
  | "megaphone"
  | "film"
  | "monitor"
  | "brain"
  | "smartphone"
  | "layers";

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
      "Replaces fragmented visuals and forgettable positioning with a cohesive, consistent identity system.",
    suitableFor:
      "Founders launching a new venture or growing teams ready for a sharper market presence.",
    items: [
      "Brand Strategy & Positioning",
      "Logo Design",
      "Visual Identity Systems",
      "Brand Guidelines",
      "Creative Direction",
      "Brand Communication",
      "Marketing Design Assets",
    ],
    relatedIds: ["digital-marketing-growth", "website-design-development"],
  },
  {
    id: "digital-marketing-growth",
    number: "02",
    icon: "megaphone",
    title: "Digital Marketing & Growth",
    shortTitle: "Digital Marketing",
    tagline: "Campaigns and visibility built for relevant audiences.",
    description:
      "We plan and manage digital marketing strategies, social media presence, search visibility, and paid campaigns so your brand reaches the right audience and converts interest into enquiries.",
    problemSolved:
      "Addresses inconsistent online presence, scattered ad spend, and weak organic discoverability.",
    suitableFor:
      "Businesses looking to strengthen digital visibility, audience engagement, and campaign performance.",
    items: [
      "Digital Marketing Strategy",
      "Social Media Marketing",
      "Social Media Management",
      "Performance Marketing & Paid Advertising",
      "Search Engine Optimisation (SEO)",
      "Lead Generation",
      "Campaign Planning & Execution",
      "Marketing Analytics & Reporting (where applicable)",
    ],
    relatedIds: ["content-creation-production", "website-design-development"],
  },
  {
    id: "content-creation-production",
    number: "03",
    icon: "film",
    title: "Content Creation & Production",
    shortTitle: "Content & Video",
    tagline: "Visual storytelling shaped for modern feeds and campaigns.",
    description:
      "From short-form reels and promotional videos to motion graphics and campaign creatives, we produce content that holds attention.",
    problemSolved:
      "Solves low-impact visuals and inconsistent storytelling with structured creative production.",
    suitableFor:
      "Brands building an active social presence, launching products, or running visual campaigns.",
    items: [
      "Content Strategy & Planning",
      "Social Media Content",
      "Reels & Short-Form Videos",
      "Video Production",
      "Promotional Videos",
      "Campaign Creatives",
      "Motion Graphics",
      "Product & Brand Photography (where offered)",
    ],
    relatedIds: ["digital-marketing-growth", "branding-identity"],
  },
  {
    id: "website-design-development",
    number: "04",
    icon: "monitor",
    title: "Website Design & Development",
    shortTitle: "Websites",
    tagline: "Digital experiences built for design, speed, and conversion.",
    description:
      "We unite strategy, architecture, UI/UX, and full-stack engineering to deliver fast, responsive websites with strong technical SEO.",
    problemSolved:
      "Eliminates slow, template-bound sites that fail to communicate value or convert visitors.",
    suitableFor:
      "Businesses and startups seeking a high-craft flagship website, landing page, or custom web platform.",
    items: [
      "Website Strategy",
      "UI/UX Design",
      "Website Design",
      "Responsive Web Development",
      "Landing Pages",
      "E-commerce Websites",
      "Website Optimisation",
    ],
    relatedIds: ["ui-ux-product-design", "ai-agents-automation"],
  },
  {
    id: "ai-agents-automation",
    number: "05",
    icon: "brain",
    title: "AI Agents & Automation",
    shortTitle: "AI & Automation",
    tagline: "Practical AI assistants and workflows that remove manual work.",
    description:
      "We build custom AI assistants, lead qualification flows, and connected automations integrated cleanly with your business tools.",
    problemSolved:
      "Reduces repetitive manual handoffs, slow enquiry responses, and disconnected internal processes.",
    suitableFor:
      "Teams ready to streamline customer support, lead qualification, and operational workflows.",
    items: [
      "Custom AI Agents",
      "AI-Powered Assistants",
      "Business Process Automation",
      "Workflow Automation",
      "AI Integrations",
      "Intelligent Business Workflows",
    ],
    relatedIds: ["website-design-development", "mobile-app-development"],
  },
  {
    id: "mobile-app-development",
    number: "06",
    icon: "smartphone",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "From product strategy to a dependable mobile application.",
    description:
      "We take mobile ideas through product strategy, app UI/UX, Android and iOS development, backend integration, testing, and launch.",
    problemSolved:
      "Turns early app concepts into cohesive, reliable mobile products built for everyday use.",
    suitableFor:
      "Founders launching a mobile-first product or businesses extending services to Android and iOS.",
    items: [
      "Mobile App Strategy",
      "UI/UX for Mobile Applications",
      "iOS App Development",
      "Android App Development",
      "Cross-Platform App Development",
      "App Testing & Deployment",
    ],
    relatedIds: ["ui-ux-product-design", "ai-agents-automation"],
  },
  {
    id: "ui-ux-product-design",
    number: "07",
    icon: "layers",
    title: "UI/UX & Digital Product Design",
    shortTitle: "UI/UX Design",
    tagline: "Intuitive digital product experiences shaped with clarity.",
    description:
      "We craft user journeys, information architecture, wireframes, interactive prototypes, and scalable design systems for web and mobile.",
    problemSolved:
      "Fixes confusing flows and inconsistent interfaces that slow down user adoption and engineering.",
    suitableFor:
      "Product teams, SaaS platforms, and businesses designing customer portals or digital tools.",
    items: [
      "User Research",
      "User Experience Design",
      "User Interface Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Digital Product Design",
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
    to: "to campaigns & growth",
    description: "Strategy, visual identity, content production, and digital marketing working in sync.",
    serviceId: "branding-identity",
  },
  {
    number: "02",
    from: "From a website concept",
    to: "to a conversion-ready platform",
    description: "UX architecture, bespoke UI, responsive engineering, and technical SEO foundations.",
    serviceId: "website-design-development",
  },
  {
    number: "03",
    from: "From repetitive tasks",
    to: "to intelligent AI workflows",
    description: "Custom AI assistants, lead qualification, and connected business automations.",
    serviceId: "ai-agents-automation",
  },
  {
    number: "04",
    from: "From a product idea",
    to: "to a functional mobile app",
    description: "UI/UX flows, backend integration, and Android/iOS engineering built for real users.",
    serviceId: "mobile-app-development",
  },
] as const;

export const differentiators = [
  {
    number: "01",
    title: "Creativity backed by strategy",
    text: "Every visual, campaign, and technical choice starts with what your business needs to achieve.",
  },
  {
    number: "02",
    title: "Design with purpose",
    text: "Interfaces, content, and identities crafted to communicate clearly, not decorate.",
  },
  {
    number: "03",
    title: "Practical technology",
    text: "Fast web engineering, mobile apps, and AI workflows built for real-world reliability.",
  },
  {
    number: "04",
    title: "Unified execution",
    text: "Brand, marketing, content, UX, code, and automation working together—zero fragmented handoffs.",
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
  { number: "02", title: "Create", text: "Shape a distinctive identity, content, and interface system built for recognition." },
  { number: "03", title: "Build", text: "Engineer fast websites, mobile apps, and practical AI workflows." },
  { number: "04", title: "Evolve", text: "Refine, market, and expand your digital capabilities as you grow." },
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
  "Digital Marketing",
  "Content & Video",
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
