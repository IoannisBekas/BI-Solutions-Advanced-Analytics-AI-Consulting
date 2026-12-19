import { organizationId } from "./consultancy";
import { CANONICAL_SITE_ORIGIN } from "@/lib/site";

type Node = Record<string, unknown>;
export type StructuredData = Node | Node[];

const pageTypes = new Set(["WebPage", "CollectionPage", "ProfilePage", "ContactPage"]);
const subjects = new Set(["Service", "BlogPosting", "Blog", "CreativeWork", "ItemList", "ProfessionalService"]);

/** Keep the page, its subject and any breadcrumb connected by the same localized IDs. */
export function pageSchema(
  data: StructuredData | undefined,
  url: string,
  name: string,
  description: string,
  language: string,
) {
  const nodes: Node[] = Array.isArray(data) ? data
    : Array.isArray(data?.["@graph"]) ? data["@graph"]
    : data ? [data] : [];
  const existing = nodes.find(node => pageTypes.has(String(node["@type"])));
  const subject = nodes.find(node => subjects.has(String(node["@type"])) && node["@id"]);
  const breadcrumb = nodes.find(node => node["@type"] === "BreadcrumbList");
  const pageId = url + "#webpage";
  const page: Node = {
    "@type": "WebPage",
    name,
    description,
    isPartOf: { "@id": CANONICAL_SITE_ORIGIN + "/#website" },
    publisher: { "@id": organizationId, name: "BI Solutions Group" },
    ...(subject && !existing ? { mainEntity: { "@id": subject["@id"] } } : {}),
    ...existing,
    "@id": pageId,
    url,
    inLanguage: language,
    ...(breadcrumb ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
  };

  return [
    ...nodes.filter(node => node !== existing).map(node => ({
      "@context": "https://schema.org",
      ...node,
      ...(node === breadcrumb ? { "@id": url + "#breadcrumb" } : {}),
    })),
    { "@context": "https://schema.org", ...page },
  ];
}
