import { createHash } from "node:crypto";
import production from "./previous-production.json";
import { copyFile, lstat, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

type Chunk = { file: string; css?: string[] };
type ReleaseAssets = Map<string, Buffer>;

/** Snapshot exactly one Vite graph before cleaning dist. Never copy a public
 * directory wholesale, or inherited files would accumulate across releases. */
export async function previousAssets(publicDir: string, required = false): Promise<ReleaseAssets> {
  const manifest = path.join(publicDir, ".vite", "manifest.json");
  let contents: string;
  try {
    contents = await readFile(manifest, "utf8");
  } catch (error) {
    if (!required && (error as NodeJS.ErrnoException).code === "ENOENT") return new Map();
    throw error;
  }
  const graph: Record<string, Chunk> = JSON.parse(contents);
  const files = new Set(Object.values(graph).flatMap(({ file, css }) => [file, ...(css ?? [])]));
  const snapshot: ReleaseAssets = new Map();
  for (const file of files) {
    if (!/^assets\/[\w.-]+-[\w-]{8}\.(?:js|css)$/.test(file)) continue;
    const source = path.join(publicDir, file);
    if (!(await lstat(source)).isFile()) throw new Error(`Invalid release file: ${file}`);
    snapshot.set(file, await readFile(source));
  }
  if (required && !snapshot.size) throw new Error("The previous release contained no hashed Vite assets.");
  return snapshot;
}

export async function retainAssets(publicDir: string, snapshot: ReleaseAssets) {
  let added = 0;
  for (const [file, bytes] of snapshot) {
    try {
      await writeFile(path.join(publicDir, file), bytes, { flag: "wx" });
      added++;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
  }
  return added;
}

// A clean Railway builder cannot see the previous dist. On the first
// rollout bootstrap only the pinned public graph, while its entry is live.
// Explicitly staged assets take precedence. Never fetch credentials, follow
// redirects, or take executable filenames or checksums from a remote manifest.
export async function previousProductionAssets(request = fetch): Promise<ReleaseAssets> {
  const origin = "https://www.bisolutions.group";
  const signal = AbortSignal.timeout(30_000);
  const get = async (pathname: string) => {
    const response = await request(origin + pathname, { signal, redirect: "error", credentials: "omit" });
    if (!response.ok) throw new Error(`Prior build returned HTTP ${response.status} for ${pathname}`);
    return response;
  };
  // An unavailable site must not block a recovery deployment.
  const page = await get("/").then(response => response.text()).catch(() => {
    console.warn("Prior site unavailable. Skipping the first release bootstrap.");
    return "";
  });
  const assets: ReleaseAssets = new Map();
  if (!page.includes(`src="/assets/${production.entry}"`)) return assets;
  const files = production.assets.slice();
  while (files.length) {
    await Promise.all(files.splice(0, 4).map(async ({ file: name, sha256: digest }) => {
      if (!/^[\w.-]+-[\w-]{8}\.(?:js|css)$/.test(name)) throw new Error("Invalid release path");
      const response = await get("/assets/" + name);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (createHash("sha256").update(bytes).digest("hex") !== digest) {
        throw new Error(`Invalid release digest for ${name}`);
      }
      assets.set("assets/" + name, bytes);
    }));
  }
  return assets;
}

/** Stage an isolated seed for the next runner. Reject an existing directory
 * so a stale cache can never be folded into the current release. */
export async function stageAssets(publicDir: string, destination: string) {
  const current = await previousAssets(publicDir, true);
  await mkdir(path.dirname(destination), { recursive: true });
  await mkdir(destination);
  await mkdir(path.join(destination, "assets"));
  await mkdir(path.join(destination, ".vite"));
  await copyFile(path.join(publicDir, ".vite", "manifest.json"), path.join(destination, ".vite", "manifest.json"));
  return retainAssets(destination, current);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const count = await stageAssets(path.resolve("dist/public"), path.resolve("output/vite-release"));
  console.log(`Staged ${count} current hashed client assets.`);
}
