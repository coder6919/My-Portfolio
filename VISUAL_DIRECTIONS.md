# VISUAL_DIRECTIONS.md

Status: approved 2026-11-26.
Direction A is the primary identity. B’s plates and diagrams live inside case studies. C’s cinematic treatment is limited to `/explore`. One system, not three themes.
No source changes. This document describes composition, not abstract mood.

## Shared quality bar

- No gradients, glow blobs, glassmorphism, bento grids, skill bars, fake terminals, emoji, or invented metrics.
- One accent colour per direction; used for action and emphasis only.
- Hairlines, type, and real project imagery carry the design.
- Mobile is composed separately, not scaled down.
- Every effect is justified, responsive, accessible, and performance-conscious.
- LCP is text or a preloaded, optimised image; no effect may cause layout shift.

---

# A — Night Index

## What you see

A warm ivory page that feels like a printed technical index. Black type, two-digit section numbers, hairline rules, one oxide-red accent, and project images treated like photo plates with paper margins. The 3D room is an appendix, not the front door.

## Palette

| Token | Hex | Role |
|---|---|---|
| Paper | `#F2EDE3` | Page background |
| Ink | `#101010` | Primary text, rules |
| Stone | `#6E6A61` | Secondary text |
| Rule | `#D9D2C5` | Hairlines |
| Oxide | `#B4451F` | Active numbers, links, one hero rule |
| Moss | `#4C5A45` | Rare secondary accent |
| Soot | `#161513` | 3D chapter background |
| Bone | `#EDE7DA` | Text on soot |

## Typography

| Role | Face | Desktop | Mobile |
|---|---|---|---|
| Display | Newsreader 400/500 | 132 px / 0.90 / -0.035em | 52 px / 0.92 |
| Section title | Newsreader 400 | 64–72 px | 30–34 px |
| Body | Geist 400 | 17 px / 1.6 | 16 px / 1.55 |
| Meta | JetBrains Mono 400 | 11–12 px, uppercase, 0.08em | 10–11 px |

Licensing: Newsreader, Geist, JetBrains Mono — all SIL OFL 1.1; self-host WOFF2, Latin subset, two weights each.

## Desktop hero — 1440 × 900

12 columns, 48 px margins, 24 px gutters, max 1360 px.

```
┌────────────────────────────────────────────────────────────────┐
│ SS  SYED SAIFUDDIN   Work About Experience Services Contact  Resume  3D │
├────────────────────────────────────────────────────────────────┤
│ │                                                    ghost 00  │
│ │  SOFTWARE ENGINEER — JAVA & AI SYSTEMS              01 Work  │
│ │                                                     02 About │
│ │  Syed                                               03 Exp   │
│ │      Saifuddin                                      04 Serv  │
│ │                                                     05 Cont  │
│ │  I build backend systems and the AI layers           Now:    │
│ │  that sit on top of them.                            ...     │
│ │                                                              │
│ │  Selected work ↓      Email ↗                                │
├────────────────────────────────────────────────────────────────┤
│ SELECTED WORK 2024—2026                    ENTER THE 3D ROOM ↗ │
└────────────────────────────────────────────────────────────────┘
```

- Masthead 72 px; monogram 32 × 32 px, 1 px ink border.
- Eyebrow at y=140: mono 11 px, oxide, preceded by a 24 px rule.
- Name at y=180: two lines; second line indented 80 px; a 1 px oxide vertical rule 120 px tall sits at x=48.
- Statement at y=470: 20 px Geist, max 520 px.
- Availability at y=540: mono 11 px, stone.
- CTAs at y=580: text links with 1 px underlines; 1 px divider between them.
- Right rail x=1000–1360: five 44 px rows, hairline under each; “Now” block below.
- Bottom rule at y=760; caption left, 3D link right.
- Ghost “00” in Newsreader 400 px at 4% ink, cropped by the right edge.
- On scroll: masthead condenses to 56 px; name rises 24 px and fades to 60% over 300 px.

## Mobile hero — 375 × 812

20 px margins; 56 px top bar; no ghost number; LCP is the name.

```
┌─────────────────────┐
│ SS            Menu  │
│                     │
│ SOFTWARE ENGINEER   │
│ JAVA & AI SYSTEMS   │
│                     │
│ Syed                │
│   Saifuddin         │
│                     │
│ I build backend     │
│ systems and the AI  │
│ layers...           │
│                     │
│ Nagpur · Available  │
│                     │
│ Selected work    ↓  │
│ Email            ↗  │
│                     │
│ 01 Work             │
│ 02 About            │
│ 03 Experience       │
│ 04 Services         │
│ 05 Contact          │
│                     │
│ ENTER THE 3D ROOM ↗ │
└─────────────────────┘
```

- Name 52 px; second line indented 24 px.
- Index rows 48 px tall with hairlines; numbers in mono.
- CTAs are full-width 48 px rows, not pills.
- Hero fits within `100svh` minus the top bar; index begins at the fold.

## Projects

**Desktop index:** six 120 px rows separated by 1 px rules.

```
01   GroundWork — RAG knowledge agent        AI / RAG     2025   Live ↗
     Hybrid retrieval, reranking, cited answers.
02   Fraud Ring Detection                   Graph ML     2025   Live ↗
     ...
```

- Columns: number, title + description, discipline, year, link.
- Hover: row tint 3%; a 320 × 240 px image plate appears to the right of the cursor, rotated −2°, 1 px ink border, 12 px paper margin. It follows with a 120 ms lag and fades in 180 ms. No layout shift.
- Mobile: each project is a 16:9 image with 1 px border, title 24 px, description 15 px, stack mono 12 px, 44 px case-study link. Images always visible.

**Case study:** full-width header (number, category, title 72 px, 16:9 hero figure), then a 3-column sticky meta rail and a 7-column body. Sections: Context, Problem, Architecture, Decisions, Result, What I’d do next. Rules between sections; diagrams in 1 px ink with oxide primary path. Mobile: summary block replaces sticky meta; diagrams stack; callouts become a numbered list.

## Navigation

- Desktop masthead as drawn; condenses on scroll.
- Resume menu: 280 px paper panel, 1 px ink border, two rows — “Software Engineering (Java)” and “AI Engineering” — each with a mono “PDF” label and a drawn download icon.
- 3D link: 32 px outlined box; hover fills ink, text paper.
- Mobile: full-screen paper overlay; five numbered links in Newsreader 40 px, 64 px rows; resume rows; 3D CTA at the bottom; 40 ms stagger; focus trap; Escape; scroll lock.

## Identity

Monogram “SS” in a 1 px square. Two-digit index numbers. Hairline rules instead of cards. Oxide used only for active numbers, links, and one hero rule. 2% static paper noise. Project images as plates, never full-bleed. 1 px line icons; no emoji.

## Motion

| Effect | Purpose | Trigger | Mobile | Reduced motion |
|---|---|---|---|---|
| Hero line reveal | Establish hierarchy | Load | 450 ms opacity + 12 px | Instant |
| Rule draw | Make the grid feel constructed | Load | Horizontal only | Instant |
| Index hover shift | Affordance | Hover | Active state only | No shift |
| Project plate follow | Preview without navigating | Hover, fine pointer | Disabled | Disabled |
| Image mask reveal | Rhythm for large figures | Scroll into view | Opacity + 12 px | Instant |
| Sticky case-study meta | Orientation in long reads | Scroll | Summary block | Static |
| Page transition | Continuity index → case study | Route change | 250 ms fade | 120 ms fade |
| 3D entry | Cinematic threshold | CTA | 400 ms fade | Instant |

Durations: 120–180 ms hovers, 400–700 ms entrances, 700 ms image reveals. Easing `cubic-bezier(0.22, 1, 0.36, 1)`.

## Trade-offs

Strongest recruiter clarity and performance; distinctive through type and structure. Less immediately cinematic; depends on copy quality; needs real project plates.

---

# B — Working Drawing

## What you see

A drafting sheet: 1 px frame, corner ticks, title block, faint grid, and a large system schematic drawn in ink. Each project is a numbered plate with annotation arrows. The personality comes from real architecture, not decoration.

## Palette

| Token | Hex | Role |
|---|---|---|
| Paper | `#EDE9DF` | Background |
| Ink | `#14171A` | Text, lines |
| Grid | `#CFC9BA` | Faint grid, rules |
| Ultramarine | `#1F3FA3` | Primary annotation |
| Vermillion | `#D4462A` | Trade-offs, warnings |
| Steel | `#5B6670` | Secondary text |

## Typography

| Role | Face | Desktop | Mobile |
|---|---|---|---|
| Display | Archivo 500/600 | 96–120 px | 44–52 px |
| Body | Archivo 400 | 16–17 px / 1.55 | 16 px / 1.55 |
| Annotation | IBM Plex Mono 400 | 11–12 px | 10–11 px |
| Labels | Archivo Narrow 500 | 10 px, 0.12em | 10 px |

Licensing: Archivo, IBM Plex Mono, Archivo Narrow — SIL OFL 1.1; self-host.

## Desktop hero — 1440 × 900

```
┌─ sheet frame ──────────────────────────────────────────────────┐
│ SYED SAIFUDDIN / SOFTWARE ENGINEER          SHEET 01 / 05      │
│ JAVA · AI SYSTEMS                                              │
│                                                                │
│   Client ──▶ API ──▶ Service A ──▶ PostgreSQL                  │
│      │        │         │                                      │
│      │        └──▶ Service B                                   │
│      │                                                         │
│   Docs ──▶ Chunk ──▶ Embed ──▶ Retrieve ──▶ Rerank ──▶ LLM     │
│                                                                │
│   I design services and retrieval systems,                     │
│   then document the trade-offs.                                │
│                                                                │
│ View the plates →   Email              REV 03 / 2026           │
└────────────────────────────────────────────────────────────────┘
```

- 1 px ink frame inset 24 px; corner ticks; title block bottom-right.
- Schematic 760 × 420 px, inline SVG; 1 px lines; ultramarine primary path; one vermillion callout.
- Left-margin annotations with leader lines: “JWT auth”, “idempotent writes”, “hybrid retrieval”.
- No photograph in the hero; the diagram is the visual.
- On scroll: diagram pins for 200 px while annotations highlight in sequence, then releases.

## Mobile hero — 375 × 812

```
┌───────────────────┐
│ SYED SAIFUDDIN    │
│ JAVA · AI SYSTEMS │
│ ┌───────────────┐ │
│ │ Client        │ │
│ │   ↓           │ │
│ │ API           │ │
│ │   ↓           │ │
│ │ Service       │ │
│ │   ↓           │ │
│ │ PostgreSQL    │ │
│ └───────────────┘ │
│ I design services │
│ and retrieval...  │
│ [View the plates] │
│ Email             │
│ SHEET 01 · 2026   │
└───────────────────┘
```

- Frame inset 12 px; simplified vertical flow; no leader lines in the hero.
- Annotations become a numbered list below the diagram.
- Title block becomes a three-row mono table.

## Projects

**Index:** a sheet register table — Plate, Project, Discipline, Year, Links. 72 px rows, 1 px rules. Hover tints the row 4% ultramarine and reveals a 240 × 160 px thumbnail in the right margin. Mobile: stacked plates with a 16:9 figure and caption block.

**Case study:** a plate with a title block, a full-width figure with 1–5 numbered callouts, then a two-column notes section. Decisions are a table: Decision / Alternative / Why / Trade-off. Results are a table with a “measured on” column. The architecture diagram is the hero. Mobile: title block, figure, numbered notes, stacked sections; tables become definition lists.

## Navigation

- Sheet header inside the frame: “SS / PORTFOLIO” left, section index centre, Resume + 3D right.
- 1 px progress line fills ultramarine with scroll.
- Mobile: compact “SS” + “Index” bar; index opens as a sheet with large numbered rows.

## Identity

Drawing frame, corner ticks, title block, revision stamp, 8 px faint grid, measurement ticks. Annotation system with leader lines and numbered circles. Ultramarine primary, vermillion for trade-offs. Screenshots are figures with captions (“FIG. 03 — Fraud ring graph”), never fake browser chrome.

## Motion

| Effect | Purpose | Trigger | Mobile | Reduced motion |
|---|---|---|---|---|
| Schematic draw | Explain the system | Load | Simplified, 500 ms | Static |
| Annotation sequence | Guide the eye | Load / scroll | All visible | Static |
| Hero pin + highlight | Connect labels to nodes | Scroll, desktop | Disabled | Static |
| Plate hover | Preview | Hover | Tap state | Disabled |
| Figure mask | Reveal figures | Scroll | Opacity | Instant |
| Decision row highlight | Scanability | Hover / focus | Focus state | No tint |
| Page transition | Continuity | Route change | 250 ms fade | 120 ms fade |
| 3D entry | Threshold | CTA | 400 ms fade | Instant |

## Trade-offs

Most distinctive and most credible for systems roles; diagrams are authentic proof. Highest content burden; annotation legibility on mobile needs discipline; less emotional for freelance clients.

---

# C — After Hours

## What you see

A warm, dark studio at night. A real capture of the 3D room fills the first screen, with the name in high-contrast display type over a functional scrim. Project stills are large and cinematic, captions are quiet, and one copper lamp motif ties the site to the room.

## Palette

| Token | Hex | Role |
|---|---|---|
| Soot | `#12100F` | Background |
| Bone | `#EDE6D8` | Primary text |
| Copper | `#B5793F` | Accent, rules, lamp |
| Ember | `#C4552F` | Active states |
| Ash | `#7A7166` | Secondary text |
| Night | `#1B2420` | Secondary surfaces |

## Typography

| Role | Face | Desktop | Mobile |
|---|---|---|---|
| Display | Bodoni Moda 400/500 | 140–160 px | 56–64 px |
| Body | Instrument Sans 400 | 17 px / 1.6 | 16 px / 1.55 |
| Meta | DM Mono 400 | 11–12 px | 10–11 px |

Licensing: Bodoni Moda, Instrument Sans, DM Mono — SIL OFL 1.1; self-host, subset, limit weights to keep fonts ≤150 KB.

## Desktop hero — 1440 × 900

```
┌────────────────────────────────────────────────────────────────┐
│ [ full-bleed 3D room still, dark scrim left → right ]          │
│                                                                │
│  SYED SAIFUDDIN — SOFTWARE ENGINEER                            │
│                                                                │
│  Syed                                                          │
│  Saifuddin                                                     │
│  ─────                                                         │
│  Backend systems, AI features, and the details                 │
│  that make them feel inevitable.                               │
│                                                                │
│  [View selected work]   [Enter the room]                       │
│                                                                │
│  ● LAMP / ON                                        SCROLL ↓   │
└────────────────────────────────────────────────────────────────┘
```

- Real 1440 × 900 room capture, AVIF/WebP ≤150 KB, preloaded.
- Scrim from 90% soot left to 20% right; functional, not decorative.
- Name 140 px Bodoni, bone; 80 px copper rule; statement 20 px at 80% bone.
- Filled bone primary button (ink text, 48 px, 2 px radius); outlined secondary.
- On scroll: image scales 1.0→1.04 over 600 px; scrim deepens; name rises 40 px.

## Mobile hero — 375 × 812

```
┌───────────────────┐
│ [4:5 room still]  │
│ SS          Menu  │
│                   │
│ SYED SAIFUDDIN    │
│                   │
│ Syed              │
│ Saifuddin         │
│ ─────             │
│ Backend systems,  │
│ AI features...    │
│                   │
│ [View work]       │
│ [Enter the room]  │
└───────────────────┘
```

- Image cropped 4:5, `object-position: 60% 40%`, ≤80 KB, `fetchpriority="high"`.
- Text over the lower scrim; name 56 px; CTAs full-width 48 px.
- No parallax; image static.
- If LCP exceeds 2.5 s, fall back to a typographic soot hero and move the image below the fold.

## Projects

- Full-width 16:9 stills stacked with 24 px gaps. Caption block bottom-left: number, title 48 px Bodoni, one-line description, stack mono, case-study link.
- Desktop: caption sticks within the project’s scroll range; image scales 1.0→1.03; next still slides over the previous with a 1 px bone edge, like a film strip.
- Mobile: 4:5 still, caption below the image, title 32 px, 48 px link; no sticky, no scale.
- Case study: full-bleed hero, narrow 640 px text column, two-up image pair, credits block. The 3D project is a special chapter with a centred “Enter the room” button.

## Navigation

- Floating 64 px bar, 24 px from the top and sides; soot at 92%, 1 px bone border at 12%, 2 px radius (not glass).
- Left monogram + name; centre links; right Resume + 3D with a 1 px lamp icon.
- Hides on scroll down, returns on scroll up, 200 ms.
- Mobile: 56 px solid soot bar; full-screen overlay with Bodoni 40 px links, resume rows, 3D CTA; focus trap.

## Identity

Lamp motif: 1 px lamp icon, copper dot, “LAMP / ON” microcopy. Warm dark palette, one copper accent. 3% static grain. Real captures, full-bleed, 1 px bone border at 12%. High-contrast Bodoni display against plain sans body. 1 px line icons; no emoji.

## Motion

| Effect | Purpose | Trigger | Mobile | Reduced motion |
|---|---|---|---|---|
| Hero image settle | Cinematic entrance | Load | 600 ms, 1.02→1 | Instant |
| Name reveal | Hierarchy | Load | 500 ms | Instant |
| Scrim deepen | Readability | Scroll, desktop | Static | Static |
| Project image scale | Depth | Scroll, desktop | Static | Off |
| Sticky caption | Reading rhythm | Scroll, desktop | Caption below | Static |
| Film-strip overlap | Continuity | Scroll, desktop | Stack | Static |
| Nav hide/reveal | Reclaim space | Scroll direction | Same | No hide |
| Magnetic CTAs | Tactility | Hover, fine pointer | Disabled | Disabled |
| 3D iris | Threshold | CTA | 500 ms fade | Instant |
| Page transition | Continuity | Route change | 250 ms fade | 120 ms fade |

## Trade-offs

Most emotional and memorable; best bridge to the 3D room. Highest asset and LCP risk; current screenshots are dashboards, not cinematic stills; can overshadow engineering content.

---

# Comparison

| Criterion | A · Night Index | B · Working Drawing | C · After Hours |
|---|---|---|---|
| Recruiter clarity | High | High | Medium |
| Distinctiveness | High | Very high | Very high |
| Performance ceiling | Very high | High | Medium |
| Content burden | Medium | Very high | High |
| Mobile simplicity | High | Medium | Medium |
| Freelance appeal | Medium | Medium | High |
| Engineering credibility | High | Very high | Medium |
| Asset dependency | Low | Medium | High |
| Risk | Low | Medium | High |

# Recommendation

Direction A as the shell. Use B’s plate and diagram grammar for case studies, and C’s cinematic treatment only for the 3D chapter. This is one system, not a blend of three skins.

A is the strongest fit because it solves recruiter clarity first, keeps performance high, treats Java and AI work equally, and remains distinctive through typography and structure rather than fragile effects. B’s diagrams supply engineering proof inside case studies. C supplies one memorable threshold into the room.

# Approval questions

1. Which direction: A, B, C, or A with B/C subsystems?
2. Is the 10–14 day target fixed, with scope adjusting rather than quality?
3. Approve the local snapshot and isolated redesign branch strategy?
4. Send both updated resumes when ready.
