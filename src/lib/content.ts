import solsticeImage from "@/assets/solstice.webp.asset.json";
import afterlightImage from "@/assets/afterlight.webp.asset.json";
import paperStudyImage from "@/assets/paper-study.webp.asset.json";
import formatDigitalImage from "@/assets/format-digital.webp.asset.json";
import commonGroundImage from "@/assets/common-ground.webp.asset.json";
import monolineImage from "@/assets/monoline.webp.asset.json";

export type Service = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  problemSolved: string;
  suitableFor: string;
  expectation: string;
  whyItMatters: string;
  items: string[];
  relatedIds: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "branding-identity",
    number: "01",
    title: "Branding & Brand Identity",
    shortTitle: "Branding",
    tagline: "Identities built for recognition, not just decoration.",
    description:
      "Branding is more than a logo—it is the visual and verbal system that makes your business recognisable across every screen, deck, and customer touchpoint.",
    problemSolved:
      "Solves fragmented visuals, forgettable positioning, and inconsistent presentation when a growing business outgrows its early look.",
    suitableFor:
      "Founders launching a new venture, growing teams rebranding for a sharper market position, and digital products needing a cohesive identity.",
    expectation:
      "Clear positioning, a distinctive mark, a practical colour and typography system, and guidelines your team can actually use.",
    whyItMatters:
      "A coherent identity reduces friction in every conversation—making your website, product, and outreach feel unmistakably yours.",
    items: [
      "Brand Discovery & Positioning",
      "Brand Strategy",
      "Naming & Messaging",
      "Logo Design",
      "Visual Identity Systems",
      "Colour & Typography Systems",
      "Brand Guidelines",
      "Brand Applications & Direction",
    ],
    relatedIds: ["website-design-development", "ui-ux-product-design"],
    image: monolineImage.url,
    imageWidth: 1280,
    imageHeight: 1600,
    imageAlt: "Geometric embossed forms with an orange foil curve representing precision brand identity",
  },
  {
    id: "website-design-development",
    number: "02",
    title: "Website Design & Development",
    shortTitle: "Websites",
    tagline: "Fast, intentional websites engineered to convert.",
    description:
      "We combine UX planning, bespoke visual design, and clean frontend engineering so your website loads fast, ranks cleanly, and turns visitors into real enquiries.",
    problemSolved:
      "Replaces slow, generic template sites with a purpose-built web presence that communicates value within seconds.",
    suitableFor:
      "Startups, service businesses, and established brands in Bengaluru and beyond upgrading their flagship web presence.",
    expectation:
      "Responsive architecture across mobile and desktop, technical SEO foundations, clean motion, and maintainable code.",
    whyItMatters:
      "Your website is often the first proof of your quality—usability, speed, and clarity directly shape whether a visitor reaches out.",
    items: [
      "Website Strategy & Architecture",
      "UX Planning & UI Design",
      "Responsive Web Development",
      "Landing Pages & Business Websites",
      "Corporate & Custom Interactive Sites",
      "CMS Integration",
      "Performance Optimisation",
      "Technical SEO Foundations",
    ],
    relatedIds: ["branding-identity", "digital-strategy-growth"],
    image: formatDigitalImage.url,
    imageWidth: 1600,
    imageHeight: 1280,
    imageAlt: "Dark desktop and mobile screens displaying orange and warm ivory web interfaces",
  },
  {
    id: "ui-ux-product-design",
    number: "03",
    title: "UI/UX & Digital Product Design",
    shortTitle: "UI/UX Design",
    tagline: "Interfaces people understand on the first click.",
    description:
      "From information architecture to interactive prototypes and scalable design systems, we shape digital products that feel effortless to navigate.",
    problemSolved:
      "Eliminates confusing user flows, cluttered dashboards, and inconsistent UI components that slow down adoption and engineering.",
    suitableFor:
      "Product teams, SaaS founders, and businesses building web platforms, internal tools, or customer portals.",
    expectation:
      "Structured user journeys, testable wireframes, high-craft interface screens, and reusable component systems ready for development.",
    whyItMatters:
      "Intuitive product design lowers onboarding friction, builds user trust, and keeps engineering teams shipping consistently.",
    items: [
      "User Research & Discovery",
      "Information Architecture",
      "User Journeys & Flows",
      "Wireframes & Interactive Prototypes",
      "Interface Design",
      "Design Systems",
      "Responsive Product Design",
      "Usability Refinement",
    ],
    relatedIds: ["website-design-development", "mobile-app-development"],
    image: paperStudyImage.url,
    imageWidth: 1600,
    imageHeight: 1280,
    imageAlt: "Modular geometric grid study in orange and ivory on dark charcoal",
  },
  {
    id: "ai-agents-automation",
    number: "04",
    title: "AI Agents & Intelligent Automation",
    shortTitle: "AI & Automation",
    tagline: "Practical AI systems built around real business workflows.",
    description:
      "We design and integrate custom AI assistants, lead-qualification agents, and connected workflow automations that remove repetitive manual work.",
    problemSolved:
      "Addresses slow enquiry responses, scattered knowledge, and repetitive operational handoffs across forms, CRMs, and support channels.",
    suitableFor:
      "Growing businesses, service teams, and startups ready to automate customer responses, lead routing, or internal knowledge retrieval.",
    expectation:
      "Clear scoping around supported tools and APIs, transparent behaviour boundaries, and reliable workflows your team can trust.",
    whyItMatters:
      "When AI is wired into real workflows rather than bolted on as a gimmick, teams respond faster and focus on higher-value work.",
    items: [
      "Custom AI Agents",
      "Website AI Assistants",
      "Lead Qualification Agents",
      "AI-Powered Customer Support",
      "Knowledge-Based AI Assistants",
      "WhatsApp & Channel Automation (where supported)",
      "CRM & Business Tool Integrations",
      "Internal Productivity Workflows",
    ],
    relatedIds: ["website-design-development", "mobile-app-development"],
    image: afterlightImage.url,
    imageWidth: 1280,
    imageHeight: 1600,
    imageAlt: "Flowing amber and chrome light form against deep black representing intelligent systems",
  },
  {
    id: "mobile-app-development",
    number: "05",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "From early product concept to a usable mobile experience.",
    description:
      "We take mobile product ideas through discovery, UX/UI design, application engineering, backend integration, and store-ready deployment support.",
    problemSolved:
      "Bridges the gap between a rough app idea and a cohesive, tested product with reliable authentication, APIs, and notifications.",
    suitableFor:
      "Founders validating a mobile-first product and businesses extending their digital service onto Android and iOS devices.",
    expectation:
      "Structured product scoping, intuitive mobile UX, clean API and backend integration, thorough testing, and launch support.",
    whyItMatters:
      "Mobile users judge a product within seconds—thoughtful interaction design and dependable engineering determine whether they stay.",
    items: [
      "Mobile App Strategy & Discovery",
      "Mobile UI/UX Design",
      "Android Application Development",
      "iOS Application Development",
      "Cross-Platform Architecture (where suited)",
      "API & Backend Integration",
      "Authentication & Notifications",
      "Testing, Deployment & Post-Launch Support",
    ],
    relatedIds: ["ui-ux-product-design", "ai-agents-automation"],
    image: solsticeImage.url,
    imageWidth: 1280,
    imageHeight: 1600,
    imageAlt: "Sculptural orange and ivory forms on dark stone representing tactile product craft",
  },
  {
    id: "digital-strategy-growth",
    number: "06",
    title: "Digital Strategy & Growth",
    shortTitle: "Digital Strategy",
    tagline: "Clearer architecture, stronger search visibility, better conversion.",
    description:
      "Focused strategy for how your brand is found, understood, and acted upon online—grounded in technical SEO, messaging clarity, and conversion UX.",
    problemSolved:
      "Fixes unclear value propositions, weak search structure, and landing pages that attract traffic without generating enquiries.",
    suitableFor:
      "Businesses preparing a new launch, restructuring their web presence, or building local search visibility in Bengaluru.",
    expectation:
      "Actionable site architecture, search-friendly page structure, sharper conversion copy, and clean analytics instrumentation.",
    whyItMatters:
      "Design and engineering perform best when guided by clear search intent, honest messaging, and measurable user journeys.",
    items: [
      "Digital Presence Strategy",
      "Technical SEO Foundations",
      "Search-Friendly Site Architecture",
      "Landing Page Strategy",
      "Conversion Optimisation",
      "Content Structure & Messaging",
      "Analytics & Performance Insights",
    ],
    relatedIds: ["website-design-development", "branding-identity"],
    image: commonGroundImage.url,
    imageWidth: 1280,
    imageHeight: 1600,
    imageAlt: "Architectural orange arches and reflective sphere representing strategic clarity",
  },
];

export const aiSpectrum = [
  {
    type: "Simple Chatbot",
    role: "Rule-based Q&A",
    summary: "Follows predefined scripts and decision trees for predictable, repetitive questions.",
  },
  {
    type: "AI Assistant",
    role: "Knowledge-grounded help",
    summary: "Answers nuanced customer or internal questions using your curated documents and context.",
  },
  {
    type: "Autonomous Agent",
    role: "Goal-driven actions",
    summary: "Qualifies leads, gathers structured details, and triggers supported tool actions within clear guardrails.",
  },
  {
    type: "Automated Workflow",
    role: "Connected operations",
    summary: "Moves data reliably between forms, CRMs, notifications, and internal tools without manual copy-pasting.",
  },
] as const;

export const capabilitiesMatrix = [
  {
    number: "01",
    from: "From brand identity",
    to: "to a complete digital presence",
    description: "Positioning, visual language, and a high-speed website designed as one unified system.",
    serviceId: "branding-identity",
  },
  {
    number: "02",
    from: "From repetitive tasks",
    to: "to intelligent AI workflows",
    description: "Custom AI assistants, lead qualification, and connected automations built around how your team works.",
    serviceId: "ai-agents-automation",
  },
  {
    number: "03",
    from: "From an app concept",
    to: "to a functional mobile product",
    description: "Discovery, UI/UX flows, backend integration, and mobile engineering shaped for everyday use.",
    serviceId: "mobile-app-development",
  },
  {
    number: "04",
    from: "From a website idea",
    to: "to a conversion-ready experience",
    description: "Clear information architecture, responsive craft, and technical SEO foundations built for growth.",
    serviceId: "website-design-development",
  },
] as const;

export const differentiators = [
  {
    number: "01",
    title: "Creativity backed by strategy",
    text: "Every visual and interactive choice starts with what your business needs to communicate.",
  },
  {
    number: "02",
    title: "Design that serves a purpose",
    text: "We craft interfaces and identities that clarify your message rather than adding visual noise.",
  },
  {
    number: "03",
    title: "Technology that solves real problems",
    text: "From fast web architecture to practical AI workflows, we build systems that hold up in daily use.",
  },
  {
    number: "04",
    title: "One connected approach",
    text: "Brand, UX, web, mobile, and automation work together under one studio roof—no fragmented handoffs.",
  },
  {
    number: "05",
    title: "Attention to detail",
    text: "Typography, spacing, responsiveness, accessibility, and motion are refined down to the smallest interaction.",
  },
  {
    number: "06",
    title: "Collaborative execution",
    text: "Direct, transparent communication from early discovery through launch and post-launch evolution.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand the business, audience, objectives, existing challenges, and project requirements.",
    activities: [
      "Initial conversation",
      "Project discovery",
      "Business & audience understanding",
      "Requirement gathering",
      "Initial research",
    ],
    output: "A shared understanding of the project and its goals.",
  },
  {
    number: "02",
    title: "Define",
    summary: "Turn discovery insights into a practical project direction, scope, and architecture.",
    activities: [
      "Strategy & positioning",
      "Scope definition",
      "Information architecture",
      "Feature planning",
      "Creative direction & roadmap",
    ],
    output: "An agreed direction and project scope.",
  },
  {
    number: "03",
    title: "Design",
    summary: "Build the visual identity, interface language, and interactive experience direction.",
    activities: [
      "Wireframes",
      "Visual concepts",
      "UI/UX design",
      "Brand & design systems",
      "Interactive prototypes & refinement",
    ],
    output: "An approved design direction.",
  },
  {
    number: "04",
    title: "Develop",
    summary: "Turn the approved direction into a fast, responsive, and dependable working solution.",
    activities: [
      "Frontend development",
      "Backend & API integrations",
      "AI & workflow automation",
      "Responsive implementation",
      "Motion, performance & testing",
    ],
    output: "A functional solution ready for review.",
  },
  {
    number: "05",
    title: "Deliver & Evolve",
    summary: "Prepare for a clean launch, handover, and thoughtful future improvements.",
    activities: [
      "Quality assurance",
      "Final refinements",
      "Production deployment",
      "Handover & documentation",
      "Post-launch support & enhancements",
    ],
    output: "A completed project ready for real-world use.",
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
  { number: "01", title: "Think", text: "Clarify the problem, audience, and strategic direction before touching pixels or code." },
  { number: "02", title: "Create", text: "Shape a distinctive visual identity, narrative, and interface system built for recognition." },
  { number: "03", title: "Build", text: "Engineer fast websites, mobile products, and practical AI workflows with clean craft." },
  { number: "04", title: "Evolve", text: "Refine, measure, and expand your digital capabilities as your business grows." },
] as const;

export const audienceGroups = [
  "Startups and founders",
  "Small and growing businesses",
  "Established brands",
  "Businesses modernising their digital presence",
  "Teams exploring AI and automation",
  "Organisations building digital products",
] as const;

export const studioVisuals = {
  heroShowcase: {
    src: afterlightImage.url,
    width: 1280,
    height: 1600,
    alt: "Sculptural amber and chrome light ribbon against deep black",
  },
  perspectiveShowcase: {
    src: commonGroundImage.url,
    width: 1280,
    height: 1600,
    alt: "Warm architectural orange arches and reflective sphere in directional light",
  },
  portfolioTeaser: {
    src: formatDigitalImage.url,
    width: 1600,
    height: 1280,
    alt: "Editorial dark and orange digital product layouts on desktop and mobile",
  },
} as const;

export const projectCategories = [
  "All",
  "Branding",
  "Websites",
  "UI/UX Design",
  "AI & Automation",
  "Mobile Apps",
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
