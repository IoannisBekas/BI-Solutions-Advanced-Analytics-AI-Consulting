import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { servicesForLocale } from "@/data/serviceNavigation";
import { useLocale, useLocalizedHref } from "@/i18n/LocaleProvider";
import { trackEvent } from "@/lib/analytics";

const heading = {
  en: "How we can help",
  el: "Πώς μπορούμε να βοηθήσουμε",
  de: "Wie wir Sie unterstützen",
};

export function HomeServices({ services }: { services: ReturnType<typeof servicesForLocale> }) {
  const { t, locale } = useLocale();
  const localizedHref = useLocalizedHref();

  return (
    <section className="bg-[var(--surface-paper)] py-12 md:py-16" aria-labelledby="home-services-title">
      <div className="site-container">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 md:mb-8">
          <h2 id="home-services-title" className="section-title">{heading[locale]}</h2>
          <a href={localizedHref("/services")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            {t.services.seeAll} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <ul className="grid gap-x-9 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-12">
          {services.map(({ name, href, icon: Icon, description }) => (
            <li key={href} className="border-t border-black/20">
              <a
                href={localizedHref(href)}
                className="group grid h-full grid-cols-[auto_1fr_auto] content-start items-start gap-x-3 gap-y-2 py-6 hover:text-[var(--brand-accent)] focus-visible:outline-offset-4 md:py-7"
                onClick={() => trackEvent("homepage_service_click", { locale, target: href })}
              >
                <Icon className="mt-0.5 size-5 text-[var(--brand-accent)]" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="text-balance font-heading text-lg font-bold leading-snug tracking-tight">{name}</h3>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-4 text-gray-500 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                <p className="col-start-2 col-end-4 max-w-md text-[0.975rem] leading-relaxed text-gray-700">{description}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
