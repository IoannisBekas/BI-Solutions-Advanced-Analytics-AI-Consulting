import { ArrowUpRight } from "lucide-react";
import type { FieldCase } from "@/data/fieldCases";
import { caseStudySource, portfolioCopy } from "@/data/portfolio";
import { servicesForLocale } from "@/data/serviceNavigation";
import { localePrefix } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";
import { withSiteBase } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FieldCaseCard({ study, compact }: { study: FieldCase; compact: boolean }) {
  const { locale } = useLocale();
  const copy = study.copy[locale];
  const services = servicesForLocale(locale);
  const service = services.find(({ href }) => href === `/services/${study.service}`) ?? services[0];
  const Icon = service.icon;
  const href = withSiteBase(`${localePrefix(locale)}/case-studies/${study.slug}`);

  return (
    <article className={cn("case-study-card surface-card surface-card--interactive group overflow-hidden", compact && "case-study-card--compact")}>
      <a
        href={href}
        className="case-study-card__link flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
        onClick={() => trackEvent("case_study_open", {
          case_study: study.slug,
          service: study.service,
          locale,
          action: "projects",
          placement: "projects",
          target: href,
        })}
      >
        <div className={cn(
          "case-study-card__preview flex w-full flex-col items-center justify-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-5 text-center text-gray-800",
          !compact && "min-h-60 lg:aspect-video",
        )}>
          <Icon className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className={compact ? "sr-only" : "text-sm font-medium text-gray-600"}>{service.name}</span>
          {!compact && (
            <p className="max-w-sm text-balance text-lg font-semibold leading-snug md:text-xl">
              {copy.question}
            </p>
          )}
        </div>
        <div className="case-study-card__body card-padding flex flex-1 flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
            {caseStudySource[study.kind][locale]}
          </p>
          <h3 className="card-title mt-3 text-gray-950">{copy.shortTitle}</h3>
          <p className="case-study-card__summary mt-4 flex-1 text-base leading-relaxed text-gray-600">
            {copy.summary}
          </p>
          <span className="case-study-card__action mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-950">
            {portfolioCopy.caseStudyDetails[locale]}
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}
