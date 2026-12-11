import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../node_modules/", import.meta.url);
const problems = [];

async function visit(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name === ".bin") continue;
    const path = join(directory, entry.name);
    const manifest = join(path, "package.json");
    try {
      const pkg = JSON.parse(await readFile(manifest, "utf8"));
      if (typeof pkg.version !== "string" || !pkg.version.trim()) problems.push(`${manifest}: invalid version ${String(pkg.version)}`);
    } catch (error) {
      if (error?.code !== "ENOENT") problems.push(`${manifest}: ${error.message}`);
    }
    await visit(path);
  }
}

await visit(root.pathname);
console.log(problems.length ? problems.join("\n") : "All discovered package manifests have versions.");
