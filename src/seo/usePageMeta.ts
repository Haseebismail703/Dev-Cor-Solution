/**
 * React Hook for Setting Page Metadata
 * Integrates with react-helmet-async
 * Usage: usePageMeta(metadata) in any component
 */

import { useEffect } from "react";
import { useHelmet } from "react-helmet-async";
import type { PageMetadata } from "./metadata";
import { generateMetaTags, generateLinks } from "./metadata";

export const usePageMeta = (metadata: PageMetadata) => {
  const helmet = useHelmet();

  useEffect(() => {
    if (!helmet) return;

    // Update document title
    document.title = metadata.title;

    // Update meta tags dynamically
    const updateMetaTags = () => {
      // Remove existing meta tags (except ones we shouldn't touch)
      const existingMeta = document.querySelectorAll('meta[name], meta[property]');
      existingMeta.forEach((tag) => {
        const name = tag.getAttribute("name");
        const property = tag.getAttribute("property");

        // Skip system meta tags
        if (
          name === "viewport" ||
          name === "charset" ||
          property === "og:type" ||
          property === "og:site_name"
        ) {
          return;
        }

        // Remove old metadata
        if (
          name?.startsWith("description") ||
          name?.startsWith("keywords") ||
          name?.startsWith("robots") ||
          name?.startsWith("twitter:") ||
          property?.startsWith("og:")
        ) {
          tag.remove();
        }
      });

      // Add new meta tags
      generateMetaTags(metadata).forEach((tagConfig: any) => {
        const tag = document.createElement("meta");

        if (tagConfig.name) {
          tag.setAttribute("name", tagConfig.name);
        }
        if (tagConfig.property) {
          tag.setAttribute("property", tagConfig.property);
        }
        if (tagConfig.content) {
          tag.setAttribute("content", tagConfig.content);
        }

        document.head.appendChild(tag);
      });

      // Update canonical link
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", metadata.canonical || "https://dev-cor-solution.vercel.app/");

      // Update alternate links
      generateLinks(metadata).forEach((linkConfig: any) => {
        if (linkConfig.rel !== "canonical") {
          let link = document.querySelector(
            `link[rel="${linkConfig.rel}"][hrefLang="${linkConfig.hrefLang}"]`
          );
          if (!link) {
            link = document.createElement("link");
            link.setAttribute("rel", linkConfig.rel);
            if (linkConfig.hrefLang) {
              link.setAttribute("hrefLang", linkConfig.hrefLang);
            }
            document.head.appendChild(link);
          }
          link.setAttribute("href", linkConfig.href);
        }
      });
    };

    updateMetaTags();

    return () => {
      // Cleanup if needed
    };
  }, [metadata, helmet]);
};

/**
 * Alternative: Simple meta tag setter without Helmet
 * For use if not using react-helmet-async
 */
export const setPageMeta = (metadata: PageMetadata) => {
  // Set title
  document.title = metadata.title;

  // Set description
  setMetaTag("name", "description", metadata.description);

  // Set keywords
  if (metadata.keywords && metadata.keywords.length > 0) {
    setMetaTag("name", "keywords", metadata.keywords.join(", "));
  }

  // Set robots
  setMetaTag("name", "robots", metadata.robots || "index, follow");

  // Set Open Graph tags
  setMetaTag("property", "og:title", metadata.ogTitle || metadata.title);
  setMetaTag("property", "og:description", metadata.ogDescription || metadata.description);
  setMetaTag("property", "og:image", metadata.ogImage || "https://dev-cor-solution.vercel.app/public/logo.png");
  setMetaTag("property", "og:url", metadata.ogUrl || "https://dev-cor-solution.vercel.app/");
  setMetaTag("property", "og:type", metadata.ogType || "website");

  // Set Twitter tags
  setMetaTag("name", "twitter:card", metadata.twitterCard || "summary_large_image");
  setMetaTag("name", "twitter:title", metadata.twitterTitle || metadata.title);
  setMetaTag("name", "twitter:description", metadata.twitterDescription || metadata.description);
  setMetaTag("name", "twitter:image", metadata.twitterImage || "https://dev-cor-solution.vercel.app/public/logo.png");
  setMetaTag("name", "twitter:site", metadata.twitterSite || "@devcor.solutions");

  // Set canonical link
  setCanonical(metadata.canonical || "https://dev-cor-solution.vercel.app/");
};

/**
 * Helper: Set or update a meta tag
 */
const setMetaTag = (attribute: "name" | "property", value: string, content: string) => {
  let tag = document.querySelector(`meta[${attribute}="${value}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, value);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

/**
 * Helper: Set canonical link
 */
const setCanonical = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
};

/**
 * Helper: Inject JSON-LD schema
 */
export const injectStructuredData = (schema: any, id: string = "structured-data") => {
  // Remove existing script if present
  const existing = document.getElementById(id);
  if (existing) {
    existing.remove();
  }

  // Create and inject new script
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = id;
  script.innerHTML = JSON.stringify(schema);
  document.head.appendChild(script);
};

/**
 * Helper: Inject multiple schemas as @graph
 */
export const injectStructuredDataGraph = (schemas: any[], id: string = "structured-data-graph") => {
  const graph = {
    "@context": "https://schema.org",
    "@graph": schemas
  };

  injectStructuredData(graph, id);
};
