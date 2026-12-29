import { build as esbuild } from "esbuild";
import { build as viteBuild } from "vite";
import { cp, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { spawn } from "child_process";
import { getDeployBasePath, joinBasePath } from "./deployBase";
import { prerenderClient } from "./prerender";
import { previousAssets, previousProductionAssets, retainAssets } from "./previous-assets";

// server deps to bundle to reduce openat(2) syscalls
// which helps cold start times
const allowlist = [
  "bcryptjs",
  "cors",
  "express",
  "express-rate-limit",
  "helmet",
  "jsonwebtoken",
  "resend",
];
// NOTE: better-sqlite3 is a native addon (.node) and MUST remain external.
// esbuild cannot bundle native C++ bindings — they must be loaded from node_modules at runtime.

async function buildAll() {
  const publicDir = path.resolve("dist", "public");
  const previous = process.env.BI_PREVIOUS_PUBLIC_DIR;
  let snapshot = await previousAssets(previous || publicDir, Boolean(previous));
  if (!snapshot.size && process.env.RAILWAY_ENVIRONMENT_NAME === "production") {
    snapshot = await previousProductionAssets();
  }
  await rm("dist", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();
  await writeGitHubPages404();

  console.log("prerendering marketing pages...");
  await prerenderClient();
  console.log(`Retained ${await retainAssets(publicDir, snapshot)} previous hashed client assets.`);

  await buildNestedApp("Quantus", path.resolve("apps", "quantus"), path.join("quantus", "workspace"));
  await buildNestedApp(
    "Power BI Solutions",
    path.resolve("apps", "powerbi-solutions"),
    path.join("power-bi-solutions", "workspace"),
  );
  await buildNestedApp("Bonusaki", path.resolve("apps", "bonusaki"), path.join("bonusaki", "demo"));

  for (const appName of ["bnb-companies", "sol-companies", "btc-companies"]) {
    console.log(`copying ${appName} dashboard...`);
    const source = path.resolve("apps", appName);
    const target = path.resolve("dist", "public", appName);
    // Only dashboard assets are public; updater scripts and local credentials stay out.
    for (const asset of ["index.html", "css", "js", "data"]) {
      await cp(path.join(source, asset), path.join(target, asset), { recursive: true });
    }
  }

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["apps/server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: externals,
    logLevel: "info",
  });

  // Build Quantus Express server — compile TS to JS so we can run with
  // plain `node` in production instead of tsx (which has ESM resolution issues).
  console.log("building Quantus server (with resolveExtensions + .ts imports)...");
  const quantusPkg = JSON.parse(
    await readFile(path.resolve("apps", "quantus", "package.json"), "utf-8"),
  );
  const quantusDeps = [
    ...Object.keys(quantusPkg.dependencies || {}),
    ...Object.keys(quantusPkg.devDependencies || {}),
  ];
  await esbuild({
    entryPoints: [path.resolve("apps", "quantus", "server", "index.ts")],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/quantus-server.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: quantusDeps,
    resolveExtensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
    logLevel: "info",
  });
}

async function writeGitHubPages404() {
  const rootBase = getDeployBasePath();
  const quantusBase = joinBasePath(rootBase, "quantus/workspace");
  const powerBIBase = joinBasePath(rootBase, "power-bi-solutions/workspace");
  const bonusakiBase = joinBasePath(rootBase, "bonusaki/demo");
  const outputPath = path.resolve("dist", "public", "404.html");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Redirecting…</title>
    <script>
      (function () {
        var redirectKey = "__bisolutions_redirect__";
        var currentUrl = window.location.pathname + window.location.search + window.location.hash;
        var repoBase = ${JSON.stringify(rootBase)};
        var quantusBase = ${JSON.stringify(quantusBase)};
        var powerBIBase = ${JSON.stringify(powerBIBase)};
        var bonusakiBase = ${JSON.stringify(bonusakiBase)};

        function normalize(value) {
          if (!value) return "/";
          return value.endsWith("/") ? value : value + "/";
        }

        function matchesProductPath(value, prefix) {
          return value === prefix || value.indexOf(prefix + "/") === 0;
        }

        function pickTarget(pathname) {
          var normalizedRoot = normalize(repoBase);
          var relativePath = pathname.indexOf(normalizedRoot) === 0
            ? pathname.slice(normalizedRoot.length)
            : pathname.replace(/^\\/+/, "");

          if (matchesProductPath(relativePath, "quantus/workspace")) {
            return quantusBase;
          }

          if (matchesProductPath(relativePath, "power-bi-solutions/workspace")) {
            return powerBIBase;
          }

          if (matchesProductPath(relativePath, "bonusaki/demo")) {
            return bonusakiBase;
          }

          return repoBase;
        }

        try {
          sessionStorage.setItem(redirectKey, currentUrl);
        } catch (error) {
          console.warn("Unable to persist GitHub Pages redirect target.", error);
        }

        window.location.replace(pickTarget(window.location.pathname));
      })();
    </script>
  </head>
  <body></body>
</html>
`;

  await writeFile(outputPath, html, "utf-8");
}

function runCommand(command: string, args: string[], cwd: string) {
  const isWindows = process.platform === "win32";
  const commandLine = [command, ...args].map(quoteCommandPart).join(" ");

  return new Promise<void>((resolve, reject) => {
    const child = spawn(
      isWindows ? "cmd.exe" : command,
      isWindows ? ["/d", "/s", "/c", commandLine] : args,
      {
      cwd,
      stdio: "inherit",
      },
    );

    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} ${args.join(" ")} failed with exit code ${code ?? "unknown"}`));
    });

    child.on("error", reject);
  });
}

async function buildNestedApp(
  label: string,
  cwd: string,
  targetSubdirectory: string,
) {
  console.log(`linting ${label}...`);
  await runCommand("npm", ["run", "lint"], cwd);

  console.log(`building ${label}...`);
  await runCommand("npm", ["run", "build"], cwd);

  const sourceDist = path.resolve(cwd, "dist");
  const targetDist = path.resolve("dist", "public", targetSubdirectory);
  await cp(sourceDist, targetDist, { recursive: true });
}

function quoteCommandPart(value: string) {
  if (!/[ \t"]/u.test(value)) {
    return value;
  }

  return `"${value.replace(/"/g, '\\"')}"`;
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
