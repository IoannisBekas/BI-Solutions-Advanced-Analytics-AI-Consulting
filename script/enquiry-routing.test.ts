import assert from "node:assert/strict";
import { test } from "node:test";
import { projectLink, projectSearch } from "../apps/client/src/lib/projectLink";
import { recoverRoute } from "../apps/client/src/lib/routeRecovery";

test("locale and intro handoffs retain choices and public source only", () => {
  const link = projectLink("?need=business-intelligence&timing=asap&source=homepage&context=hero&name=Private&email=hidden%40example.invalid&gclid=discard");
  assert.equal(link.entryPoint, "hero");
  assert.equal(projectSearch(link, link), "?need=business-intelligence&timing=asap&source=homepage&context=hero");
  const edits = { need: "ai-automation", timing: "Within 1–3 months", currency: "USD", description: "Private", budget: "10000" };
  assert.equal(projectSearch(link, edits, true), "?need=ai-automation&timing=1-3-months&source=homepage&context=hero&currency=USD&meeting=intro");
  const privateLink = projectLink("?need=Jane&timing=Doe&source=example&context=Jane-Doe&article=jane-doe&market=ES&service=someone%40example.invalid&currency=secret&meeting=private");
  assert.equal(projectSearch(privateLink, privateLink), "");
  assert.equal(privateLink.description, "start-project-page");
});

test("offer, market, explicit currency and published article survive internal navigation", () => {
  const link = projectLink("?service=power-bi-performance-audit&article=dashboard-requirements-before-power-bi-build&source=insight");
  assert.equal(link.offer, "power-bi-performance-audit");
  assert.equal(link.need, "business-intelligence");
  assert.equal(projectLink(projectSearch(link, link)).description, link.description);
  assert.equal(projectLink(projectSearch(link, { ...link, need: "" })).need, "");
  for (const [market, currency] of [["US", "USD"], ["CA", "CAD"]]) {
    const request = projectLink(`?market=${market}&context=power-bi&meeting=intro`);
    assert.equal(request.currency, currency);
    const edited = projectLink(projectSearch(request, { ...request, currency: "EUR" }));
    assert.equal(edited.market, market);
    assert.equal(edited.currency, "EUR");
    assert.equal(edited.intro, true);
  }
});

test("only the intended clean route can recover, once, without replay or stored URL", () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const url = "https://example.invalid/de/start-a-project?timing=asap&need=ai-automation";
  const error = new TypeError("Failed to fetch dynamically imported module: /assets/StartProject-12345678.js");
  let busy = false, typed = false, blocked = false;
  const attempts: string[] = [];
  const cache = new Map<string, string>();
  const fakeWindow = {
    location: { href: url, pathname: "/de/start-a-project", replace: (target: string) => attempts.push(target) },
    navigator: { onLine: true },
    sessionStorage: {
      getItem: (key: string) => cache.get(key),
      setItem: (key: string, value: string) => { if (!blocked) cache.set(key, value); },
    },
  };
  const fakeDocument = {
    querySelector: () => busy,
    querySelectorAll: () => typed ? [{ value: "private" }] : [],
  };
  try {
    Object.defineProperty(globalThis, "window", { value: fakeWindow, configurable: true });
    Object.defineProperty(globalThis, "document", { value: fakeDocument, configurable: true });
    assert.equal(recoverRoute(new Error("Cannot read property"), url), false);
    assert.equal(recoverRoute(error, url + "&source=homepage"), false);
    fakeWindow.navigator.onLine = false;
    assert.equal(recoverRoute(error, url), false);
    fakeWindow.navigator.onLine = true;
    busy = true;
    assert.equal(recoverRoute(error, url), false);
    busy = false;
    typed = true;
    assert.equal(recoverRoute(error, url), false);
    typed = false;
    blocked = true;
    assert.equal(recoverRoute(error, url), false);
    blocked = false;
    assert.deepEqual(attempts, []);
    assert.equal(recoverRoute(error, url), true);
    assert.equal(recoverRoute(error, url), false);
    assert.deepEqual(attempts, [url]);
    assert.match([...cache.values()].join(""), /^\d+$/);
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else Reflect.deleteProperty(globalThis, "window");
    if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument);
    else Reflect.deleteProperty(globalThis, "document");
  }
});
