import type { Locale } from "@/i18n/config";
import { caseLinks } from "./caseLinks";
import { productCases } from "./fieldCases.products";
import { reviewCases } from "./fieldCases.reviews";

type CaseText = {
  title: string;
  shortTitle: string;
  seoTitle: string;
  description: string;
  summary: string;
  problem: string;
  steps: [string, string, string];
  outcome: string;
  limit: string;
  question: string;
  checks: [string, string, string];
  sourceLabel: string;
  guideLabel: string;
  cta: string;
};

export type FieldCase = {
  slug: string;
  service: string;
  kind: "review" | "internal";
  source: string;
  guide: string;
  copy: Record<Locale, CaseText>;
};

const bySlug = new Map([...reviewCases, ...productCases].map(study => [study.slug, study]));
export const fieldCases = caseLinks.flatMap(({ slug }) => bySlug.get(slug) ?? []);
