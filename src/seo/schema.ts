/**
 * Schema.org Structured Data Generator
 * Generates JSON-LD markup for Google Rich Snippets
 * Verified against Google Search Central Guidelines
 */

export interface SchemaData {
  [key: string]: any;
}

/**
 * Organization Schema
 * Used for company branding in search results
 * Impact: Shows company info in Google Knowledge Panel
 */
export const organizationSchema: SchemaData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://dev-cor-solution.vercel.app/#organization",
  "name": "DevCore Tech Solutions",
  "alternateName": "DevCore",
  "url": "https://dev-cor-solution.vercel.app/",
  "logo": "https://dev-cor-solution.vercel.app/public/logo.png",
  "image": "https://dev-cor-solution.vercel.app/public/logo.png",
  "description": "Award-winning software development agency specializing in web development, mobile apps, AI solutions, eCommerce, game development, and API development services.",
  "foundingDate": "2023",
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "PK",
      "addressRegion": "Pakistan"
    }
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Pakistan",
    "addressCountry": "PK",
    "addressLocality": "Pakistan"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+92-316-4593747",
      "contactType": "Customer Service",
      "areaServed": ["US", "UK", "EU", "AE", "AU"],
      "availableLanguage": ["en"]
    },
    {
      "@type": "ContactPoint",
      "email": "devcorsolution@gmail.com",
      "contactType": "Customer Service"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/people/DevCore-Solutions/61589507374073/",
    "https://www.tiktok.com/@devcor.solutions",
    "https://wa.me/923164593747"
  ],
  "knowsAbout": [
    "Web Development",
    "Mobile App Development",
    "AI Solutions",
    "eCommerce Development",
    "Game Development",
    "API Development",
    "React",
    "React Native",
    "Node.js",
    "Python",
    "Flutter"
  ],
  "awards": [
    "100+ Projects Delivered",
    "30+ Happy Clients",
    "95% Client Satisfaction"
  ]
};

/**
 * Website Schema
 * Provides metadata about the website itself
 * Impact: Helps Google understand site purpose
 */
export const websiteSchema: SchemaData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://dev-cor-solution.vercel.app/#website",
  "name": "DevCore Tech Solutions",
  "description": "Web Development, Mobile Apps & AI Solutions for Global Businesses",
  "url": "https://dev-cor-solution.vercel.app/",
  "image": {
    "@type": "ImageObject",
    "url": "https://dev-cor-solution.vercel.app/public/logo.png",
    "width": 256,
    "height": 256
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://dev-cor-solution.vercel.app/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "inLanguage": "en-US"
};

/**
 * FAQ Schema
 * Shows FAQs directly in search results
 * Impact: Featured snippet potential, higher CTR
 */
export const faqSchema = (faqs: Array<{ q: string; a: string }>): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.a
    }
  }))
});

/**
 * Service Schema
 * Provides detailed service information
 * Impact: Service-specific rich snippets
 */
export const serviceSchema = (service: {
  title: string;
  desc: string;
  price?: string;
}): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.title,
  "description": service.desc,
  "provider": {
    "@type": "Organization",
    "name": "DevCore Tech Solutions",
    "url": "https://dev-cor-solution.vercel.app/"
  },
  "areaServed": {
    "@type": "Country",
    "name": ["United States", "United Kingdom", "Europe", "Middle East", "Australia"]
  },
  "serviceType": service.title,
  ...(service.price && {
    "offers": {
      "@type": "Offer",
      "price": service.price,
      "priceCurrency": "USD"
    }
  })
});

/**
 * Breadcrumb Schema
 * Shows breadcrumb navigation in search results
 * Impact: Better visual in SERP, improved CTR
 */
export const breadcrumbSchema = (items: Array<{ name: string; url: string }>): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

/**
 * LocalBusiness Schema
 * For local SEO purposes
 * Impact: Local search visibility
 */
export const localBusinessSchema: SchemaData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "DevCore Tech Solutions",
  "image": "https://dev-cor-solution.vercel.app/public/logo.png",
  "description": "Software Development Agency",
  "url": "https://dev-cor-solution.vercel.app/",
  "telephone": "+92-316-4593747",
  "email": "devcorsolution@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Pakistan",
    "addressCountry": "PK"
  },
  "sameAs": [
    "https://www.facebook.com/people/DevCore-Solutions/61589507374073/",
    "https://www.tiktok.com/@devcor.solutions"
  ]
};

/**
 * Product/Service Offer Schema
 * Shows pricing and availability
 * Impact: Rich product snippets
 */
export const offerSchema = (
  productName: string,
  price: string,
  availability: string = "InStock"
): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "Offer",
  "name": productName,
  "price": price,
  "priceCurrency": "USD",
  "availability": `https://schema.org/${availability}`,
  "seller": {
    "@type": "Organization",
    "name": "DevCore Tech Solutions"
  }
});

/**
 * AggregateRating Schema
 * Shows star ratings in search results
 * Impact: Increased CTR with star ratings
 */
export const aggregateRatingSchema = (
  ratingValue: number = 4.8,
  reviewCount: number = 100
): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  "ratingValue": ratingValue,
  "bestRating": 5,
  "worstRating": 1,
  "reviewCount": reviewCount,
  "ratingCount": reviewCount
});

/**
 * Article/BlogPost Schema
 * For blog content SEO
 * Impact: Enhanced article snippets
 */
export const articleSchema = (article: {
  headline: string;
  description: string;
  image?: string;
  author?: string;
  datePublished: string;
  dateModified?: string;
}): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": article.headline,
  "description": article.description,
  "image": article.image || "https://dev-cor-solution.vercel.app/public/logo.png",
  "author": {
    "@type": "Organization",
    "name": article.author || "DevCore Tech Solutions"
  },
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://dev-cor-solution.vercel.app/"
  }
});

/**
 * Event Schema
 * For webinars or events
 * Impact: Event listings in Google
 */
export const eventSchema = (event: {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  url: string;
}): SchemaData => ({
  "@context": "https://schema.org",
  "@type": "Event",
  "name": event.name,
  "description": event.description,
  "startDate": event.startDate,
  "endDate": event.endDate,
  "url": event.url,
  "organizer": {
    "@type": "Organization",
    "name": "DevCore Tech Solutions",
    "url": "https://dev-cor-solution.vercel.app/"
  }
});

/**
 * Utility: Inject Schema into document head
 * Call this in useEffect() for dynamic schema injection
 */
export const injectSchema = (schema: SchemaData, id?: string): void => {
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.innerHTML = JSON.stringify(schema);
  if (id) script.id = id;
  document.head.appendChild(script);
};

/**
 * Utility: Remove Schema from document
 */
export const removeSchema = (id: string): void => {
  const script = document.getElementById(id);
  if (script) script.remove();
};

/**
 * Combine multiple schemas for complex pages
 */
export const combineSchemas = (...schemas: SchemaData[]): SchemaData => ({
  "@context": "https://schema.org",
  "@graph": schemas
});
