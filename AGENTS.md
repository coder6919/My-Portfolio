# AGENTS.md — Operating rules

## Project

Dual-experience portfolio:

- Classic portfolio at `/` — default, fast, accessible, recruiter-first.
- Existing 3D workspace at `/explore` — preserved, lazy-loaded.
- Shared project data, no duplicated content.

Repo: `C:\Projects\my-portfolio`
Current branch: `redesign/classic-portfolio` (from tag `snapshot-3d-drawer-pre-redesign`)
The 3D drawer work is committed at `5bb85b9`; `main` and production are untouched.

## Current phase

Phase 2 — design system and architecture (review pending).
No Phase 3 implementation, dependency installation, commit, merge, or push until approved.

## Timeline

Target 10–14 developer-days, subject to quality and testing.
Do not trade quality for the target. If content or assets arrive late, move the schedule, not the quality gates.

## Git safety

- Do not merge or push `feature/3d-project-drawer` into `main`.
- Preserve the current production deployment.
- Snapshot locally, then create an isolated `redesign/classic-portfolio` branch.
- Wait for explicit approval before any Git mutation.

## Hard constraints

- Never stash, reset, discard, or overwrite the uncommitted 3D drawer work.
- Never delete existing assets or 3D functionality.
- Do not install dependencies without explicit approval.
- Do not commit, merge, or push without explicit approval.
- Do not invent employment, dates, metrics, testimonials, clients, or expertise.
- Do not migrate to Next.js without written justification and approval.
- Preserve the existing Vercel deployment workflow where practical.
- Do not work on multiple major sections at the same time.

## Workflow

1. Read `SESSION_HANDOFF.md`, `TASKS.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `MOTION_SPEC.md`, and `VISUAL_DIRECTIONS.md` before starting.
2. Pick exactly one task from `TASKS.md`.
3. Implement only that task.
4. Verify it with a build, console check, and rendered screenshots.
5. Update the docs and mark the task.
6. Stop at the phase checkpoint for approval.

## Visual verification

- A successful build is not evidence of visual correctness.
- Use actual browser screenshots whenever possible.
- Check at minimum: 320, 375, 390, 768, 1024, 1440, 1920 px.
- Check overflow, focus states, keyboard navigation, reduced motion, and console errors.
- Never call a design premium without inspecting rendered output.
- If browser or screenshot capability is unavailable, ask the user for screenshots and wait.

## Context hygiene

- Prefer these docs over re-reading the repository.
- Read only files relevant to the current task.
- Record decisions in `DESIGN_SYSTEM.md`; do not rely on chat memory.
- Update `SESSION_HANDOFF.md` at the end of every session.

## Definition of done

- Acceptance criteria in `TASKS.md` met.
- No horizontal overflow at 320 px.
- Keyboard, focus, and reduced-motion paths verified.
- No console errors.
- Screenshots captured or explicitly requested from the user.
- Docs updated.

## Approval checkpoints

Phase 2 (design system), Phase 3 (foundation), Phase 4 (content), Phase 5 (motion), Phase 6 (3D), Phase 7 (QA), Phase 8 (deploy).

Do not proceed past a checkpoint without explicit approval.
