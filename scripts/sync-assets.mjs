import { mkdir, readFile, rename, rm } from "node:fs/promises";
import { execFile } from "node:child_process";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const recordsPath = resolve(root, "scripts/asset-sources.json");
const records = JSON.parse(await readFile(recordsPath, "utf8"));
const execFileAsync = promisify(execFile);
const curl = process.platform === "win32" ? "curl.exe" : "curl";
const nullDevice = process.platform === "win32" ? "NUL" : "/dev/null";

for (const asset of records) {
  if (
    !/^[A-Za-z0-9_-]+$/.test(asset.photoId) ||
    !asset.filename.endsWith(".webp") ||
    !Number.isInteger(asset.width) || asset.width < 1 || asset.width > 2400 ||
    !Number.isInteger(asset.height) || asset.height < 1 || asset.height > 2400 ||
    !Number.isInteger(asset.quality) || asset.quality < 1 || asset.quality > 95
  ) {
    throw new Error(`Invalid image source configuration for ${asset.filename ?? "unnamed asset"}`);
  }

  const destination = resolve(root, asset.filename);
  const destinationRelative = relative(root, destination);
  if (isAbsolute(destinationRelative) || destinationRelative.startsWith("..")) {
    throw new Error(`Asset destination must stay inside the project: ${asset.filename}`);
  }

  const downloadUrl = new URL(`/photos/${asset.photoId}/download`, "https://unsplash.com");
  const resolved = await execFileAsync(curl, [
    "--fail", "--silent", "--show-error", "--head", "--location", "--max-time", "60",
    "--output", nullDevice, "--write-out", "%{url_effective}", downloadUrl.href,
  ]);
  const resolvedUrl = resolved.stdout.trim().replace(/^"|"$/g, "");
  if (!resolvedUrl.startsWith("https://images.unsplash.com/")) {
    throw new Error(`Could not resolve approved Unsplash image ${asset.photoId}`);
  }

  const optimizedUrl = new URL(resolvedUrl);
  optimizedUrl.searchParams.set("fm", "webp");
  optimizedUrl.searchParams.set("fit", "crop");
  optimizedUrl.searchParams.set("w", String(asset.width));
  optimizedUrl.searchParams.set("h", String(asset.height));
  optimizedUrl.searchParams.set("q", String(asset.quality));
  if (asset.crop) optimizedUrl.searchParams.set("crop", asset.crop);

  const temporary = `${destination}.part`;
  await mkdir(dirname(destination), { recursive: true });
  try {
    const result = await execFileAsync(curl, [
      "--fail", "--silent", "--show-error", "--location", "--max-time", "90", "--max-filesize", "10000000",
      "--output", temporary, "--write-out", "%{content_type}|%{size_download}", optimizedUrl.href,
    ]);
    const [contentType, byteCount] = result.stdout.trim().split("|");
    if (contentType !== "image/webp" || Number(byteCount) < 1) {
      throw new Error(`Expected a non-empty WebP response for ${asset.filename}; got ${contentType}`);
    }
    await rename(temporary, destination);
    console.log(`Saved ${asset.filename} (${byteCount} bytes)`);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}
