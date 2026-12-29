import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./index.css";
import { SITE_BASE_PATH } from "./lib/site";
import { DEFAULT_LOCALE, splitLocaleFromPath } from "./i18n/config";
import { setPageTranslations } from "./i18n/localizeDocument";
import { recoverRoute } from "./lib/routeRecovery";

const routeWasRestored = restoreGitHubPagesRoute();

function restoreGitHubPagesRoute() {
  const redirectKey = "__bisolutions_redirect__";

  try {
    const pendingRoute = sessionStorage.getItem(redirectKey);
    if (!pendingRoute) {
      return false;
    }

    sessionStorage.removeItem(redirectKey);
    const redirectUrl = new URL(pendingRoute, window.location.origin);
    if (redirectUrl.origin !== window.location.origin) {
      return false;
    }

    const restoredRoute = `${redirectUrl.pathname}${redirectUrl.search}${redirectUrl.hash}`;
    if (restoredRoute !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, "", restoredRoute);
      return true;
    }
  } catch (error) {
    console.warn("Unable to restore GitHub Pages route for the BI Solutions site.", error);
  }
  return false;
}

const container = document.getElementById("root")!;

async function renderApp() {
  const pathname = window.location.pathname;
  const { locale } = splitLocaleFromPath(
    SITE_BASE_PATH && pathname.startsWith(SITE_BASE_PATH + "/")
      ? pathname.slice(SITE_BASE_PATH.length)
      : pathname,
  );
  if (locale !== DEFAULT_LOCALE) {
    const target = window.location.href;
    try {
      const { default: translations } = locale === "el"
        ? await import("virtual:catalogue-el")
        : await import("virtual:catalogue-de");
      setPageTranslations(translations);
    } catch (error) {
      if (recoverRoute(error, target)) return;
      // The form and navigation have their own localized copy. Keep them
      // functional even if a translation catalogue remains unavailable.
      console.warn("Unable to load additional page translations.", error);
    }
  }

  // Hydrate prerendered HTML only when it belongs to the requested route.
  // A Pages 404 redirect loads homepage HTML before restoring a different URL,
  // so that route needs a fresh render rather than homepage hydration.
  if (container.hasChildNodes() && !routeWasRestored) {
    // Keep localized HTML visible while the browser downloads its dictionary.
    document.dispatchEvent(new Event("bi:hydrate"));
    hydrateRoot(container, <App />);
  } else {
    createRoot(container).render(<App />);
  }
}

void renderApp();
