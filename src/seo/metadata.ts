/**
 * SEO Metadata Configuration
 * Centralized metadata for all pages
 * Follows Google Search Central Guidelines
 */

export interface PageMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterSite?: string;
  author?: string;
  robots?: string;
  viewport?: string;
  language?: string;
  noindex?: boolean;
  nofollow?: boolean;
}

const baseUrl = "https://dev-cor-solution.vercel.app";
const defaultImage = `${baseUrl}/public/logo.png`;
const twitterHandle = "@devcor.solutions";

/**
 * Homepage Metadata
 */
export const homepageMetadata: PageMetadata = {
  title: "Web Development, Mobile Apps & AI Solutions | DevCore Tech Solutions",
  description: "Custom web development, mobile app development (React Native, Flutter), AI solutions, eCommerce platforms, and game development for global businesses. 100+ projects delivered.",
  keywords: [
    "web development agency",
    "mobile app development",
    "React development",
    "AI solutions",
    "eCommerce development",
    "game development",
    "API development",
    "custom software development",
    "MERN stack developer"
  ],
  canonical: baseUrl,
  ogTitle: "DevCore Tech Solutions - Web & Mobile Development",
  ogDescription: "Award-winning software agency specializing in web development, mobile apps, and AI solutions.",
  ogImage: defaultImage,
  ogUrl: baseUrl,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: "DevCore Tech Solutions",
  twitterDescription: "Web Development, Mobile Apps & AI Solutions",
  twitterImage: defaultImage,
  twitterSite: twitterHandle,
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  viewport: "width=device-width, initial-scale=1.0, maximum-scale=5.0",
  language: "en-US"
};

/**
 * Services Section Metadata
 */
export const servicesMetadata: PageMetadata = {
  title: "Professional Software Development Services | DevCore Tech Solutions",
  description: "Web development, mobile apps, AI solutions, eCommerce, game development, and API development services. Custom solutions for your business needs.",
  keywords: [
    "software development services",
    "web development",
    "mobile app development",
    "AI development",
    "eCommerce solutions",
    "game development",
    "API development",
    "React Native",
    "Flutter development"
  ],
  canonical: `${baseUrl}/#services`,
  ogType: "website"
};

/**
 * Projects Section Metadata
 */
export const projectsMetadata: PageMetadata = {
  title: "Portfolio - Software Projects | DevCore Tech Solutions",
  description: "View our portfolio of successful projects: ShopEase eCommerce, SafarUmrah travel portal, Quran Academy platform, FoodRush delivery app, and more.",
  keywords: [
    "software portfolio",
    "project case studies",
    "web app projects",
    "mobile app portfolio",
    "eCommerce platform",
    "SaaS solutions"
  ],
  canonical: `${baseUrl}/#projects`,
  ogType: "website"
};

/**
 * Process Section Metadata
 */
export const processMetadata: PageMetadata = {
  title: "Our Development Process | DevCore Tech Solutions",
  description: "Discover our agile development process: Discovery, UI/UX Design, Prototyping, Development, QA, Deployment, and Optimization.",
  keywords: [
    "development process",
    "agile methodology",
    "software development lifecycle",
    "project management"
  ],
  canonical: `${baseUrl}/#process`,
  ogType: "website"
};

/**
 * Contact Section Metadata
 */
export const contactMetadata: PageMetadata = {
  title: "Contact DevCore - Get Your Project Started | DevCore Tech Solutions",
  description: "Get in touch with DevCore Tech Solutions. Email: devcorsolution@gmail.com, WhatsApp: +92 316 4593747. Let's discuss your project.",
  keywords: [
    "contact us",
    "get a quote",
    "project consultation",
    "software development inquiry"
  ],
  canonical: `${baseUrl}/#contact`,
  ogType: "website"
};

/**
 * Service-Specific Metadata
 */
export const serviceMetadata = {
  webDevelopment: {
    title: "Web Development Services | Custom Web Apps | DevCore Tech Solutions",
    description: "Full-stack web development using React, Next.js, Node.js. Build scalable web applications, dashboards, PWAs, and enterprise solutions.",
    keywords: [
      "web development",
      "React development",
      "Next.js development",
      "web application development",
      "full-stack development",
      "web app design"
    ]
  },
  mobileDevelopment: {
    title: "Mobile App Development | iOS & Android | React Native | Flutter | DevCore",
    description: "Native and cross-platform mobile app development using React Native and Flutter for iOS and Android platforms.",
    keywords: [
      "mobile app development",
      "iOS development",
      "Android development",
      "React Native",
      "Flutter development",
      "cross-platform apps"
    ]
  },
  aiSolutions: {
    title: "AI Solutions & Machine Learning Development | DevCore Tech Solutions",
    description: "Custom AI solutions including chatbots, ML models, NLP, computer vision, and AI integration into existing applications.",
    keywords: [
      "AI development",
      "machine learning",
      "AI chatbots",
      "NLP solutions",
      "computer vision",
      "AI integration"
    ]
  },
  ecommerce: {
    title: "eCommerce Development | Online Store Solutions | DevCore Tech Solutions",
    description: "Custom eCommerce platforms, multi-vendor marketplaces, shopping carts, and payment integrations. Trusted by 40+ online stores.",
    keywords: [
      "eCommerce development",
      "online store development",
      "e-commerce platform",
      "marketplace development",
      "payment gateway integration",
      "shopping cart development"
    ]
  },
  gameDevelopment: {
    title: "Game Development Services | 2D & 3D Games | Unity & Unreal | DevCore",
    description: "Mobile and PC game development using Unity and Unreal Engine. Multiplayer games, casual games, and indie game development.",
    keywords: [
      "game development",
      "Unity development",
      "Unreal Engine",
      "mobile games",
      "PC games",
      "indie game development",
      "2D games",
      "3D games"
    ]
  },
  apiDevelopment: {
    title: "API Development & Integration Services | DevCore Tech Solutions",
    description: "REST and GraphQL API development, third-party integrations, API documentation, and microservices architecture.",
    keywords: [
      "API development",
      "REST API",
      "GraphQL API",
      "API integration",
      "microservices",
      "backend development"
    ]
  }
};

/**
 * Generate Meta Tags Object
 * Use with react-helmet-async
 */
export const generateMetaTags = (metadata: PageMetadata) => {
  const tags = [
    { name: "description", content: metadata.description },
    { name: "keywords", content: metadata.keywords.join(", ") },
    { name: "robots", content: metadata.robots || "index, follow" },
    { name: "viewport", content: metadata.viewport || "width=device-width, initial-scale=1.0" },
    { name: "language", content: metadata.language || "English" },
    { name: "author", content: metadata.author || "DevCore Tech Solutions" },

    // Open Graph Tags
    { property: "og:title", content: metadata.ogTitle || metadata.title },
    { property: "og:description", content: metadata.ogDescription || metadata.description },
    { property: "og:image", content: metadata.ogImage || defaultImage },
    { property: "og:url", content: metadata.ogUrl || baseUrl },
    { property: "og:type", content: metadata.ogType || "website" },
    { property: "og:site_name", content: "DevCore Tech Solutions" },

    // Twitter Card Tags
    { name: "twitter:card", content: metadata.twitterCard || "summary_large_image" },
    { name: "twitter:title", content: metadata.twitterTitle || metadata.title },
    { name: "twitter:description", content: metadata.twitterDescription || metadata.description },
    { name: "twitter:image", content: metadata.twitterImage || defaultImage },
    { name: "twitter:site", content: metadata.twitterSite || twitterHandle },

    // Additional Meta Tags
    { name: "theme-color", content: "#2563eb" },
    { name: "apple-mobile-web-app-capable", content: "yes" },
    { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    { name: "format-detection", content: "telephone=no" },
  ];

  // Add noindex/nofollow if specified
  if (metadata.noindex) {
    tags.push({ name: "robots", content: "noindex" });
  }

  return tags;
};

/**
 * Links for SEO
 * Canonical, alternate, etc.
 */
export const generateLinks = (metadata: PageMetadata) => {
  const links = [
    {
      rel: "canonical",
      href: metadata.canonical || baseUrl
    },
    {
      rel: "alternate",
      hrefLang: "en-US",
      href: baseUrl
    }
  ];

  return links;
};

/**
 * Preload hints for performance
 * Helps with Core Web Vitals (LCP)
 */
export const preloadHints = [
  {
    rel: "preload",
    as: "style",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
  },
  {
    rel: "preconnect",
    href: "https://fonts.googleapis.com"
  },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous"
  },
  {
    rel: "dns-prefetch",
    href: "https://images.unsplash.com"
  }
];

/**
 * Generate structured data script tags
 */
export const generateStructuredDataScript = (data: any, id: string) => {
  return {
    type: "application/ld+json",
    innerHTML: JSON.stringify(data),
    id
  };
};
