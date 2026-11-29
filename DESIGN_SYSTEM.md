# DESIGN_SYSTEM.md

Status: Direction A approved, with B’s technical plates inside case studies and C’s cinematic treatment for the 3D chapter. One system, not three themes.
Phase: 2 — design system and architecture review.
Full composition reference: `VISUAL_DIRECTIONS.md`.

## Decision log

| Date | Decision | Status |
|---|---|---|
| 2026-11-26 | Direction A “Night Index” approved | Approved |
| 2026-11-26 | B’s plates/diagrams inside case studies | Approved |
| 2026-11-26 | C’s cinematic treatment for `/explore` only | Approved |
| 2026-11-26 | Featured work + complete index, not rows only | Approved |
| 2026-11-26 | Typography-driven hero with fluid type | Approved |
| 2026-11-26 | No three-effect cap; justify every effect | Approved |
| 2026-11-26 | Timeline 10–14 days is a planning target | Approved |

## 1. Design principles

1. **Information first.** The name, role, statement, work, and contact are readable before any effect runs.
2. **One system.** Paper, ink, oxide, hairlines, and the same type families run through the classic site, case studies, and the 3D chapter. The 3D chapter is a dark inversion, not a separate brand.
3. **Structure over decoration.** Rules, numbers, margins, and diagrams carry the identity. No gradients, glow, glass, or card repetition.
4. **Two project systems.** Featured work is large and permanent. The complete index is compact and scannable. Neither depends on hover to convey information.
5. **Motion is craft, not coverage.** Every effect has a purpose, a mobile behaviour, a reduced-motion path, and a performance budget.

## 2. Colour tokens

```css
--color-paper: #F2EDE3;
--color-ink: #101010;
--color-stone: #6E6A61;
--color-rule: #D9D2C5;
--color-oxide: #B4451F;
--color-moss: #4C5A45;
--color-soot: #161513;
--color-bone: #EDE7DA;
--color-focus: #B4451F;
```

Rules:

- Paper/ink is the default surface.
- Oxide is the only brand accent: active numbers, links, focus, one hero rule.
- Moss is a secondary diagram path only; never a UI accent.
- Soot/bone is the 3D chapter and the footer close, not a second theme.
- Diagram lines use ink, oxide, moss, and stone only. No ultramarine, vermillion, copper, or new hues.
- Text contrast: ink on paper ≈ 15:1; stone on paper ≥ 4.5:1; bone on soot ≈ 14:1. Verify with a contrast tool before shipping.
- No gradients. The only scrim is a functional image overlay in the 3D chapter.

## 3. Typography

| Role | Family | Weight | Token |
|---|---|---|---|
| Display | Newsreader | 400/500 | `--font-display` |
| Text | Geist | 400/500 | `--font-text` |
| Meta | JetBrains Mono | 400/500 | `--font-mono` |

All SIL OFL 1.1. Self-host WOFF2, Latin subset, two weights per family. Total font payload ≤150 KB.

Fluid scale:

```css
--text-display: clamp(3.25rem, 1.5rem + 8vw, 9.5rem);
--text-h1: clamp(2.5rem, 1.4rem + 5vw, 6rem);
--text-h2: clamp(2rem, 1.2rem + 3.2vw, 4.5rem);
--text-h3: clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem);
--text-lead: clamp(1.125rem, 1rem + 0.5vw, 1.375rem);
--text-body: clamp(1rem, 0.95rem + 0.2vw, 1.0625rem);
--text-small: 0.875rem;
--text-meta: 0.6875rem;
```

Rules:

- Display line-height 0.90–0.94; tracking −0.035em.
- Body line-height 1.6; measure 60–72ch desktop, 38–46ch mobile.
- Meta uppercase, tracking 0.08em, line-height 1.4.
- Use `text-wrap: balance` for headings; `text-wrap: pretty` for body.
- Long emails/URLs use `overflow-wrap: anywhere`.
- No fixed font-size swaps at breakpoints; use the clamp tokens.
- No italic headings.

## 4. Spacing and grid

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;
--space-9: 96px;
--space-10: 128px;
--space-11: 160px;
--section-y: clamp(64px, 8vw, 160px);
--gutter: clamp(20px, 4vw, 48px);
--max-width: 1440px;
```

Grid:

- 4 columns mobile, 8 tablet, 12 desktop.
- Desktop: 48 px margins, 24 px gutters, max 1360 content within 1440.
- Tablet: 32 px margins.
- Mobile: 20 px margins.
- No nested card grids; sections are composed with columns and rules.

## 5. Component inventory

**Shell:** RootLayout, SkipLink, Nav, MobileMenu, ResumeMenu, Footer, Meta.

**Home:** Hero, HeroIndex, HeroStatement, AvailabilityLine, FeaturedWork, FeaturedProject, ProjectIndex, ProjectRow, ProjectPlate, ThreeChapter, ContactCTA.

**Case study:** CaseStudyHeader, CaseStudyHero, CaseStudyMeta, CaseStudySection, DiagramFigure, AnnotationList, DecisionLog, ResultTable, NextProject.

**About:** ExperienceTimeline, ExperienceEntry, ExpertiseGroups, CertificationList, ServiceList.

**Primitives:** Button, TextLink, ArrowLink, Tag, Rule, SectionHeader, Figure, Caption, CopyEmailButton.

States:

- Buttons/links: default, hover, focus-visible, active, disabled.
- CopyEmailButton: idle, copied, error.
- MobileMenu/ResumeMenu: closed, open, focus-trapped.
- ProjectRow: default, hover (desktop), focus-visible, current.
- No hover-only content.

## 6. Layout specifications

The page is a **curated portfolio**, not a technical report. Density alternates
deliberately: sparse hero → immersive featured work → compact index → dense case
study → medium narrative → compact services → full-bleed dark chapter → sparse
contact. No two adjacent sections share a composition.

### Density ladder

| Section | Density | Vertical space |
|---|---|---|
| Hero | Sparse | 100svh desktop, content-led on mobile |
| Featured work | Immersive | one full stage per project, 80–120vh |
| Complete index | Compact | 72–88 px rows |
| Case study | Dense | editorial measure, no air pockets |
| About / experience | Medium | 48–72 px between entries |
| Services | Compact | three offers, no cards |
| 3D chapter | Full-bleed | 100vh dark, one capture |
| Contact | Sparse | one dominant CTA |

Spacing rule: gap between related blocks is `24–40 px`, between sections
`clamp(64px, 8vw, 112px)`. No section may use the same top/bottom padding as
its neighbour unless it is a deliberate pair (e.g. index rows).

### Desktop home

1. Nav 72 px, sticky, condenses to 56 px.
2. Hero `min-height: 100svh`, type-led, **measured axis** right (see §9).
3. Featured work: three projects, three different compositions (§7).
4. Complete index: compact numbered rows, hairline separators, hover plate.
5. About: two-column text; a portrait or 3D still only if a real asset exists.
6. Experience: three entries (Elan, Eduladdr, DocTunes), ruled timeline.
7. Expertise: five ruled text groups beside a plain certification list.
   Education sits beside the portrait in About.
8. Services: three numbered offers with deliverables, no pricing, no cards.
9. 3D chapter: dark inversion, authentic rendered capture, wireframe→render reveal.
10. Contact: one large email line, copy, socials, resume menu.
11. Footer: name, location, year, back to top.

### Mobile home

1. Nav 56 px.
2. Hero: name, positioning, two-line statement, primary CTA **inside the first
   viewport**. The section index rail is removed entirely.
3. Featured work: stacked, image first, text below, no parallax. Each project is
   still a distinct composition, not a repeated card.
4. Complete index: text rows with a 72 × 48 thumbnail, all information visible.
5. About, experience, expertise, services: one column, 44 px targets.
6. 3D chapter: static rendered capture, single CTA.
7. Contact: full-width email line and copy, then socials, then resume.

### Case study

- Header: number, discipline, title, year.
- Hero figure: 16:9, 1 px border, caption.
- Body: 3-column sticky meta (desktop) + 7-column content.
- Sections: Context, Problem, Architecture, Decisions, Result, Next.
- Diagrams: full-width, numbered callouts, annotation list.
- Mobile: summary block replaces sticky meta; diagrams stack; tables become definition lists.
- Elan opens with the redacted verbal-round capture. The section index is
  sticky on desktop and in the reading flow on mobile. The voice pipeline
  uses a labeled sequence that stacks at narrow widths.
- Groundwork uses its verified demo landing capture on a cool mat, a
  four-stage retrieval sequence, and a compact grid for recorded evaluation
  scores.
- VaultBank pairs its locally captured sign-in screen with a short account
  and transaction summary on a navy surface. The summary stacks below the
  capture on mobile.
- Fraud Ring Detection pairs the graph-only capture with counts from the
  full pipeline run. Its evaluation grid labels ring-level and
  transaction-level measurements separately.
- Video Streaming uses a wide crop of the video library and a narrower crop
  for the sign-in form. The library keeps the category filters and thumbnails
  visible across desktop and mobile.
- SiteCare uses a sample report with its illustrative-data caption above
  the image. The narrow layout shows the checklist excerpt.
- Saffron & Sage puts the homepage capture on a moss mat and pairs it with
  a readable crop of the course tabs and sample menu.

## 7. Featured work specification

Three flagship projects: **Elan**, **Patient Management System**, **RAG Document Q&A**.
VaultBank is the first alternate if a Java-focused flagship is preferred.

Each flagship gets a composition derived from what the product actually is.
The same "diagram in a plate" treatment must not be reused three times.

### Featured 01 — Elan (product-led)

- **Primary visual:** authentic interview-room capture, 16:10, 1 px ink border,
  12 px paper margin.
- **Secondary visual:** results screen inset, 62% width, overlapping the main
  capture bottom-left by 56 px, 1 px border, paper mat. A third capture (progress
  or dashboard) is optional, never more.
- **Caption strip:** mono line under the plate naming the surface
  (`VERBAL ROUND · SCORING · PROGRESS`), not a marketing line.
- Text block below-left: 01, title, one sentence, stack, “Read case study →”.
- Motion: main capture mask-reveals over 700 ms; inset rises 24 px and settles
  with a 120 ms delay; parallax 3% main / 6% inset, desktop only.
- Mobile: main capture, then inset below it at 100% width, no overlap, no
  parallax.

### Featured 02 — Patient Management (architecture-led)

- **Primary visual:** the technical architecture plate, kept and refined. This is
  the one project where the diagram *is* the product story.
- **Animated system flow:** patient service publishes Kafka events for billing.
  A separate connection shows gRPC calls between billing and analytics.
  Each hop highlights for 240 ms with a 400 ms hold; the cycle
  runs once when the plate enters the viewport, then pauses and offers a replay
  affordance on hover/focus.
- No unrelated screenshots. No invented dashboards.
- 7/5 split: plate left 7 columns, text right 5 columns, text vertically centred.
- The homepage and case study share the same labeled diagram. It stacks
  vertically in narrow containers.
- Motion: mask reveal; the flow animation is additive and stops off-screen.

### Featured 03 — RAG Document Q&A (hybrid)

- **Primary visual:** authentic product capture of an answer with citations,
  cropped to the answer column, 7 columns wide.
- **Secondary visual:** a reduced retrieval spine — four nodes (Ingest, Retrieve,
  Generate, Gate) in the outer margin, joined by one hairline, no boxes-in-boxes.
- The spine highlights in step with the caption as the user scrolls, so the
  engineering is legible without a full diagram.
- 5/7 split: text left 5 columns, capture right 7 columns, offset 40 px up.
- Verified metric line (“0.97 faithfulness on 21 questions”) only if confirmed.
- Mobile: capture first, spine collapses to a four-step numbered list under it.

Rules:

- Authentic product imagery is the default. Diagrams complement it.
- Images are always visible. Hover adds nothing essential.
- No rounded cards; plates use 1 px borders and paper margins.
- Mobile: stack image, number/title, summary, stack, link. No masks beyond a
  simple opacity fade.
- Every featured project links to a full case study and, where available,
  live/repo links.
- If an authentic capture does not exist for a project, the composition uses the
  architecture plate and says so; it never substitutes another product's screen.

## 8. Complete index specification

- 8 rows: Elan, Patient, RAG, VaultBank, Fraud, Video Streaming, SiteCare,
  Saffron & Sage.
- 72–88 px rows, 1 px rules, number/title/discipline/year/link.
- Desktop hover: 280 × 180 plate appears to the right, 1 px border, no layout
  shift. Keyboard focus reveals the same plate.
- Mobile: 72 × 48 thumbnail, title, discipline, year, 44 px link; all visible.
- The 3D portfolio gets its own chapter, not an index row.

## 9. Hero refinement

Approved direction: keep the serif, remove the publication feel, add one
engineering idea that is functional rather than decorative.

### The measured axis (desktop)

- A 1 px vertical rule on the right, 6 tick marks, mono labels:
  `01 INDEX · 02 WORK · 03 CASE · 04 EXPERIENCE · 05 SERVICES · 06 ROOM`.
- It is a **live position indicator**: the active tick fills oxide and its label
  gains weight as sections cross the viewport; it is also a set of anchor links.
- It replaces the old boxed index rail. No cards, no numbers floating in space.
- Hidden below 1024 px. Mobile gets a compact “Work ↓” link in the hero instead.
- If IntersectionObserver is unavailable, the axis renders static and inert.

### Typography choreography

- Name in two lines, second line indented `0.08em`; fluid `clamp(3.5rem, 9vw, 9rem)`.
- Load: line masks lift 100% → 0 with 90 ms stagger, 520 ms duration, ease-out.
- Positioning line sets in mono, 40 ms after the second line, with a 1 px rule
  that draws left-to-right over 320 ms.
- Statement fades last. Nothing moves after 900 ms.
- On scroll, the name translates 24 px and fades to 55% opacity; no letter-spacing
  animation, no per-character effects.
- **Readability without motion:** every element is at its final position in the
  DOM and visible at first paint; the animation only transforms what is already
  there. No opacity:0 defaults without a reduced-motion and no-JS escape.

### CTA prominence

- Primary: “Selected work” as a 52 px-tall ink-filled block, 15 px mono label,
  arrow translates 4 px on hover/focus.
- Secondary: “Email me” as a text link with a 1 px underline that thickens to 2 px.
- Both are in the first viewport at every width ≥320 px.
- Hover and focus share one state; focus ring is never removed.

### Transition into selected work

- The hero closes with a full-bleed rule carrying `01 — SELECTED WORK` in mono.
- As the user scrolls, the hero name clips against that rule (the hero is the
  masking container) while the featured stage slides over it by 40 px.
- The effect is transform/overflow only: no pinning, no scroll hijack, no
  snap points. It degrades to a plain rule under reduced motion.

### Removed

- The boxed mobile section index.
- The ghost “00” watermark.
- Any decorative graphic that does not carry information.

## 10. 3D chapter treatment

- Keep the heading: “The portfolio is also a room.”
- **Primary visual:** an authentic capture of the existing 3D workspace, not the
  wireframe drawing.
- Signature transition: the technical wireframe plate and the rendered capture
  occupy the same frame; scrolling scrubs a masked crossfade plus 1.02 → 1.00
  scale over ~60vh. The wireframe is the “plan”, the render is the “room”.
- No Three.js on the classic homepage. Use one AVIF/WebP still (≤180 KB) or a
  muted, looping MP4/WebM (≤1.2 MB, poster, no audio, no autoplay on mobile).
- Mobile and reduced motion: the rendered still alone, no scrub, no video.
- CTA: “Enter the room” with a mono line stating what it costs
  (`WebGL · desktop and mobile · reduced-motion safe`).
- The chapter is full-bleed dark (`--soot`), with the page's only inversion.
- The content pass places the chapter between About and Contact. Its
  desktop and mobile stills show the live camera compositions, and the
  single entry button opens `/explore`. The scroll effect is tracked in Phase 5.

## 11. Services and contact hierarchy

### Services

- Three ruled offers, each with scope, three deliverables, and a project
  example: backend/API, applied AI, and full-stack product work.
- No cards, no icons, no prices, no “packages”. A single closing line states how
  to start (`One email with the problem and the constraint is enough`).
- The section is deliberately compact: it is a doorway, not a brochure.

### Contact

- One dominant element: the email address at display size, as a link, with a
  copy control beside it.
- The email runs full-width on narrow screens. Clipboard feedback uses a
  live status, with instructions to copy manually if the browser denies access.
- Then LinkedIn, GitHub, resume. No form, no calendar embed, no “book a call”.
- A single line of availability wording, only once confirmed by the owner.
- The CTA is the email itself; there is no competing button.

## 12. Imagery and asset rules

- The homepage for visual review pairs the opening typography with a still
  of the actual 3D workspace. Elan layers the interview and analytics
  captures on an oxide field. Patient Management has a service plate.
  Groundwork pairs its live-demo landing capture with a retrieval strip.
  Mobile layouts stack the images and use tighter crops. The featured
  captures link to the larger public WebPs.
- The About section uses the studio portrait in a 4:5 frame beside the bio
  and experience. On mobile, the square crop sits between the heading and
  bio. The classic header uses a separate circular face crop beside the name.
- Every product image must come from the actual product. No stock, no unrelated
  screenshots, no invented dashboards.
- Deliver as AVIF with WebP fallback, 2× max, explicit width/height, `loading="lazy"`
  below the fold, `fetchpriority="high"` on the hero-adjacent capture only.
- Screenshots are framed, never stretched: 1 px border, paper mat, mono caption.
- Diagrams are SVG, authored in the repo, with `role="img"` and a text
  alternative that states the same information.
- Required assets per project are listed in `ARCHITECTURE.md` §4a.
- The supplied Elan verbal round is a candidate for the featured lead image.
  Keep the scored results inset pending a results capture. Use the supplied
  Groundwork pipeline overview as supporting material and reserve the featured
  capture for a completed answer with citations.

## 13. Accessibility and performance in the system

- Body text ≥ 4.5:1; large text ≥ 3:1; focus ring 2 px oxide with 2 px offset.
- Touch targets ≥ 44 × 44 px; no hover-only information.
- `prefers-reduced-motion` removes transforms, masks, parallax, scrubbing, and
  autoplay video.
- Images have descriptive alt text; decorative images use empty alt.
- Initial classic JS ≤120 KB gzip; CSS ≤20 KB gzip; fonts ≤150 KB.
- LCP ≤2.5 s; CLS ≤0.1; INP ≤200 ms; Lighthouse mobile ≥90.
- No Three.js in the classic entry.
- The hero is fully readable with JavaScript disabled.

## 14. Anti-slop checklist

- No blue/purple/pink gradients.
- No glow blobs or decorative gradients.
- No glassmorphism.
- No repetitive rounded cards or bento grids.
- No fake terminals, typewriter hero, skill bars, or arbitrary stats.
- No emoji in the classic site.
- No fake testimonials, client logos, pricing, or guarantees.
- No identical section compositions; featured work, index, about, and 3D chapter
  each have a distinct rhythm.
- No decorative graphic that carries no information.

## 15. Open decisions

- Final positioning line: “Software Engineer — Java & AI Systems” recommended.
- Featured 03 vs VaultBank as the Java flagship.
- Public phone policy.
- Elan pricing/margin disclosure.
- AI LifeSaver and MovieFlix inclusion; the “InterviewAI” capture needs
  identification (Elan build or separate project).
