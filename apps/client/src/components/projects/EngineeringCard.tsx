import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { text, type Study } from "@/data/engineering";
import { useLocale } from "@/i18n/LocaleProvider";
import { withAssetBase } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import "./engineering.css";
import "./gallery.css";

export function Cover({ study, eager = false, thumbnail = false }: { study: Study; eager?: boolean; thumbnail?: boolean }) {
  const { locale } = useLocale();
  const screenshot = study.cover.startsWith("/assets/projects/");
  const alt = study.slug === "opendoor-telemetry"
    ? text("Opendoor housing market dashboard", "Πίνακας της Opendoor για την αγορά κατοικίας", "Opendoor-Dashboard zum Wohnungsmarkt")
    : text("Subscription economics dashboard", "Πίνακας οικονομικών στοιχείων συνδρομών", "Dashboard zur Wirtschaftlichkeit von Abonnements");
  // Gallery art is decorative and used at card size. Keep dashboard screenshots legible at higher resolutions.
  const optimizedHero = ["climate-evidence-engine", "risenfire-workforce-reporting"].includes(study.slug);
  const src = withAssetBase(optimizedHero ? study.cover.replace(".webp", "-display.webp") : study.cover);
  const smallSrc = !screenshot ? withAssetBase(study.cover.replace(".webp", "-512.webp")) : undefined;
  if (thumbnail && smallSrc) {
    return <img src={smallSrc} width={512} height={288} alt="" loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "low"} decoding={eager ? "sync" : "async"} />;
  }
  return (
    <img src={src}
      srcSet={screenshot ? withAssetBase(study.cover.replace("cover.webp", "800.webp")) + " 800w, " + src + " 1440w" : smallSrc ? smallSrc + " 512w, " + src + " 832w" : undefined}
      fetchPriority={eager ? "high" : "low"}
      sizes={screenshot || smallSrc ? "(min-width: 1440px) 660px, (min-width: 768px) 50vw, 100vw" : undefined}
      width={screenshot ? 1440 : 832} height={screenshot ? 810 : 468}
      alt={screenshot ? alt[locale] : ""} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} />
  );
}

// Chrome's native lazy window can fetch the next seven covers on a phone.
// Keep the real image in HTML for desktop, no-script and older browsers.
const mobileGallery = "(max-width: 620px) and (scripting: enabled)";

function MobileGalleryCover({ study }: { study: Study }) {
  const picture = useRef<HTMLPictureElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!picture.current || !window.matchMedia(mobileGallery).matches || !window.IntersectionObserver) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNear(true);
    }, { rootMargin: "350px 0px" });
    observer.observe(picture.current);
    return () => observer.disconnect();
  }, []);

  return (
    <picture ref={picture} className="block h-full w-full">
      {!near && <source media={mobileGallery} srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />}
      <Cover study={study} thumbnail />
    </picture>
  );
}

export function EngineeringCard({ study, eager, deferMobile }: { study: Study; eager?: boolean; deferMobile?: boolean }) {
  const { locale } = useLocale();
  const copy = study.copy[locale];
  return (
    <article className="work-tile" translate="no">
      <Link href={study.path} onClick={() => trackEvent("case_study_open", {
        case_study: study.slug, service: study.service, locale, action: "projects",
        placement: "projects", target: study.path,
      })}>
        <div className="work-tile__art">
          {deferMobile ? <MobileGalleryCover study={study} /> : <Cover study={study} eager={eager} thumbnail />}
        </div>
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
