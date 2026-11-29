# ARCHITECTURE.md

Status: Phase 2 proposal for review.
Branch: `redesign/classic-portfolio`
No Phase 3 implementation has started.

## 1. Routes

| Route | Purpose | Rendering |
|---|---|---|
| `/` | Classic home | Prerendered |
| `/work` | Complete project index | Prerendered |
| `/projects/:slug` | Case study | Prerendered per slug |
| `/contact` | Contact and freelance enquiry | Prerendered |
| `/explore` | Existing 3D workspace | Lazy client shell + static intro |
| `*` | 404 | Static 404 |

Home anchors: `/#work`, `/#about`, `/#experience`, `/#expertise`,
`/#certifications`, `/#services`, `/#workspace`, and `/#contact`.
No separate About/Experience/Services pages in v1.
`/work` is justified by seven core projects; it is not a duplicate of the home’s three featured projects.

## 2. Code structure

```
src/
  main.jsx
  app/
    router.jsx
    RootLayout.jsx
  routes/
    Home.jsx
    Work.jsx
    Project.jsx
    Contact.jsx
    NotFound.jsx
    Explore.jsx
  classic/
    components/
    styles/
  experience/
    WorkspaceApp.jsx
    workspace.css
  data/
    profile.js
    projects.js
    experience.js
    skills.js
    services.js
    site.js
    index.js
  lib/
    seo.js
    motion.js
```

`src/scene`, `src/ui`, and `src/interactions` stay in place. The current 3D composition moves into `experience/WorkspaceApp.jsx`; the scene internals are not rewritten.

## 3. Lazy loading

- `Explore.jsx` uses `React.lazy` + `Suspense`.
- Prefetch the 3D chunk on pointer/focus intent.
- Vite `manualChunks` isolates `three`, `@react-three/*`, and `postprocessing`.
- Tailwind and 3D global styles load only with `/explore`.
- Classic uses tokens + CSS Modules.
- Verify with the bundle analyzer that no Three module appears in the classic entry.

## 4. Shared content architecture

One data source for both experiences. Additive fields keep the 3D modals working.

```js
// profile
{ name, positioning, summary, location, availability, email,
  github, linkedin, leetcode, resumes: { java, ai }, siteUrl }

// project
{ slug, title, category, year, role, status, featured,
  summary, problem, constraints, architecture, decisions[],
  outcomes[], stack[], media[], links: { github, live, caseStudy },
  evidence, screenshots, thumbnail, description, highlights }
```

Helpers: `getProjectBySlug`, `featuredProjects`, `allProjects`, `coreProjects`.

### Experience

1. **Elan — Independent Software Engineer (AI)** — 09/2025–Present.
2. **Eduladdr Solutions — Software Engineer Intern** — 02/2025–05/2025.
3. **DocTunes AudioTech — Software Engineer Intern** — 06/2024–01/2025.

### Core projects

| Project | Status | Role | Presentation |
|---|---|---|---|
| Elan | Live product | Founder / full-stack & AI engineer | Featured 01 |
| Patient Management System | Case study | Backend/microservices engineer | Featured 02 |
| RAG Document Q&A | Live demo | AI engineer | Featured 03 |
| VaultBank | Portfolio simulation | Java full-stack engineer | Complete index |
| Fraud Ring Detection | Live demo | ML/full-stack engineer | Complete index |
| Video Streaming Platform | Public repository | Full-stack engineer | Complete index |
| SiteCare | Live product | Full-stack engineer | Complete index |
| Saffron & Sage | Restaurant site concept | Frontend engineer | Complete index |
| Interactive 3D Portfolio | Live | Creative engineer | 3D chapter |

Optional, pending confirmation: AI LifeSaver, MovieFlix, InterviewAI (may be an
earlier Elan build).

### 4a. Asset manifest (required before Phase 4)

The 11 supplied PNGs and a new workspace render are archived at their original
resolution in [docs/project-captures](docs/project-captures/). The table lists
filenames without the `.png` extension. The homepage uses dedicated WebP
derivatives under `public/projects/`, exported by
`scripts/prepare_home_captures.py`. The script removes or crops out account
details and exports legible mobile crops for the two featured product screens.

| Project | Archived originals | Still needed or to review |
|---|---|---|
| Elan | `elan-verbal-round`, `elan-analytics`, `elan-dashboard` | Scored results for the featured inset. Check visible account details before export. |
| Patient Management | — | The homepage and case study share an authored architecture plate. Verified product screenshots are still pending. |
| RAG Document Q&A (Groundwork) | `groundwork-landing`, `groundwork-pipeline-overview` | Capture a completed answer with citations and the retrieval trace. The landing is mid-stream and the overview explains the pipeline. |
| VaultBank | `vaultbank-sign-in` | Public sign-in captured locally with blank fields. Accounts, transfer, and statement captures are still pending. |
| Fraud Ring Detection | `fraud-flagged-rings`, `fraud-account-detail` | The case study uses a graph-only crop of the flagged-ring overview. The account-detail original remains in the archive. |
| Video Streaming | `video-streaming-home`, existing `yt2.webp` | The case study uses crops of the library and blank sign-in form. The library crop excludes channel and account labels. |
| SiteCare | `sitecare-landing`, `sitecare-sample-report` | Case study uses the built-in sample rendered locally. A verified report-editor capture is pending. |
| Saffron & Sage | `saffron-and-sage-hero`, `saffron-and-sage-menu` | The case study uses a homepage crop and a locally captured menu with illustrative prices. |
| 3D workspace | `workspace-render`, `workspace-chapter-desktop`, `workspace-chapter-mobile` | Homepage hero uses the original crop. The chapter serves a desktop or portrait WebP captured from the corresponding live camera. |
| Study rescue checklist | `study-rescue-checklist` | Confirm the project identity. It appears to be AI LifeSaver. |
| InterviewAI | — | Identify the earlier capture before use. |

Rules: no stock imagery, no unrelated product screens, no invented dashboards.
If a capture is missing, the composition uses the architecture plate and says so.

### Expertise groups

- Systems & Backend: Java, Spring Boot, Spring Security, JPA/Hibernate, Kafka, gRPC, REST, JWT, Node/Express.
- AI & Retrieval: Python, LangChain, RAG, Claude/GPT, Qdrant, Voyage AI, Cohere reranking, Ragas, voice AI, prompt engineering, scikit-learn, TensorFlow.
- Frontend: React, Redux Toolkit, JavaScript, HTML/CSS, Tailwind, D3.
- Data & Infrastructure: PostgreSQL, MySQL, MongoDB, Docker, AWS Lambda, Vercel, Railway, Netlify, Render, Git, Postman, k6.
- Foundations: DSA, OOP, SOLID.

### Services

Backend APIs and integrations, applied AI, and full-stack applications each
link to a related case study. The homepage and `/contact` share the public
email, clipboard feedback, and LinkedIn and GitHub links.

## 5. Content reconciliation from the two resumes

**Confirmed and adoptable**

- Elan is a live product at tryelan.com; independent role since 09/2025.
- Elan: REST APIs, PostgreSQL (Neon), Razorpay, Judge0, Railway, Vercel; ~300-question bank; MongoDB→PostgreSQL migration; voice pipeline Deepgram→Claude→ElevenLabs; job-description modes; coding lab in three languages.
- Eduladdr and DocTunes dates and responsibilities match the current data.
- Patient Management publishes patient events through Kafka for billing to consume asynchronously. Billing and analytics communicate over gRPC. The Java résumé confirms Spring Boot REST APIs, normalized PostgreSQL persistence, and Docker containers.
- RAG: LangChain, Claude, Qdrant, Voyage AI embeddings, Cohere reranking, Ragas; 0.97 faithfulness, 0.90 context precision, 0.95 context recall; 10/12 adversarial checks; 0% baseline precision/recall.
- Fraud: 590,540 transactions, 43,071 derived accounts, and 86 candidate rings. At 76 alerts per method, two of four flagged rings had a majority-fraud mix. Graph transaction recall was 0.16% on the full dataset. The held-out Random Forest run recorded 63% transaction precision and 0.93% recall.
- Video: the public source confirms Express, MongoDB, Cloudinary, Plyr,
  route-level React lazy loading, and JWTs in HttpOnly cookies. The résumé
  records Lambda and benchmark claims pending deployment and test artifacts.
- VaultBank: Spring Security/JWT, accounts, deposits/withdrawals/transfers, scheduled interest engine, fraud-risk checks, PostgreSQL, Docker, Swagger.
- Education, certifications, and awards match.

**Conflicts / decisions**

| Issue | Resolution |
|---|---|
| Current title “AI/ML Engineer” narrows the Java audience | Recommend “Software Engineer — Java & AI Systems” |
| Elan missing from current data | Add as experience and featured project |
| VaultBank missing | Added to the complete index with the case study |
| Patient gRPC described as future in old resume | New resume confirms implemented; adopt |
| AI LifeSaver says Kafka/WebSockets/sub-100 ms | README says Gemini 2.0 Flash/Cloud Run task triage; correct or omit |
| MovieFlix says Appwrite media indexing | README says Appwrite logs search terms; correct or omit |
| Fraud recall and precision assignment | Use the project README and evaluation code. The graph and Random Forest precision measures use different units. |
| Video deployment and benchmarks | Public source does not establish Lambda deployment or the reported PageSpeed and k6 runs. The case study uses source-backed architecture and behavior. |
| SiteCare | Local source and tests verify the published snapshot, workspace isolation, and web/PDF rendering workflow. |
| Elan pricing/margin (~₹55, 52–59%) | Confirm whether to publish |
| Phone number | Decide whether it appears on the public site/PDFs |

## 6. Prerender and deployment

Decision after the T2.6 spike (`spike/README.md`): prerender with Vite + React,
no router dependency, no framework migration.

- React Router library mode.
- Build-time prerender for `/`, `/work`, `/projects/:slug`, `/contact`.
- Route-specific title, description, canonical, OG, Twitter, JSON-LD.
- Hydrate with `hydrateRoot`.
- `/explore` gets a static intro, fallback, and link back.
- `vercel.json` for SPA fallback, headers, and static-file precedence.
- Fallback: SPA rewrites + client meta, then prerender before launch.
- No Next.js migration.

Spike results (verified, `spike/prerender-report.json`):

- 10 routes + `404.html` emitted as real HTML with per-route metadata.
- Directory-per-route output serves directly on Vercel with `cleanUrls`; no
  rewrite or SPA fallback is needed for known routes.
- Classic entry graph reaches **0** Three.js chunks. `/explore` is a separate
  1.34 MB chunk loaded only on that route.
- Hydration is clean, and client navigation updates title, description, and
  canonical.
- `src/index.css` is global and load-bearing for the 3D app; it must be split
  into `explore.css` (viewport lock) and `base.css` (shared tokens) in Phase 3.

## 7. Performance strategy

Budgets:

| Metric | Budget |
|---|---|
| Classic initial JS | ≤120 KB gzip |
| Classic CSS | ≤20 KB gzip |
| Fonts | ≤150 KB total |
| LCP | ≤2.5 s |
| CLS | ≤0.1 |
| INP | ≤200 ms |
| Lighthouse mobile | ≥90 |
| Home total weight | ≤500 KB |

Implementation:

- No Three/R3F/postprocessing in the classic entry.
- Route-level splitting; lazy `/explore`; intent prefetch.
- Self-host fonts, subset, preload display/body regular, `size-adjust` fallback.
- AVIF/WebP responsive images; explicit dimensions; lazy below fold; preload hero.
- GSAP deferred; no Lenis initially; no continuous loops.
- Remove unused classic dependencies; Tailwind only in the 3D bundle.
- Measure with Lighthouse, WebPageTest, bundle analyzer, and a real device.

## 8. Accessibility strategy

- Semantic landmarks; one `h1` per page; logical headings.
- Skip link; visible 2 px focus ring; `aria-current`.
- Mobile menu and resume menu: focus trap, Escape, restore focus, `inert` background.
- 3D modals: `role="dialog"`, `aria-modal`, labelledby, focus trap.
- Canvas: accessible name, keyboard HUD, WebGL fallback with link back.
- Contrast verified for every token pair; fix the current 0.90 failure.
- Alt text for content images; empty alt for decoration.
- PDFs text-based and labelled; phone policy confirmed.
- Copy-email uses `aria-live`.
- Reduced motion, 200% zoom, Windows High Contrast.
- Test with axe, Lighthouse, keyboard-only, and a screen-reader spot check.

## 9. Git and deployment state

- `feature/3d-project-drawer` has a local commit `5bb85b9` with the 3D drawer work.
- Tag `snapshot-3d-drawer-pre-redesign` points to that commit.
- `redesign/classic-portfolio` branches from it; docs commit `1bd7a0a`.
- `main` untouched; nothing pushed; production deployment untouched.
- `dist/` changes remain uncommitted generated artifacts.

## 10. Open questions

1. Approve “Software Engineer — Java & AI Systems”.
2. Featured 03: RAG or VaultBank?
3. Elan repo access and screenshots.
4. VaultBank hosted demo link, if available. Repository confirmed at `https://github.com/coder6919/valut-Bank`.
5. Patient screenshots. Repository identified at `https://github.com/coder6919/patient-management-system`.
6. Video Lambda confirmation.
7. Confirm hosted Fraud demo availability before launch.
8. AI LifeSaver and MovieFlix inclusion.
9. Public phone and Elan margin disclosure.
10. Domain, availability, and contact preferences.
