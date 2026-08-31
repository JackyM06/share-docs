import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildRoot = path.join(projectRoot, "dist", "kcdn-single-build");
const outputRoot = path.join(projectRoot, "dist", "kcdn-single");

let html = await readFile(path.join(buildRoot, "index.html"), "utf8");
const files = await readdir(buildRoot);
const jsFile = files.find((file) => file.endsWith(".js"));
const cssFile = files.find((file) => file.endsWith(".css"));

if (!jsFile || !cssFile) {
  throw new Error("Expected one JavaScript file and one CSS file from the KCDN build");
}

let javascript = await readFile(path.join(buildRoot, jsFile), "utf8");
const css = await readFile(path.join(buildRoot, cssFile), "utf8");
const pageSource = await readFile(path.join(projectRoot, "app", "page.tsx"), "utf8");
const referencedAssets = new Set(
  [...pageSource.matchAll(/asset\("([A-Za-z0-9._-]+)"\)/g)].map((match) => match[1]),
);

const mimeTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const embeddedAssets = {};

for (const file of referencedAssets) {
  const extension = path.extname(file).toLowerCase();
  const mimeType = mimeTypes[extension];
  if (!mimeType) {
    throw new Error(`Unsupported embedded asset type: ${file}`);
  }

  const contents = await readFile(path.join(projectRoot, "public", "assets", "jingyitong", file));
  embeddedAssets[file] = `data:${mimeType};base64,${contents.toString("base64")}`;
}

const assetFactoryPattern = /([A-Za-z_$][\w$]*)=>`\.\/assets\/jingyitong\/\$\{\1\}`/;
if (!assetFactoryPattern.test(javascript)) {
  throw new Error("Unable to find the compiled Jingyitong asset helper");
}

javascript = javascript.replace(
  assetFactoryPattern,
  (_, parameter) => `${parameter}=>(${JSON.stringify(embeddedAssets)})[${parameter}]`,
);

html = html
  .replace(/\s*<link[^>]+rel="stylesheet"[^>]*>/g, "")
  .replace(/\s*<script[^>]+src="[^"]+"[^>]*><\/script>/g, "")
  .replace("</head>", () => `<style>${css}</style></head>`)
  .replace(
    "</body>",
    () => `<script type="module">${javascript.replaceAll("</script", "<\\/script")}</script></body>`,
  );

const hash = createHash("sha256").update(html).digest("hex").slice(0, 8);
const outputName = `jingyitong-slide.${hash}.html`;

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await writeFile(path.join(outputRoot, outputName), html, "utf8");

console.log(`KCDN single-file package: ${path.join(outputRoot, outputName)}`);
