import { pathForLocale, type Locale } from "@/i18n/config";
import { CONTACT_EMAIL } from "@/lib/contact";
import { CANONICAL_SITE_ORIGIN as origin } from "@/lib/site";

// Stable entity IDs across translations. A service area is not an office address.
export const organizationId = origin + "/#organization";
export const founderId = origin + "/about#ioannis-bekas";
export const serviceAreas = [
  { "@type": "Country", name: "Greece" },
  { "@type": "Continent", name: "Europe" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Canada" },
];

export const directories = {
  Clutch: "https://clutch.co/profile/bi-solutions-group",
  Sortlist: "https://www.sortlist.com/agency/bi-solutions-group",
  TechBehemoths: "https://techbehemoths.com/company/bi-solutions-group",
};

export function consultancy(locale: Locale) {
  return {
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: "BI Solutions Group",
    alternateName: "BI Solutions",
    url: origin + "/",
    logo: origin + "/bi-solutions-logo.png",
    address: { "@type": "PostalAddress", addressCountry: "GR" },
    areaServed: serviceAreas,
    founder: { "@id": founderId },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Project enquiries",
      email: CONTACT_EMAIL,
      url: origin + pathForLocale("/start-a-project", locale),
    },
    sameAs: [
      "https://www.linkedin.com/company/bi-solutions-group-bekas/",
      "https://www.instagram.com/bisolutions.group/",
      ...Object.values(directories),
    ],
  };
}

export function founder(locale: Locale) {
  return {
    "@type": "Person",
    "@id": founderId,
    name: "Ioannis Bekas",
    alternateName: "Ιωάννης Μπέκας",
    jobTitle: { en: "BI consultant and AI developer", el: "Σύμβουλος BI και προγραμματιστής AI", de: "BI-Berater und KI-Entwickler" }[locale],
    url: origin + pathForLocale("/about", locale),
    worksFor: { "@id": organizationId },
    sameAs: [
      "https://www.linkedin.com/in/ioannisbekas/",
      "https://github.com/IoannisBekas",
    ],
    knowsAbout: ["Business intelligence", "Artificial intelligence", "Data engineering", "Workflow automation", "Semantic modeling", "Power BI"],
  };
}
