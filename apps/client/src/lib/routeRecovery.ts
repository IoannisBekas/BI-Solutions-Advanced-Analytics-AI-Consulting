// A release can invalidate an old document's lazy import graph. Retry the
// document only once per tab in this window. Persist no URL or form values.
const recoveryKey = "bi-route-recovery";
const retryWindow = 5 * 60_000;

export function isModuleLoadError(error: unknown) {
  return error instanceof Error && /failed to fetch dynamically imported module|importing a module script failed|error loading dynamically imported module|unable to preload css for|loading chunk [\w-]+ failed/i.test(error.message);
}

function hasPendingWork() {
  if (document.querySelector('form[aria-busy="true"], form[data-edited]')) return true;
  // Includes autofill and edits made before React attached its handlers.
  return Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'form textarea, form input:not([type="hidden"]):not([type="submit"])',
  )).some((field) => /^(checkbox|radio)$/.test(field.type)
    ? (field as HTMLInputElement).checked : Boolean(field.value));
}

export function recoverRoute(error: unknown, intendedUrl: string) {
  if (typeof window === "undefined" || !isModuleLoadError(error)) return false;
  const { location } = window;
  if (location.href !== intendedUrl || /\/pay(?:-deposit)?\/?$/i.test(location.pathname) ||
      window.navigator.onLine === false || hasPendingWork()) return false;
  try {
    const original = window.performance?.getEntriesByType("navigation")[0]?.name;
    const clientNavigation = original && new URL(original).pathname !== location.pathname;
    if (location.hash && !clientNavigation) return false;
    const last = Number(window.sessionStorage.getItem(recoveryKey));
    const now = Date.now();
    if (last && now - last < retryWindow) return false;
    window.sessionStorage.setItem(recoveryKey, String(now));
    if (window.sessionStorage.getItem(recoveryKey) !== String(now)) return false;
    // Only reload a client-created history entry (no document POST). This
    // also preserves fragment, Back and consented visit attribution. For a
    // direct arrival start a fresh GET, never resubmit a document request.
    if (clientNavigation) location.reload();
    else location.replace(intendedUrl);
    return true;
  } catch {
    // With blocked session storage a retry cannot be bounded safely.
    return false;
  }
}
