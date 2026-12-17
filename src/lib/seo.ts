export const SITE_URL = "https://vybecreatives.vercel.app";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/afterlight.webp`;

export const STUDIO_INFO = {
  name: "Vybe Creatives",
  tagline: "Creative thinking. Distinctive design. Intelligent technology.",
  email: "teamvybecreatives@gmail.com",
  area: "BTM Layout",
  city: "Bengaluru",
  cityAlt: "Bangalore",
  state: "Karnataka",
  country: "India",
  locationLabel: "BTM Layout, Bengaluru, Karnataka, India",
} as const;

type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
};

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
}: PageHeadOptions) {
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: ogTitle ?? title },
      { property: "og:description", content: ogDescription ?? description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: ogImage },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: STUDIO_INFO.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle ?? title },
      { name: "twitter:description", content: ogDescription ?? description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}

export function buildStudioJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STUDIO_INFO.name,
      url: SITE_URL,
      logo: `${SITE_URL}/assets/vybe-icon.png`,
      email: STUDIO_INFO.email,
      description:
        "Vybe Creatives is an independent creative technology studio in BTM Layout, Bengaluru specializing in brand identity, websites, UI/UX, AI agents, automation, and mobile apps.",
      address: {
        "@type": "PostalAddress",
        addressLocality: `${STUDIO_INFO.area}, ${STUDIO_INFO.city}`,
        addressRegion: STUDIO_INFO.state,
        addressCountry: "IN",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: STUDIO_INFO.name,
      url: SITE_URL,
      image: DEFAULT_OG_IMAGE,
      email: STUDIO_INFO.email,
      description:
        "Creative technology studio in BTM Layout, Bengaluru combining branding, website development, UI/UX design, AI agents & automation, and mobile app development.",
      address: {
        "@type": "PostalAddress",
        addressLocality: `${STUDIO_INFO.area}, ${STUDIO_INFO.city}`,
        addressRegion: STUDIO_INFO.state,
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Bengaluru" },
        { "@type": "State", name: "Karnataka" },
        { "@type": "Country", name: "India" },
      ],
      serviceType: [
        "Branding & Brand Identity",
        "Website Design & Development",
        "UI/UX & Digital Product Design",
        "AI Agents & Intelligent Automation",
        "Mobile App Development",
        "Digital Strategy & Growth",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STUDIO_INFO.name,
      url: SITE_URL,
    },
  ];
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}
