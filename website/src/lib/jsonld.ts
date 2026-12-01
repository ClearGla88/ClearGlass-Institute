import { site } from "@/lib/site";
import { status } from "@/lib/status";

/**
 * Structured data. Until the record shows incorporation, the site describes
 * itself only as a WebSite and WebPage: it does not declare an Organization,
 * because there is no legal organization yet. scripts/check_site.py enforces this.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: `${site.url}/`,
    inLanguage: "en-CA",
    description:
      "Website of ClearGlass Institute, a proposed Ontario not-for-profit for public education in AI literacy, cybersecurity resilience and digital safety.",
  };
}

export function pageJsonLd(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: `${site.url}${path}`,
    inLanguage: "en-CA",
    isPartOf: { "@type": "WebSite", name: site.name, url: `${site.url}/` },
    dateModified: status.asOf,
  };
}

/** Ready for the day the certificate is recorded; returns null until then. */
export function organizationJsonLd() {
  if (!status.incorporated) return null;
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    url: `${site.url}/`,
    description: "Ontario not-for-profit for public education in AI literacy, cybersecurity resilience and digital safety.",
    areaServed: "CA",
    foundingLocation: status.municipality,
  };
}
