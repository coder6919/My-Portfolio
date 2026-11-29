# MOTION_SPEC.md

Status: approved direction, updated for Phase 2 review.
No arbitrary cap on effects. Every effect must be justified, responsive, accessible, and performance-conscious.

## 1. Principles

- Motion clarifies hierarchy, state, or continuity.
- Content is visible before motion; nothing important waits on an animation.
- No scroll hijacking, custom cursor, or continuous decorative loops.
- Desktop may be richer; mobile is simpler, not a scaled-down desktop.
- Every effect has a `prefers-reduced-motion` path.

## 2. Stack

| Technology | Use |
|---|---|
| CSS transitions | Hover, focus, active, menu, colour/opacity/transform |
| Web Animations API | JS-orchestrated entrances without scroll |
| GSAP | Deferred, route-level for signature effects |
| GSAP ScrollTrigger | Sticky/pinned compositions, scroll-linked reveals |
| React Router | Route splitting, scroll restoration, focus management |
| Lenis | Not initially; re-evaluate after launch with real INP data |
| Framer Motion | Not in classic |

## 3. Timing and easing

| Token | Value |
|---|---|
| Hover | 120–180 ms |
| Press | 80–120 ms |
| Micro-state | 160–240 ms |
| Entrance | 400–700 ms |
| Image reveal | 600–800 ms |
| Page transition | 350–500 ms |
| Stagger | 40–80 ms |

Easing:

- Entrances: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Standard: `cubic-bezier(0.4, 0, 0.2, 1)`.
- No bounce or elastic.

## 4. Effect catalog

Every effect must earn its place. If it cannot be described in one sentence of
purpose, it is cut.

| Effect | Purpose | Trigger | Mobile | Reduced motion | Performance |
|---|---|---|---|---|---|
| Hero line mask reveal | Establish hierarchy | Load | Opacity + 12 px | Instant | Transform only |
| Measured-axis tick fill | Show position in the page | Scroll | Hidden | Static ticks | IntersectionObserver |
| Axis label weight shift | Reinforce the active section | Scroll | Hidden | Static | Class toggle |
| Rule draw | Make the grid feel constructed | Load/scroll | Horizontal only | Instant | Scale transform |
| Hero name clip at handoff | Mark the end of the opening | Scroll | Disabled | Disabled | Overflow mask, transform |
| Scroll text reveal | Pace reading | Intersection | Opacity + 8 px | Instant | IntersectionObserver |
| Layered screenshot reveal (Elan) | Show product depth | Scroll | Simple fade | Instant | Two transforms, GPU |
| Layered screenshot parallax (Elan) | Depth, 3%/6% | Scroll, desktop | Disabled | Disabled | Max 6%, transform |
| System flow animation (Patient) | Explain service communication | In-view once | Static diagram | Static diagram | 4 class toggles, no canvas |
| Retrieval spine highlight (RAG) | Tie UX to pipeline | Scroll | Numbered list | Static | Class toggle |
| Project image mask | Reveal large figures | Scroll | Opacity | Instant | Clip-path desktop only |
| Sticky case-study meta | Orientation | Scroll, desktop | Summary block | Static | ScrollTrigger |
| Interactive ring explorer (case study) | Let the reader test the claim | User action | Tap targets | Static SVG | Only on the case page |
| Project plate follow | Preview | Hover, fine pointer | Disabled | Disabled | Transform only |
| Nav condense/hide | Reclaim space | Scroll | Same | No hide | 200 ms transform |
| Nav route transition | Continuity | Route change | 180 ms fade | Instant | Opacity, no layout |
| Magnetic CTA | Tactility | Hover, fine pointer | Disabled | Disabled | Max 6 px |
| Link underline draw | Feedback | Hover/focus | Focus state | Instant | Transform |
| Copy-email state | Confirmation | Click | Same | Same | 150 ms |
| Page transition | Continuity | Route change | 250 ms fade | 120 ms fade | Opacity |
| Wireframe→render scrub | Signature moment | Scroll, desktop | Static render | Static render | Image crossfade, no WebGL |
| 3D chapter transition | Threshold | CTA | 400 ms fade | Instant | Prefetch, no blocking |

## 5. Choreography

### Home load (0–900 ms)

1. Paper and rules visible immediately. Nothing is hidden in the HTML.
2. Name lines rise from masks at 0–700 ms, 90 ms stagger.
3. Positioning line and its rule draw at 150–520 ms.
4. Measured-axis ticks fade in at 300 ms; the first tick is already active.
5. Statement and CTAs fade at 400 ms.
6. No element is hidden after 900 ms.
7. With JS disabled or reduced motion, the page is complete at first paint.

### Hero → selected work handoff

- At the hero's bottom rule, the name translates up and is clipped by the hero
  container over 240 px of scroll.
- The featured stage overlaps the hero by 40 px and settles to 0.
- No pinning, no snap, no scroll duration change.
- Reduced motion: the rule is simply a rule; no clip.

### Scroll

- Hero name rises 24 px and fades to 55% over 300 px.
- Measured axis: active tick switches at 50% viewport; the label goes from stone
  to ink; no animation longer than 160 ms.
- Featured 01: main capture masks in, inset rises 24 px with 120 ms delay;
  parallax 3% / 6% desktop only.
- Featured 02: plate masks in; the flow animation runs once on entry, then
  holds. Replay on hover/focus. Pauses when off-screen.
- Featured 03: capture masks in; the spine highlights one node per 300 px.
- Complete index rows reveal with opacity only.
- 3D chapter: wireframe and render crossfade over ~60vh of scroll; the render
  scales 1.02 → 1.00. No pin.

### Case study

- Header fades; hero figure masks in.
- Sticky meta pins on desktop; active section label changes.
- Diagram draws once; annotations stagger 60 ms.
- Decision rows highlight on hover/focus.
- Interactive ring explorer runs only after the reader engages it; no idle loop.
- Next-project rule draws.

### 3D entry

- Prefetch `/explore` on pointer/focus intent.
- A 600 ms paper-to-soot curtain or iris; no mandatory loader.
- Reduced motion: instant route change.
- Return link is always visible.

## 6. Cleanup

- `useGSAP` or `gsap.context()`; `ctx.revert()` on unmount.
- `gsap.matchMedia()` for desktop and reduced motion.
- `ScrollTrigger.refresh()` after fonts/images.
- Kill triggers on route change.
- Cancel WAAPI animations and remove listeners.
- Pause 3D rendering when the tab is hidden; dispose on unmount.

## 7. Mobile rules

- Opacity + translate ≤16 px, 200–300 ms.
- No parallax, pinning, magnetic effects, custom cursor, or scroll scrubbing.
- The wireframe→render reveal is replaced by the rendered still.
- The system-flow and retrieval-spine animations render as static diagrams with
  all steps visible.
- No clip-path masks if they risk jank; use opacity.
- Touch targets ≥44 × 44 px; no hover-only information.
- Test on a real mid-range Android device if possible.

## 8. Implementation notes

- Scroll-driven effects use `IntersectionObserver` + class toggles first. CSS
  scroll-driven animations (`animation-timeline: view()`) are used only where a
  static fallback is guaranteed and the property is not layout-affecting.
- GSAP is reserved for the hero choreography, the featured masks, and the 3D
  chapter scrub. It is loaded after first paint and never blocks LCP.
- No effect runs on a `requestAnimationFrame` loop. Everything is event- or
  observer-driven, and stops when off-screen or when the tab is hidden.
- Every animated element ships a `prefers-reduced-motion` branch and a no-JS
  readable state.
- Images are decoded before their reveal (`img.decode()`); a failed decode shows
  the image at rest rather than an empty mask.

## 9. Prohibited

- Scroll hijacking.
- Mandatory long loading screens.
- Typewriter hero.
- Fake terminals.
- Continuous background animation.
- Animation that causes layout shift.
- Animation that hides content until it completes.
- Autoplay video with sound.
- Decorative motion with no informational purpose.

## 10. Acceptance

- Every effect has a documented purpose and fallback.
- No CLS from animation.
- INP ≤200 ms on mobile.
- Reduced-motion path complete.
- No orphaned ScrollTriggers after route changes.
- The page is complete and readable with JavaScript disabled.
- Visual verification via screenshots at 320/375/390/768/1024/1440/1920.
