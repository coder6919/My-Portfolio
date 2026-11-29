/**
 * Phase 2 prerender spike.
 *
 * Builds two bundles:
 *   1. client  — classic routes, with /explore reachable only via dynamic import
 *   2. ssr     — Node-only render of the classic tree
 *
 * Then writes one static HTML file per route, with its own metadata, and
 * verifies the classic entry cannot reach Three.js.
 *
 * Run: node spike/prerender.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { routes, notFoundRoute, SITE, NAME } from "./routes.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..");
const dist = path.join(here, "dist");
const ssrDir = path.join(here, ".ssr");

const TEMPLATE = fs.readFileSync(path.join(here, "template.html"), "utf8");

const attr = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const html = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rmrf(target) {
  fs.rmSync(target, { recursive: true, force: true });
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

async function buildClient() {
  await build({
    configFile: false,
    root: repo,
    logLevel: "warn",
    plugins: [react(), tailwindcss()],
    build: {
      outDir: dist,
      emptyOutDir: true,
      manifest: true,
      cssCodeSplit: true,
      assetsDir: "assets",
      rollupOptions: {
        input: { app: path.join(here, "client.jsx") },
      },
    },
  });
}

async function buildServer() {
  await build({
    configFile: false,
    root: repo,
    logLevel: "warn",
    plugins: [react(), tailwindcss()],
    build: {
      ssr: path.join(here, "ssr.jsx"),
      outDir: ssrDir,
      emptyOutDir: true,
      manifest: false,
      rollupOptions: { output: { format: "es" } },
    },
  });

  const entry = walk(ssrDir).find((file) => file.endsWith(".js"));
  if (!entry) throw new Error("SSR build produced no JavaScript entry");
  return import(pathToFileURL(entry).href);
}

function readManifest() {
  const file = path.join(dist, ".vite", "manifest.json");
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function staticClosure(manifest, key, seen = new Set()) {
  if (seen.has(key) || !manifest[key]) return seen;
  seen.add(key);
  for (const next of manifest[key].imports || []) {
    staticClosure(manifest, next, seen);
  }
  return seen;
}

function inlineCss(manifest) {
  const entry = manifest["spike/client.jsx"];
  const files = (entry && entry.css) || [];
  return files
    .map((file) => fs.readFileSync(path.join(dist, file), "utf8"))
    .join("\n");
}

function pageFor({ route, pathname, body, css, entryScript }) {
  const canonical = `${SITE}${pathname === "/" ? "/" : pathname}`;
  const canonicalTag =
    route.status === 404
      ? ""
      : `<link rel="canonical" href="${attr(canonical)}" />`;
  const values = {
    title: attr(route.title),
    description: attr(route.description),
    canonical: attr(canonical),
    canonicalTag,
    robots: route.status === 404 ? "noindex, follow" : "index, follow",
    ogType: route.kind === "project" ? "article" : "website",
    siteName: attr(NAME),
    themeColor: route.entry === "explore" ? "#161513" : "#F2EDE3",
    route: JSON.stringify(pathname),
    body,
    css,
    entry: entryScript,
  };

  return TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    key in values ? values[key] : "",
  );
}

function writePage(pathname, markup) {
  const target =
    pathname === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, pathname.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, markup);
  return path.relative(dist, target).split(path.sep).join("/");
}

async function main() {
  rmrf(dist);
  rmrf(ssrDir);

  await buildClient();
  const manifest = readManifest();
  const entry = manifest["spike/client.jsx"];
  if (!entry) throw new Error("client.jsx is missing from the build manifest");

  const css = inlineCss(manifest);
  const entryScript = `/${entry.file}`;

  const ssr = await buildServer();

  // Static assets that live outside the bundler.
  fs.cpSync(path.join(repo, "prototype", "fonts"), path.join(dist, "fonts"), {
    recursive: true,
  });
  fs.copyFileSync(
    path.join(repo, "public", "favicon.svg"),
    path.join(dist, "favicon.svg"),
  );
  fs.copyFileSync(path.join(here, "vercel.json"), path.join(dist, "vercel.json"));

  const written = [];
  for (const route of routes) {
    const body = ssr.render(route.path);
    const markup = pageFor({ route, pathname: route.path, body, css, entryScript });
    written.push(writePage(route.path, markup));
  }

  // Unknown routes: one static 404 document, rendered through the same tree.
  const notFoundMarkup = pageFor({
    route: notFoundRoute,
    pathname: "/404",
    body: ssr.render("/__not_found__"),
    css,
    entryScript,
  });
  fs.writeFileSync(path.join(dist, "404.html"), notFoundMarkup);

  /* ------------------------------ verification ----------------------------- */

  const files = walk(dist).filter((file) => file.endsWith(".js"));
  const threeChunks = files.filter((file) =>
    /WebGLRenderer|THREE\.WebGLRenderer|class WebGLRenderer/.test(
      fs.readFileSync(file, "utf8"),
    ),
  );

  const reachable = staticClosure(manifest, "spike/client.jsx");
  const reachableFiles = [...reachable]
    .map((key) => manifest[key] && manifest[key].file)
    .filter(Boolean)
    .map((file) => path.join(dist, file));

  const leaked = threeChunks.filter((chunk) => reachableFiles.includes(chunk));

  const classicPages = routes.filter((r) => r.entry === "classic");
  const metadata = classicPages.map((route) => {
    const file =
      route.path === "/"
        ? path.join(dist, "index.html")
        : path.join(dist, route.path.replace(/^\//, ""), "index.html");
    const source = fs.readFileSync(file, "utf8");
    return {
      path: route.path,
      title: source.includes(`<title>${attr(route.title)}</title>`),
      description: source.includes(`content="${attr(route.description)}"`),
      canonical: source.includes(`href="${attr(SITE + route.path)}"`),
      markup: source.includes('class="masthead"') && source.includes('id="main"'),
      noThree: !/<script[^>]+src="[^"]*three/i.test(source),
      inlineRoute: source.includes(`window.__ROUTE__ = ${JSON.stringify(route.path)}`),
    };
  });

  const exploreSource = fs.readFileSync(
    path.join(dist, "explore", "index.html"),
    "utf8",
  );

  const report = {
    generatedAt: new Date().toISOString(),
    origin: SITE,
    pages: written.length + 1,
    written,
    entry: entryScript,
    cssBytes: Buffer.byteLength(css),
    threeChunks: threeChunks.map((file) => path.relative(dist, file)),
    classicReachableFiles: reachableFiles.map((file) => path.relative(dist, file)),
    threeLeakedIntoClassic: leaked.map((file) => path.relative(dist, file)),
    metadata,
    explore: {
      hasSkeleton: exploreSource.includes("The portfolio is also a room."),
      hasBootStatus: exploreSource.includes('id="boot-status"'),
      hasDarkTheme: exploreSource.includes('content="#161513"'),
      scriptCount: (exploreSource.match(/<script/g) || []).length,
    },
    notFound: fs.existsSync(path.join(dist, "404.html")),
  };

  fs.writeFileSync(
    path.join(here, "prerender-report.json"),
    JSON.stringify(report, null, 2),
  );

  const failures = [];
  for (const page of metadata) {
    for (const [check, ok] of Object.entries(page)) {
      if (check !== "path" && !ok) failures.push(`${page.path}: ${check}`);
    }
  }
  if (leaked.length) failures.push("three.js leaked into the classic entry graph");
  if (!threeChunks.length) failures.push("no Three.js chunk was produced");
  if (!report.explore.hasSkeleton) failures.push("explore skeleton missing");

  console.log(
    JSON.stringify(
      {
        pages: report.pages,
        entry: entryScript,
        cssBytes: report.cssBytes,
        threeChunks: report.threeChunks.length,
        classicReachable: report.classicReachableFiles.length,
        leaked: report.threeLeakedIntoClassic,
        metadata: metadata.every((m) =>
          Object.entries(m).every(([k, v]) => k === "path" || v),
        ),
        explore: report.explore,
        notFound: report.notFound,
      },
      null,
      2,
    ),
  );

  if (failures.length) {
    console.error("\nFAILED:\n" + failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("\nPrerender spike passed.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
