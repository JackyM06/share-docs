import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
const clientRoot = path.join(distRoot, "client");
const outputRoot = path.join(distRoot, "kcdn");

await readFile(path.join(clientRoot, ".vite", "manifest.json"), "utf8");

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-export", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

const response = await worker.fetch(
  new Request("http://localhost/", { headers: { accept: "text/html" } }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with HTTP ${response.status}`);
}

let html = await response.text();
for (const assetPath of [
  "_next/",
  "favicon.svg",
  "file.svg",
  "globe.svg",
  "window.svg",
]) {
  html = html.replaceAll(`/${assetPath}`, `./${assetPath}`);
}

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(clientRoot, outputRoot, { recursive: true });
await writeFile(path.join(outputRoot, "index.html"), html, "utf8");

for (const generatedOnlyPath of [
  ".assetsignore",
  ".vite",
  "_headers",
  "vinext-client-entry-manifest.json",
]) {
  await rm(path.join(outputRoot, generatedOnlyPath), { recursive: true, force: true });
}

console.log(`KCDN static package: ${outputRoot}`);
