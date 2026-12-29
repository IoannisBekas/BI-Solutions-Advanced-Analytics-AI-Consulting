import { lazy as reactLazy, Suspense, useEffect, type ComponentType } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { useBrowserLocation } from "wouter/use-browser-location";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import ScrollToTop from "@/utils/ScrollToTop";
import { CookieConsent } from "@/components/CookieConsent";
import { SITE_BASE_PATH, withSiteBase } from "@/lib/site";
import {
  DocumentLocalizer,
  LocaleProvider,
} from "@/i18n/LocaleProvider";
import { localePrefix, splitLocaleFromPath, type Locale } from "@/i18n/config";
import { recoverRoute } from "@/lib/routeRecovery";

// Scope recovery to route imports. Checkout libraries, form requests and
// arbitrary runtime errors never trigger automatic navigation.
function lazy<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  return reactLazy(async () => {
    const target = typeof window !== "undefined" ? window.location.href : "";
    try {
      return await load();
    } catch (error) {
      if (recoverRoute(error, target)) {
        // Keep Suspense visible while the browser replaces this document.
        return new Promise<never>(() => {});
      }
      throw error;
    }
  });
}

// Prerendering provides the first paint. Hydrate only the active route's code.
const Home = lazy(() => import("@/pages/Home"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/ServiceDetail"));
const CaseStudyDetail = lazy(() => import("@/pages/CaseStudyDetail"));
const Projects = lazy(() => import("@/pages/Projects"));
const ProductsHub = lazy(() => import("@/pages/ProductsHub"));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const About = lazy(() => import("@/pages/About"));
const Reviews = lazy(() => import("@/pages/Reviews"));
const StartProject = lazy(() => import("@/pages/StartProject"));
const DirectPayment = lazy(() => import("@/pages/DirectPayment"));
const ProjectDeposit = lazy(() => import("@/pages/ProjectDeposit"));
const AiLearningProducts = lazy(() => import("@/pages/AiLearningProducts"));
const RestaurantOrdering = lazy(() => import("@/pages/RestaurantOrdering"));
const CanadaConsulting = lazy(() => import("@/pages/CanadaConsulting"));
const USConsulting = lazy(() => import("@/pages/USConsulting"));
const PrivacyPolicy = lazy(() => import("@/pages/legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/legal/TermsOfService"));
const NotFound = lazy(() => import("@/pages/NotFound"));

interface AppProps {
  /** Set only during build-time prerendering to render a fixed route. */
  ssrPath?: string;
}

/** Strips the deploy base so the locale prefix can be read from the route. */
function routePathname(ssrPath?: string) {
  const pathname =
    ssrPath ?? (typeof window === "undefined" ? "/" : window.location.pathname);

  const withoutBase =
    SITE_BASE_PATH && pathname.startsWith(SITE_BASE_PATH)
      ? pathname.slice(SITE_BASE_PATH.length) || "/"
      : pathname;

  return withoutBase !== "/" && withoutBase.endsWith("/")
    ? withoutBase.slice(0, -1)
    : withoutBase;
}

function App({ ssrPath }: AppProps = {}) {
  // Switching language is a full page load, so reading the locale once here is
  // enough — every in-app link stays inside the router's locale-aware base.
  const currentPath = routePathname(ssrPath);
  const { locale, path } = splitLocaleFromPath(currentPath);
  const isPaymentPage = /^\/pay(?:-deposit)?$/i.test(path);

  return (
    <ErrorBoundary>
      <LocaleProvider locale={locale} currentPath={currentPath}>
        <Router ssrPath={ssrPath} locale={locale} isPaymentPage={isPaymentPage} />
        {!isPaymentPage && <CookieConsent />}
      </LocaleProvider>
    </ErrorBoundary>
  );
}

function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin" />
    </div>
  );
}

function RetiredServiceRoute({ slug }: { slug: string }) {
  useEffect(() => {
    const anchorAliases: Record<string, string> = {
      "ai-consulting-greece": "advanced-analytics-ai",
      "digital-transformation-cloud-migration": "data-strategy-governance",
      "ai-literacy-change-management": "ai-governance-literacy-adoption",
      "mlops-productionization": "mlops-model-monitoring",
      "website-web-app-development": "website-app-development",
    };
    const anchor = anchorAliases[slug] ?? slug;
    const servicesPath = window.location.pathname.replace(
      /\/services\/[^/]+\/?$/,
      "/services",
    );
    window.location.replace(`${servicesPath}#${anchor}`);
  }, [slug]);

  return <PageFallback />;
}

function RestaurantRoute({ locale, legacy = false }: { locale: Locale; legacy?: boolean }) {
  useEffect(() => {
    if (locale === "el" && !legacy) return;
    const destination = new URL(withSiteBase("/el/online-paraggelies"), window.location.origin);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    window.location.replace(destination.href);
  }, [locale, legacy]);

  if (locale !== "el" || legacy) return <PageFallback />;
  return <RestaurantOrdering />;
}

function Router({ ssrPath, locale, isPaymentPage }: { ssrPath?: string; locale: Locale; isPaymentPage: boolean }) {
  return (
    <WouterRouter
      hook={useBrowserLocation}
      base={`${SITE_BASE_PATH}${localePrefix(locale)}`}
      ssrPath={ssrPath}
    >
      {/* Uses wouter's useLocation, so it must live inside the router —
          outside it would fall back to a default router without ssrPath
          and crash build-time prerendering. */}
      {!isPaymentPage && <ScrollToTop />}
      <Suspense fallback={<PageFallback />}>
        <DocumentLocalizer locale={locale}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/services/power-bi-consulting"><ServiceDetail slug="power-bi-consulting" /></Route>
            <Route path="/services/ai-automation"><ServiceDetail slug="ai-automation" /></Route>
            <Route path="/services/data-strategy-cloud"><ServiceDetail slug="data-strategy-cloud" /></Route>
            <Route path="/services/web-development-seo"><ServiceDetail slug="web-development-seo" /></Route>
            <Route path="/services/content-operations-digital-products"><ServiceDetail slug="content-operations-digital-products" /></Route>
            <Route path="/services/training-mentorship"><ServiceDetail slug="training-mentorship" /></Route>
            <Route path="/services/power-bi-performance-audit"><ServiceDetail slug="power-bi-performance-audit" /></Route>
            <Route path="/services/dataverse-power-bi-reporting"><ServiceDetail slug="dataverse-power-bi-reporting" /></Route>
            <Route path="/services/microsoft-fabric-migration"><ServiceDetail slug="microsoft-fabric-migration" /></Route>
            <Route path="/services/ai-document-processing"><ServiceDetail slug="ai-document-processing" /></Route>
            <Route path="/ca/power-bi-consulting" component={CanadaConsulting} />
            <Route path="/us/power-bi-consulting"><USConsulting service="power-bi" /></Route>
            <Route path="/us/ai-automation"><USConsulting service="ai-automation" /></Route>
            <Route path="/services/:slug">
              {(params) => <RetiredServiceRoute slug={params.slug} />}
            </Route>
            <Route path="/case-studies/:slug" component={CaseStudyDetail} />
            <Route path="/projects"><Projects /></Route>
            <Route path="/tools" component={ProductsHub} />
            <Route path="/projects/category/:category">
              {(params) => <Projects category={params.category} />}
            </Route>
            <Route path="/projects/:slug" component={ProjectDetail} />
            <Route path="/blog" component={Blog} />
            <Route path="/blog/:slug" component={BlogPost} />
            <Route path="/about" component={About} />
            <Route path="/reviews" component={Reviews} />
            <Route path="/start-a-project" component={StartProject} />
            <Route path="/pay" component={DirectPayment} />
            <Route path="/pay-deposit" component={ProjectDeposit} />
            <Route path="/online-paraggelies"><RestaurantRoute locale={locale} /></Route>
            <Route path="/meiosi-kostous-delivery"><RestaurantRoute locale={locale} legacy /></Route>
          <Route path="/resources/ai-prompt-packs" component={AiLearningProducts} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/terms-of-service" component={TermsOfService} />
            <Route component={NotFound} />
          </Switch>
        </DocumentLocalizer>
      </Suspense>
    </WouterRouter>
  );
}

export default App;
