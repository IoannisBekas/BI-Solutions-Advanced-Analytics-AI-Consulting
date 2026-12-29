import compression from "compression";
import inventory from "../../shared/search-routes.json";

// Restrict document compression to the public prerender inventory. No private
// checkout, API, streaming or arbitrary fallback responses are included.
const publicPaths = new Set(inventory.routes.flatMap(route =>
  route.render === "react" ? route.locales.map(locale =>
    (locale === "en" ? "" : "/" + locale) + (route.path === "/" ? "" : route.path)
  ) : [],
));
publicPaths.add("/el/meiosi-kostous-delivery");

export function publicAssetCompression() {
  return compression({
    filter(req, res) {
      if (req.method !== "GET" && req.method !== "HEAD") return false;
      const isBuildAsset = /^\/assets\/[^/]+\.(?:css|js)$/.test(req.path);
      const isPublicDocument = publicPaths.has(req.path.replace(/\/$/, ""))
        && res.statusCode === 200 && res.get("Content-Type")?.includes("text/html") === true;
      return (isBuildAsset || isPublicDocument) && compression.filter(req, res);
    },
  });
}
