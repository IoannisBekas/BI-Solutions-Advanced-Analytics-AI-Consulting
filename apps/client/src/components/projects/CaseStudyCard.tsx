import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { caseStudyLocale, portfolioCopy } from "@/data/portfolio";
import type { CaseStudy } from "@/data/caseStudies";
import type { FieldCase } from "@/data/fieldCases";
import { caseGallery } from "@/data/caseGallery";
import { localePrefix } from "@/i18n/config";
import { withAssetBase, withSiteBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function CaseStudyCard({ caseStudy, compact = false }: { caseStudy: CaseStudy | FieldCase; compact?: boolean }) {
  const { locale } = useLocale();
  const { slug } = caseStudy;
  const targetLocale = "copy" in caseStudy ? locale : caseStudyLocale(caseStudy, locale);
  const service = "copy" in caseStudy ? caseStudy.service : caseStudy.relatedService.href.replace(/^\/services\//, "");
  const href = withSiteBase(`${localePrefix(targetLocale)}/case-studies/${slug}`);
  const copy = caseGallery[slug];
  return (
    <article translate="no" className={cn("work-tile case-study-card", compact && "case-study-card--compact")}>
      <a
        href={href}
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        onClick={() => trackEvent("case_study_open", {
          case_study: slug, service, locale, action: "projects", placement: "projects", target: href,
        })}
      >
        <div className="work-tile__art case-art">
          <img width="640" height="360" alt="" loading="lazy" decoding="async"
            src={withAssetBase(`/assets/case-studies/${slug}.svg`)} />
        </div>
        <div className="work-tile__text">
          <div className="work-tile__meta">{copy.label[locale]}</div>
          <h3>
            {copy.title[locale]}
            {targetLocale !== locale && <span lang="en" className="text-xs">EN</span>}
            <ArrowUpRight size={22} strokeWidth={1.75} aria-hidden />
          </h3>
          <p>{copy.summary[locale]}</p>
          <span className="sr-only">{portfolioCopy.caseStudyDetails[locale]}</span>
        </div>
      </a>
    </article>
  );
}
