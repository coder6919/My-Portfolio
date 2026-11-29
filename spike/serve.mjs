/**
 * Local stand-in for Vercel's static hosting behaviour, so the spike can be
 * tested the way it will actually be served:
 *
 *   - /explore            -> dist/explore/index.html   (no redirect)
 *   - /projects/<slug>    -> dist/projects/<slug>/index.html
 *   - unknown path        -> dist/404.html, status 404
 *   - hashed assets       -> immutable cache
 *
 * Run: node spike/serve.mjs [port]
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "dist");
const port = Number(process.argv[2] || 4174);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const candidates = [
    path.join(root, clean),
    path.join(root, clean, "index.html"),
    path.join(root, `${clean}.html`),
  ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(root)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const file = resolve(req.url || "/");

  if (!file) {
    const body = fs.readFileSync(path.join(root, "404.html"));
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    res.end(body);
    return;
  }

  const ext = path.extname(file);
  const immutable = /\/(assets|fonts)\//.test(file);

  res.writeHead(200, {
    "Content-Type": TYPES[ext] || "application/octet-stream",
    "Cache-Control": immutable
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  });
  res.end(fs.readFileSync(file));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`spike serving http://127.0.0.1:${port}`);
});
