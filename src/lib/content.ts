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
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    id: "branding-identity",
    number: "01",
    title: "Branding & Identity",
    shortTitle: "Branding",
    description: "Identity systems with a clear point of view, built to stay recognisable wherever your brand shows up.",
    items: ["Brand Strategy", "Brand Identity Design", "Logo Design", "Brand Guidelines", "Visual Identity Systems", "Rebranding", "Brand Collateral", "Stationery Design"],
  },
  {
    id: "graphic-creative-design",
    number: "02",
    title: "Graphic Design & Creative Design",
    shortTitle: "Graphic Design",
    description: "Purposeful visual communication, from one-off pieces to complete campaign systems across print and digital.",
    items: ["Social Media Creatives", "Advertising Creatives", "Marketing Collateral", "Posters & Banners", "Brochures & Catalogues", "Packaging Design", "Campaign Design", "Presentation Design", "Custom Illustrations"],
  },
  {
    id: "social-media-management",
    number: "03",
    title: "Social Media Management",
    shortTitle: "Social Media",
    description: "A coherent social presence shaped by strategy, strong creative direction, and consistent day-to-day management.",
    items: ["Social Media Strategy", "Instagram Management", "Content Planning", "Creative Direction", "Content Calendars", "Page Management", "Audience Engagement", "Brand Consistency"],
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    description: "Campaign thinking and creative built around your goals, your audience, and the channels that connect them.",
    items: ["Digital Campaign Strategy", "Social Media Advertising", "Paid Campaign Creatives", "Performance Marketing", "Lead Generation Campaigns", "Campaign Optimization", "Digital Brand Promotion"],
  },
  {
    id: "content-creation",
    number: "05",
    title: "Content Creation",
    shortTitle: "Content",
    description: "Original content that gives your brand a distinct voice and turns ideas into stories people want to follow.",
    items: ["Creative Content Development", "Reels & Short-Form Content", "Promotional Videos", "Brand Storytelling", "Product Content", "Visual Content Strategy", "Creative Copywriting"],
  },
  {
    id: "video-motion-graphics",
    number: "06",
    title: "Video Editing & Motion Graphics",
    shortTitle: "Video & Motion",
    description: "Rhythm, movement, and visual craft for films and motion systems that hold attention from the first frame.",
    items: ["Professional Video Editing", "Reels Editing", "Motion Graphics", "Logo Animation", "Promotional Videos", "Typography Animation", "Brand Films", "Video Advertisements"],
  },
  {
    id: "website-design-development",
    number: "07",
    title: "Website Design & Development",
    shortTitle: "Websites",
    description: "Digital experiences that pair expressive design with intuitive journeys, responsive builds, and thoughtful performance.",
    items: ["Business Websites", "Landing Pages", "Portfolio Websites", "E-commerce Websites", "UI/UX Design", "Website Redesign", "Responsive Web Development", "Website Optimization"],
  },
  {
    id: "creative-consulting-campaigns",
    number: "08",
    title: "Creative Consulting & Campaigns",
    shortTitle: "Consulting",
    description: "Senior creative thinking for moments that need a stronger concept, a clearer story, or a unifying direction.",
    items: ["Creative Strategy", "Campaign Concepts", "Art Direction", "Visual Storytelling", "Brand Communication", "Creative Consultation", "Integrated Brand Campaigns"],
  },
];

export const projectCategories = ["All", "Branding", "Logo Design", "Social Media Design", "Campaigns", "Website Design", "Graphic Design", "Video & Motion"] as const;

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
  result: string;
  disciplines: string[];
};

export const projects: Project[] = [
  {
    slug: "solstice",
    title: "Solstice",
    categories: ["Branding", "Graphic Design"],
    image: solsticeImage.url,
    width: 1280,
    height: 1600,
    alt: "Orange and ivory unbranded packaging arranged on sculptural stone plinths",
    summary: "A warm, tactile packaging direction shaped by sunlight, material, and everyday rituals.",
    overview: "Solstice is a self-initiated identity and packaging study exploring how a restrained palette and bold material choices can create an unmistakable shelf presence.",
    challenge: "The study set out to make a minimal packaging family feel expressive without relying on decorative graphics or visual noise.",
    approach: "Sculptural forms, warm tonal contrasts, and hard directional light create a system where colour and composition do the recognisable work.",
    result: "A flexible visual direction that can extend across packaging, launch imagery, social compositions, and retail moments.",
    disciplines: ["Art Direction", "Packaging", "Visual Identity"],
  },
  {
    slug: "monoline",
    title: "Monoline",
    categories: ["Logo Design", "Branding"],
    image: monolineImage.url,
    width: 1280,
    height: 1600,
    alt: "Abstract geometric forms embossed into black paper with a vivid orange foil curve",
    summary: "An identity study where geometry, touch, and a single orange gesture create recognition.",
    overview: "Monoline is a self-initiated identity experiment focused on the relationship between a simple visual gesture and the physical character of print.",
    challenge: "The goal was to create a memorable identity language with very few elements while keeping every application tactile and distinctive.",
    approach: "A family of geometric impressions is paired with one continuous foil curve, creating contrast between quiet surfaces and expressive movement.",
    result: "A modular identity idea suited to stationery, editorial covers, presentation materials, and environmental graphics.",
    disciplines: ["Identity Design", "Print", "Art Direction"],
  },
  {
    slug: "paper-studies",
    title: "Paper Studies",
    categories: ["Social Media Design", "Graphic Design"],
    image: paperStudyImage.url,
    width: 1600,
    height: 1280,
    alt: "Asymmetric editorial print compositions in orange and cream on a charcoal surface",
    summary: "A modular editorial system that turns simple forms into a varied visual rhythm.",
    overview: "Paper Studies is a self-initiated graphic system exploring how one small set of shapes can support an entire editorial and social content family.",
    challenge: "The study needed enough consistency to feel recognisable and enough variation to keep a recurring content series visually alive.",
    approach: "Semicircles, grids, embossed details, and scale shifts become reusable compositional tools across large and small formats.",
    result: "A flexible kit of visual behaviours for social posts, printed matter, campaign extensions, and motion translations.",
    disciplines: ["Graphic Systems", "Social Design", "Editorial"],
  },
  {
    slug: "common-ground",
    title: "Common Ground",
    categories: ["Campaigns", "Graphic Design"],
    image: commonGroundImage.url,
    width: 1280,
    height: 1600,
    alt: "Orange architectural arches, a reflective sphere, and folded paper in a sunlit space",
    summary: "A campaign world built around connection, perspective, and shared space.",
    overview: "Common Ground is a self-initiated campaign concept using architectural forms and reflective materials to make an abstract idea feel tangible.",
    challenge: "The concept needed to express openness and connection without relying on familiar lifestyle photography or literal visual metaphors.",
    approach: "Repeated arches establish a recognisable structure while reflective and translucent objects introduce changing points of view.",
    result: "A distinctive campaign language that can move from large-format imagery to social sequences and animated idents.",
    disciplines: ["Campaign Concept", "Art Direction", "Visual Storytelling"],
  },
  {
    slug: "format",
    title: "Format",
    categories: ["Website Design"],
    image: formatDigitalImage.url,
    width: 1600,
    height: 1280,
    alt: "Dark desktop and mobile screens presenting orange and ivory editorial web layouts",
    summary: "A responsive digital direction that gives editorial content room to breathe and move.",
    overview: "Format is a self-initiated website study exploring a modular editorial system across desktop and mobile without losing its expressive character.",
    challenge: "The design needed to balance strong art direction with clear reading, intuitive navigation, and practical responsive behaviour.",
    approach: "A strict underlying grid supports oversized imagery, asymmetric compositions, and deliberate shifts in pace from screen to screen.",
    result: "A responsive concept framework for portfolios, editorial platforms, and brand storytelling experiences.",
    disciplines: ["UI/UX", "Web Design", "Responsive Systems"],
  },
  {
    slug: "afterlight",
    title: "Afterlight",
    categories: ["Video & Motion"],
    image: afterlightImage.url,
    width: 1280,
    height: 1600,
    alt: "Flowing chrome and amber glass ribbon glowing against a black background",
    summary: "A motion identity study shaped by reflective materials, light, and fluid transitions.",
    overview: "Afterlight is a self-initiated motion study built around a single sculptural gesture and the changing character of reflected light.",
    challenge: "The study explored how a motion identity could feel energetic and premium without depending on fast cuts or constant visual effects.",
    approach: "One continuous form carries the sequence while lighting, framing, and controlled movement create shifts in tempo and mood.",
    result: "A visual foundation for title sequences, logo motion, launch films, and short-form brand moments.",
    disciplines: ["Motion Direction", "3D Visuals", "Brand Film"],
  },
];

export const differentiators = [
  { number: "01", title: "Creative First", text: "We approach every project with fresh thinking and original ideas." },
  { number: "02", title: "Strategic Design", text: "We create visuals that have purpose beyond aesthetics." },
  { number: "03", title: "Detail Obsessed", text: "Every element matters, from the smallest detail to the overall experience." },
  { number: "04", title: "Built Around Your Brand", text: "Every creative direction is tailored to the brand's identity and goals." },
  { number: "05", title: "Collaborative Approach", text: "We believe the best results come from strong creative partnerships." },
  { number: "06", title: "Quality Without Compromise", text: "We focus on thoughtful execution and professional presentation." },
];

export const processSteps = [
  { number: "01", title: "Discover", text: "We understand your brand, goals, audience, and vision." },
  { number: "02", title: "Strategize", text: "We develop the right creative direction and approach." },
  { number: "03", title: "Create", text: "We transform ideas into meaningful designs, content, and digital experiences." },
  { number: "04", title: "Deliver", text: "We refine, finalize, and deliver work that represents your brand." },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const getRelatedProjects = (slug: string) => projects.filter((project) => project.slug !== slug).slice(0, 2);
