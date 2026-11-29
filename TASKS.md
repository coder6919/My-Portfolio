# TASKS.md

One task at a time. Each task is independently verifiable.
Stop at every phase checkpoint.
Schedule target: 10–14 developer-days. Quality gates are fixed; if content or assets are late, scope and schedule adjust.

## Phase 0 — Investigation — complete

- [x] T0.1 Repository, dependencies, Git state audited.
- [x] T0.2 Build, bundle, live deployment, direct routes audited.
- [x] T0.3 Data, resume, screenshots, GitHub claims audited.
- [x] T0.4 Design references reviewed where accessible.

## Phase 1 — Direction — complete

- [x] T1.1 Direction A approved, with B’s plates and C’s 3D chapter.
- [x] T1.2 Java and AI resumes received and extracted.
- [x] T1.3 Initial project claims reconciled; open questions recorded.
- [x] T1.4 3D WIP snapshot committed locally and tagged.
- [x] T1.5 Project docs created.

## Phase 2 — Design system and architecture — current

- [x] T2.1 Final tokens, type scale, grid, spacing.
- [x] T2.2 Component inventory and states.
- [x] T2.3 Route map, data model, content architecture.
- [x] T2.4 Featured work and complete index composition.
- [x] T2.5 Updated motion, performance, and accessibility strategy.
- [x] T2.6 Prerender spike for project routes. Isolated in `spike/`; see
  `spike/README.md`. 11 HTML documents, per-route metadata, direct routes,
  404, hydration, and classic/Three.js isolation verified in headless Chrome.
- [x] T2.7 Static style tile at 320/375/768/1440 and screenshots. Prototype at
  `prototype/` covers 320/375/768/1440/1920 with no horizontal overflow.
- [x] T2.8 Phase 2 review and approval (approved 2026-11-27).

Acceptance: design system and architecture approved (approved 2026-11-27 with
visual refinements recorded in DESIGN_SYSTEM.md §6–§12 and MOTION_SPEC.md);
prerender proven; style tile visually verified.

## Phase 3 — Classic foundation

- [x] Classic homepage milestone ready for visual review. Includes the hero,
  desktop and mobile navigation, three featured projects, work index links,
  experience and contact, and an image link to the existing 3D workspace.

- [x] T3.1 Router shell, RootLayout, skip link, scroll restoration. Verified:
  skip link first Tab stop, client nav + head updates, scroll restoration,
  direct project route, 404, `/explore` isolation, zero console errors, no
  overflow at 320/375/768/1024/1440. Classic 68.32 KB gzip JS, 2.54 KB gzip CSS.
- [ ] T3.2 Tokens/base CSS; isolate 3D global styles into the explore chunk.
- [ ] T3.3 Desktop navigation, resume menu, 3D link.
- [ ] T3.4 Mobile menu with focus trap.
- [ ] T3.5 Footer.
- [ ] T3.6 Hero: fluid type, measured axis, CTA hierarchy, handoff rule.
- [ ] T3.7 Featured 01 Elan: layered authentic captures, mask + parallax.
- [ ] T3.8 Featured 02 Patient: architecture plate + animated system flow.
- [ ] T3.9 Featured 03 RAG: product capture + retrieval spine.
- [ ] T3.10 Complete project index: 8 rows, hover plate, mobile thumbnails.
- [ ] T3.11 Responsive verification at 320–1920, keyboard, reduced motion.

Acceptance: no overflow; keyboard and focus work; classic JS ≤120 KB gzip;
Lighthouse ≥90 on placeholder content; screenshots captured; hero readable with
JS disabled.

## Phase 4 — Content

- [ ] T4.1 Verified data model, slugs, and asset manifest.
- [ ] T4.2 Capture and optimize authentic product imagery (see ARCHITECTURE §4a).
- [ ] T4.3 Case-study template: header, meta, sections, diagrams, decisions.
- [x] T4.4 Elan case study. Interview and analytics captures, practice workflow,
  voice pipeline, engineering decisions, and what shipped. Verified in Chrome.
- [x] T4.5 Patient Management case study. Shared architecture plate, service
  workflow, and Kafka/gRPC trade-offs. Verified in Chrome.
- [x] T4.6 Groundwork case study. Demo capture, retrieval and citation pipeline,
  confidence gate, engineering trade-offs, and scoped evaluation results.
- [x] T4.7 VaultBank case study. Local sign-in capture, transfer and interest
  workflows, repository link, and homepage and Work index entries.
- [x] T4.8 Fraud Ring Detection case study. Graph capture, investigation
  workflow, model comparison with metric definitions, and browser review.
- [x] T4.9 Video Streaming case study. Verified upload and playback
  architecture, library and sign-in crops, and browser review.
- [x] T4.10 SiteCare case study. Built-in sample report capture, publishing
  workflow, workspace isolation, and browser review.
- [x] T4.11 Saffron & Sage case study. Homepage and menu captures, keyboard
  menu behavior, configurable reservation handoff, and browser review.
- [x] T4.12 3D Portfolio chapter with authentic desktop and mobile renders,
  WebGL entry, and browser review.
- [x] T4.13 About, education, experience, expertise, and certifications.
  Résumé-backed content, responsive layouts, and keyboard review.
- [x] T4.14 Services and contact. Three project-backed offers, shared contact
  section, copy-email feedback, and browser review.
- [ ] T4.15 Resume menu and PDFs.
- [ ] T4.16 OG images, sitemap, robots, JSON-LD.

Acceptance: every claim verified; no placeholder copy; all links work; resume downloads work; OG images exist.

## Phase 5 — Motion

- [ ] T5.1 Motion utilities and reduced-motion guard.
- [ ] T5.2 Hero choreography: line masks, axis ticks, handoff clip.
- [ ] T5.3 Scroll text and rule reveals.
- [ ] T5.4 Featured 01 layered masks and parallax.
- [ ] T5.5 Featured 02 system-flow animation.
- [ ] T5.6 Featured 03 retrieval-spine highlight.
- [ ] T5.7 Sticky case-study meta and ring explorer.
- [ ] T5.8 Navigation transitions and magnetic CTAs.
- [ ] T5.9 Page transitions and wireframe→render scrub.
- [ ] T5.10 Cleanup and INP verification.

Acceptance: every effect justified; reduced-motion path complete; no CLS;
INP ≤200 ms; no orphaned triggers; no effect hides content before it runs.

## Phase 6 — 3D integration

- [ ] T6.1 Move composition to `WorkspaceApp`.
- [ ] T6.2 Lazy `/explore` with intent prefetch.
- [ ] T6.3 Back link and HUD fix.
- [ ] T6.4 WebGL fallback.
- [ ] T6.5 3D regression check.

Acceptance: classic bundle unchanged; direct `/explore` refresh works; fallback usable; no 3D regression.

## Phase 7 — QA

- [ ] T7.1 Responsive matrix.
- [ ] T7.2 Accessibility audit.
- [ ] T7.3 Performance audit.
- [ ] T7.4 Interaction and regression test.
- [ ] T7.5 Screenshot comparison.

Acceptance: Lighthouse mobile ≥90; LCP ≤2.5 s; CLS ≤0.1; INP ≤200 ms; axe clean; no console errors.

## Phase 8 — Deployment

- [ ] T8.1 `vercel.json`, build settings, headers.
- [ ] T8.2 Prerender and direct-route verification.
- [ ] T8.3 SEO and OG validation.
- [ ] T8.4 Production smoke test and rollback plan.

Acceptance: direct routes return 200; social previews render; rollback available.

## Phase 2 acceptance criteria

- One unified palette, type system, spacing scale, and component inventory.
- Featured work and complete index both specified.
- Hero refinement specified with fluid type, measured axis, and choreography.
- Routing, content model, performance, and accessibility documented.
- Motion catalog with mobile and reduced-motion behaviour.
- Task breakdown is small enough to verify one at a time.
- Open content questions listed; no invented claims.
- Visual refinements approved 2026-11-27: product-led featured work, varied
  density, hero measured axis, authentic 3D render, stronger services/contact.
