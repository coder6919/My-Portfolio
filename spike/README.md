# Prerender spike (Phase 2, T2.6)

An isolated, reversible proof that the classic site can ship **real HTML per
route** without adding a framework or a dependency.

Nothing here is wired into the production app. Delete `spike/` and the existing
site is untouched.

## What it proves

| Question | Answer |
| --- | --- |
| Static HTML per route? | Yes — 10 routes + a 404 document |
| Per-route metadata? | Yes — title, description, canonical, OG, robots, theme-color |
| Direct routes without a rewrite? | Yes — directory `index.html` per route, verified locally with Vercel's `cleanUrls` behaviour |
| Unknown route? | Yes — `404.html` with `noindex` and a real 404 status |
| Hydration? | Yes — `hydrateRoot`, zero console errors, head stays in sync on client navigation |
| Classic isolated from Three.js? | Yes — entry graph has 0 of the 3D chunks; `/explore` loads a separate 1.3 MB chunk |
| 3D preserved? | Yes — the existing `src/App.jsx` mounts unchanged at `/explore` |

## Architecture

```
spike/
  routes.mjs          route table + metadata (shared by build and client)
  classic/App.jsx     the classic tree (spike-sized, not the Phase 3 design)
  classic/classic.css design tokens copied from DESIGN_SYSTEM.md
  explore/mount.jsx   the ONLY module that imports src/App.jsx (dynamic)
  client.jsx          hydrates classic routes, lazy-mounts /explore
  ssr.jsx             renderToString for one path, Node only
  prerender.mjs       builds both bundles, writes HTML, verifies isolation
  serve.mjs           local stand-in for Vercel static hosting
  vercel.json         cleanUrls + immutable asset caching
```

Two builds, one source:

1. **client** — `client.jsx` is the only entry. `/explore` is reachable through
   `import("./explore/mount.jsx")`, so Rollup emits it as a separate chunk.
2. **ssr** — `ssr.jsx` renders the classic tree only. `src/App.jsx` is never in
   the server graph, so no browser API is touched during prerender.

The page is `renderToString(<App initialPath={route.path} />)` injected into
`template.html`, with the route baked into `window.__ROUTE__` before the module
script runs. The client hydrates with the same path, so the first render
matches.

`/explore` is deliberately **not** hydrated. It renders a static skeleton on
the server and the client replaces that skeleton with its own React root. The
3D app keeps its own root, its own CSS, and its own lifecycle.

## Run

```bash
node spike/prerender.mjs     # build + write dist + verify
node spike/serve.mjs 4174    # http://127.0.0.1:4174
```

`SITE_URL` sets the origin used in canonical and OG URLs:

```bash
SITE_URL=https://example.com node spike/prerender.mjs
```

## Verified output

Build (`spike/prerender-report.json`):

- 11 HTML documents: `/`, `/work`, `/contact`, `/explore`, six project pages,
  `404.html`.
- Classic entry: `app-*.js` — **207.5 KB raw**.
- 3D chunk: `mount-*.js` — **1344.8 KB raw**, only requested on `/explore`.
- Inlined CSS: 6.7 KB (no render-blocking stylesheet request).
- `three.js` chunks reachable from the classic entry: **0**.

Browser checks (headless Chrome, 1280×900 unless noted):

| Check | Result |
| --- | --- |
| `/`, `/work`, `/contact`, project pages hydrated | pass |
| Per-page `<title>`, description, canonical in HTML source | pass |
| Client-side nav updates title, description, canonical | pass |
| Console errors / failed requests | none |
| `/explore` mounts the real 3D workspace | pass (canvas renders) |
| `/explore` requests the 3D chunk | pass |
| `/work` requests the 3D chunk | no |
| Unknown path returns 404 document | pass |
| Keyboard focus ring (`:focus-visible`) | 2 px oxide, pass |
| Horizontal overflow at 320 / 375 / 768 / 1024 / 1440 | none, all six routes |

## Findings that change Phase 3

1. **`src/index.css` is global and load-bearing.** It sets
   `html, body, #root { height: 100vh; overflow: hidden }`. The 3D app needs
   that; the classic site must not inherit it. The spike scopes it by only
   loading that CSS from the explore chunk. Phase 3 should split it into
   `explore.css` (global lock) and `base.css` (shared tokens).
2. **Route titles must be updated on the client.** Prerendered metadata is
   correct on load, but client navigation needs a head effect. Implemented here
   in ~15 lines; the Phase 3 router needs the same.
3. **Directory-per-route output works with Vercel as-is.** No rewrite, no SPA
   fallback, no `vercel.json` rewrite needed for the listed routes. `cleanUrls`
   plus `trailingSlash: false` is enough.
4. **The classic entry is 207 KB raw for a near-empty page.** React plus the
   shared data is the floor. Phase 3 must keep the classic tree free of
   `framer-motion`, `gsap`, `lenis`, and `three`, and split data per route.
5. **Fonts are 4 files / ~150 KB on classic routes** and are self-hosted;
   Newsreader variable files still need subsetting before production.
6. **`/explore` has no loading state once the chunk is large.** 1.3 MB raw
   needs a skeleton with real layout, a reduced-motion path, and a fallback
   when WebGL is unavailable.

## Deploying the spike (not done)

The spike is not deployed and does not change production. If it were:

```bash
SITE_URL=https://<domain> node spike/prerender.mjs
# then serve spike/dist as the static root
```

`spike/dist` and `spike/.ssr` are generated and git-ignored.
