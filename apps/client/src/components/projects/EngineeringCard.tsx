import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { text, type Study } from "@/data/engineering";
import { useLocale } from "@/i18n/LocaleProvider";
import { withAssetBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import "./engineering.css";

export function Cover({ study, eager = false }: { study: Study; eager?: boolean }) {
  const { locale } = useLocale();
  const screenshot = study.cover.startsWith("/assets/projects/");
  const alt = study.slug === "opendoor-telemetry"
    ? text("Opendoor housing market dashboard", "Πίνακας της Opendoor για την αγορά κατοικίας", "Opendoor-Dashboard zum Wohnungsmarkt")
    : text("Subscription economics dashboard", "Πίνακας οικονομικών στοιχείων συνδρομών", "Dashboard zur Wirtschaftlichkeit von Abonnements");
  const src = withAssetBase(study.cover);
  return (
    <img src={src}
      srcSet={screenshot ? withAssetBase(study.cover.replace("cover.webp", "800.webp")) + " 800w, " + src + " 1440w" : undefined}
      sizes={screenshot ? "(min-width: 1440px) 660px, (min-width: 768px) 50vw, 100vw" : undefined}
      width={screenshot ? 1440 : 832} height={screenshot ? 810 : 468}
      alt={screenshot ? alt[locale] : ""} loading={eager ? "eager" : "lazy"} decoding="async" />
  );
}

export function EngineeringCard({ study, eager }: { study: Study; eager?: boolean }) {
  const { locale } = useLocale();
  const copy = study.copy[locale];
  return (
    <article className="work-tile" translate="no">
      <Link href={study.path} onClick={() => trackEvent("case_study_open", {
        case_study: study.slug, service: study.service, locale, action: "projects",
        placement: "projects", target: study.path,
      })}>
        <div className="work-tile__art"><Cover study={study} eager={eager} /></div>
        <div className="work-tile__text">
          <div className="work-tile__meta">{copy.role.split(" · ")[0]}</div>
          <h3>{copy.title}<ArrowUpRight size={22} strokeWidth={1.75} aria-hidden /></h3>
          <p>{copy.summary}</p>
          <ul className="work-tile__tools">{study.stack.slice(0, 3).map(tool => <li key={tool}>{tool}</li>)}</ul>
        </div>
      </Link>
    </article>
  );
}
