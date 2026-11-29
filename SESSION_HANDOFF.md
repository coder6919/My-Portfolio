# SESSION_HANDOFF.md

Last updated: 2026-11-29
Phase: 4 — content (services and contact complete)
Branch: `redesign/classic-portfolio`
Source changes in T3.1: `src/router/`, `src/layouts/`, `src/pages/`, `src/explore/`,
`src/styles/classic.css`, `src/main.jsx`, `src/AppRoutes.jsx`, `src/index.css`,
`index.html`, `public/fonts/`. Docs: `DESIGN_SYSTEM.md`, `MOTION_SPEC.md`,
`ARCHITECTURE.md`, `TASKS.md`, this file.

## Current state

- T4.14 is complete at `/#services`, `/#contact`, and `/contact`.
  Services links to Patient Management, Groundwork, and SiteCare. Both
  contact views use the same email link, copy feedback, and social links.
  The older PDF link was removed from the classic Contact page because that
  copy contains a phone number. The public résumé replacement is T4.15.
- Services and Contact passed the production build and Chrome checks at the
  eight review widths and the 720/721 px navigation boundary. Keyboard focus,
  the three example links, and successful and denied clipboard responses passed
  with no console errors. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-contact-review`.
- T4.13 is complete. About includes the portrait and education, Experience
  includes three résumé-backed roles and dates, and the profile has five
  expertise groups and four certification titles. Issuers and credential URLs
  were absent from the supplied résumés.
- Profile sections passed the production build and Chrome at 320, 375, 390,
  414, 768, 1024, 1440, and 1920 px. Keyboard focus and the Elan link, direct
  anchors, and browser Back passed with no console errors. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-profile-review`.
- T4.12 is complete at `/#workspace`. The homepage chapter explains the
  monitor and drawers and shows desktop and portrait stills from the actual
  `/explore` camera. The live canvas and scene code load on entry.
- The 3D chapter passed the production build and Chrome at 320, 375, 390,
  414, 768, 1024, 1440, and 1920 px. Keyboard entry, mobile canvas, browser
  Back, Index return, lamp toggle, and Monitor control passed. The homepage
  requested no scene modules. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-workspace-review`.
- T4.11 is complete at `/projects/saffron-and-sage`. The case study uses
  homepage and seasonal menu captures and describes the restaurant concept
  and its configurable reservation handoff. The source uses placeholder
  contact details. The hosted site was not independently verified in this pass.
- Saffron & Sage passed the production build and Chrome at 320, 375, 390,
  414, 768, 1024, 1440, and 1920 px. Local restaurant menu tabs and the full-menu
  toggle passed. Portfolio focus, deep links, Back, image zoom, and both
  indexes passed with no console errors. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-saffron-review`.
- T4.10 is complete at `/projects/sitecare`. The case study documents the
  draft-to-published snapshot flow, workspace isolation, and share/PDF
  delivery. It uses SiteCare’s locally rendered, built-in sample report.
  The hosted SiteCare link was not independently verified in this pass.
- SiteCare passed the production build and Chrome at 320, 375, 390, 414,
  768, 1024, 1440, and 1920 px. Focus, deep links, Back, image zoom, and
  both indexes passed with no console errors. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-sitecare-review`.
- T4.9 is complete at `/projects/video-streaming`. The case study uses
  library and sign-in crops and documents the Express, Cloudinary, MongoDB,
  and Plyr workflow. The shared 3D project data uses the verified architecture
  and exact repository link. Lambda and benchmark claims await artifacts.
- Video Streaming passed the production build and Chrome at 320, 375, 390,
  414, 768, 1024, 1440, and 1920 px. Keyboard focus, direct links, Back,
  image zoom, both indexes, and shared-layout regressions passed with no
  console errors. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-video-review`.
- T4.8 is complete at `/projects/fraud-ring-detection`. The case study uses
  a graph-only capture and the verified evaluation. The 3D project data now
  uses the correct recall assignment: 0.16% graph, 0.93% Random Forest.
  The case study distinguishes ring-level and transaction-level precision.
- Fraud Ring Detection passed the production build and Chrome at 320, 375,
  390, 414, 768, 1024, 1440, and 1920 px. Keyboard focus, deep links, Back,
  image zoom, and index links passed with no console errors. Screenshots are
  in `C:\Users\ssaif\AppData\Local\Temp\portfolio-fraud-review`.
- T4.7 is complete at `/projects/vaultbank`, reachable from the homepage
  project index and Work page. The case study documents the transactional
  transfer flow, simulated confirmation, and scheduled interest. The
  sign-in screenshot came from the local application with blank fields.
- VaultBank passed the production build and Chrome checks at 320, 375,
  390, 414, 768, 1024, 1440, and 1920 px. Focus, direct links, Back, capture
  zoom, and the three flagship case studies passed with no console errors.
  Screenshots are in `C:\Users\ssaif\AppData\Local\Temp\portfolio-vaultbank-review`.
- T4.6 is complete at `/projects/rag-support-agent`. Groundwork’s case
  study uses the verified demo landing capture and documents hybrid
  retrieval, reranking, the pre-generation gate, and structured citations.
  The published figures come from the recorded 21-question Ragas run and
  12 separate behavior checks. A completed cited-answer capture and
  hosted-demo availability check are pending.
- Groundwork passed the production build and Chrome checks at 320, 375,
  390, 414, 768, 1024, 1440, and 1920 px. Keyboard focus, deep links, Back,
  image zoom, and Elan/Patient regressions passed with no console errors.
  Screenshots are in `C:\Users\ssaif\AppData\Local\Temp\portfolio-groundwork-review`.
- T4.5 is complete at `/projects/patient-mgmt`. The page and homepage share a
  service diagram based on the Java résumé: Kafka carries patient events to
  billing, and gRPC connects billing with analytics. The case study links to
  the project repository and uses the diagram while product captures are pending.
- Patient Management passed the build and Chrome checks at 320, 375, 390,
  414, 768, 1024, 1440, and 1920 px, including keyboard focus, deep links,
  browser Back, and an Elan regression check. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-patient-review`.
- The user approved moving forward from the homepage review. T4.4 is
  complete at `/projects/elan`, with the homepage and work index linking
  into the case study. It uses the verified verbal and progress captures,
  documents the voice workflow and architecture, and treats the analytics
  chart as an example. The scored-results capture can be added later.
- Elan passed the production build and Chrome checks at 320, 375, 390, 414,
  768, 1024, 1440, and 1920 px. Keyboard focus, section links, browser Back,
  and full-size capture links passed with no console errors. Screenshots are
  in `C:\Users\ssaif\AppData\Local\Temp\portfolio-elan-review`.
- The About section now uses the supplied studio portrait, and the classic
  header uses a tight face crop. The source PNG is archived in
  `docs/profile-assets/` and the public WebPs are in `public/profile/`.
- The user approved implementation through the classic homepage milestone.
  The homepage, shared navigation, linked work index, and responsive imagery
  are ready for review. Leave further case studies and motion for later work.
- All 11 supplied PNG originals and the captured 3D room remain under
  `docs/project-captures/`. The homepage loads 10 cropped or redacted WebP
  derivatives from `public/projects/`. The tentative study checklist remains
  in the archive. Elan results and a completed Groundwork answer can be added
  when supplied.
- Chrome checked 320, 375, 390, 414, 768, 1024, 1440, and 1920 px, including
  the mobile menu keyboard path, reduced motion, route focus, and lazy 3D
  entry and return. Screenshots are in
  `C:\Users\ssaif\AppData\Local\Temp\portfolio-home-review`.
- Direction A “Night Index” approved, with B’s technical plates inside case studies
  and C’s cinematic treatment for `/explore` only.
- Positioning approved: “Software Engineer — Java & AI Systems”.
- Phase 2 approved 2026-11-27 with visual refinements recorded in
  `DESIGN_SYSTEM.md` §6–§15 and `MOTION_SPEC.md`.
- T3.1 implemented and verified: route table, hand-rolled history router with
  scroll restoration and focus reset, RootLayout (skip link, sticky header, nav,
  footer), ExploreLayout with a lazy 3D chunk, five page shells, classic/3D CSS
  split, self-hosted Newsreader.
- No new dependencies installed. No production source deleted. 3D drawer work
  untouched.

## Git state

- `feature/3d-project-drawer`: commit `5bb85b9` holds the 3D drawer work.
- Tag `snapshot-3d-drawer-pre-redesign` → `5bb85b9`.
- `redesign/classic-portfolio`: commit `1d72cd1` adds the project docs,
  `prototype/`, and `spike/`. Commit `b150560` contains T3.1.
- `main` at `0e83cc0`, untouched. Nothing pushed. Production deployment untouched.
- Working tree also holds `dist/` build output. Do not discard `dist/`.
- `spike/dist`, `spike/.ssr`, and `spike/prerender-report.json` are git-ignored.

## T3.1 — router shell (complete)

Files:

- `src/router/routes.js` — route table, `matchRoute`, per-route metadata, `navItems`.
- `src/router/Router.jsx` — `RouterProvider`, `useRouter`, `useLocation`, `Link`;
  push/replace, scroll save/restore, hash scroll, focus reset to `#main`.
- `src/layouts/RootLayout.jsx` — skip link, sticky header, nav with `aria-current`,
  resume link, footer.
- `src/layouts/ExploreLayout.jsx` — bare full-screen shell, Suspense fallback,
  `← Index` link.
- `src/explore/WorkspaceRoute.jsx` — lazy; adds/removes `body.explore-mode`;
  imports `../index.css` so Tailwind and Three.js stay out of the classic entry.
- `src/pages/` — `HomePage`, `WorkPage`, `ProjectPage`, `ContactPage`,
  `NotFoundPage`.
- `src/AppRoutes.jsx` — route→layout/page switch plus document title,
  description, canonical updates.
- `src/styles/classic.css` — tokens, shell, hero, work rows, pages, contact,
  footer, explore shell, responsive, reduced motion.
- `src/index.css` — 3D-only styles scoped to `body.explore-mode`; Tailwind loads
  only with the explore chunk.
- `index.html` — self-hosted `faces.css`, Newsreader preload, theme-color,
  updated title/description.
- `public/fonts/` — 7 files, 376 KB, copied from `prototype/fonts/`.

Verified in headless Chrome at `http://127.0.0.1:5176`:

- Skip link is the first Tab stop, visible on focus, 2 px oxide outline.
- Client nav to `/work` updates path, title, description, `aria-current`, scrolls
  to 0, focuses `main`.
- Scroll restoration: 267 → `/contact` (0) → back → `/work` at 267.
- Direct load `/projects/fraud-ring-detection` works; unknown path renders 404.
- `/explore` renders canvas, no classic header, body locked, back link present.
- Returning to `/`: body/html overflow restored, scrollable, type not collapsed.
- Zero console errors on all routes.
- No horizontal overflow at 320/375/768/1024/1440 on `/`, `/work`, `/contact`,
  project, `/explore`, `/nope`.
- Build: classic JS 215.30 KB raw / 68.32 KB gzip; classic CSS 9.72 KB /
  2.54 KB gzip. 3D chunk 1377.11 KB / 408.24 KB gzip + 48.61 KB CSS, separate.

Screenshots: `C:\Users\ssaif\AppData\Local\Temp\opencode\shots\*-t31-*.png`
(1440 home/work/project/contact/explore; 375 home/work/project/contact;
320 home).

Known gaps carried into later tasks:

- Hero right side is intentionally empty; the measured axis lands in T3.6.
- Nav is a plain link row; desktop resume menu and mobile focus trap are T3.3/T3.4.
- All eight projects in the classic Work index now have full case studies.
- `index.html` still loads Google Fonts for the 3D HUD weights; removal and
  subsetting are T3.2.
- Font payload 376 KB; production requires subsetting to ≤150 KB.
- Prerender is proven in `spike/` but not wired into the Vite build, so
  JS-disabled readability is not yet claimable.

## Refined design decisions (2026-11-27)

- Density ladder: hero (very sparse) → featured work (large, image-led) → index
  (compact) → case study (dense plates) → 3D chapter (cinematic).
- Featured work is product-led, not diagram-heavy. Elan: layered captures.
  Patient: architecture plate plus animated flow. RAG: product capture plus
  retrieval spine.
- Hero keeps the serif name; adds a functional measured axis (6 ticks, live
  section position, anchor links) on desktop only. Mobile section index and the
  ghost “00” are removed. Hero→work handoff uses a clip plus 40 px overlap.
- Complete index stays compact: hover previews on desktop, thumbnails on mobile,
  project info always available without hover.
- 3D chapter uses an authentic render capture with a wireframe→render scroll
  scrub, no Three.js on the classic home, static fallback on mobile and for
  reduced motion.

## Content and asset blockers

- Archived and verified 11 supplied PNG originals in `docs/project-captures/`
  on 2026-11-29. See `ARCHITECTURE.md` §4a for the file mapping. The study
  checklist is tentatively identified as AI LifeSaver. The Video Streaming
  grid matches the existing thumbnail. Public image preparation (T4.2) is
  still pending.
- Captures still needed or to recover from earlier material: Elan scored
  results, Groundwork completed cited answer and retrieval trace, VaultBank
  screens and SiteCare report editor. Patient Management product captures
  are still pending.
- Open confirmations: Elan repo/screenshots and pricing/margin; VaultBank
  hosted demo URL; Patient captures (`ptm1.webp`/`ptm2.webp` show
  unrelated products); Video Streaming deployment and benchmark artifacts;
  Fraud demo availability; AI LifeSaver / MovieFlix /
  InterviewAI inclusion; phone policy;
  domain, availability, and contact preferences.

## Evidence added this session

- SiteCare: multi-tenant B2B SaaS. React 19 / TS / Vite / Tailwind 4 plus
  FastAPI / SQLAlchemy 2 / Alembic / PostgreSQL / WeasyPrint. RLS with a
  restricted DB role, immutable report snapshots, SHA-256 share links,
  97 backend tests passing (9 Nov 2026). Live at `https://sitecare-nine.vercel.app/`.
- Saffron & Sage: live at `https://saffron-saga.vercel.app/`, repo
  `https://github.com/coder6919/saffron-saga`.

## Verification status

- Static analysis and build measurement: complete (Phase 0, re-run after T3.1).
- Phase 2 prototype: rendered and screenshotted at 320/375/768/1440/1920; no overflow.
- Prerender spike: built, served, verified in headless Chrome; no console errors.
- T3.1: headless Chrome functional checks plus screenshots at 320/375/1440; no
  overflow, no console errors.
- 3D `/explore`: renders in both the spike and the new route.
- Lighthouse, INP, and real-device testing: not run yet (T3.11, Phase 7).

## Next action

1. Continue Phase 4 one task at a time. Résumé menu and PDFs (T4.15) is next.
2. Use a phone-free résumé PDF before restoring a download link in the homepage
   navigation. The existing PDF contains a phone number.
