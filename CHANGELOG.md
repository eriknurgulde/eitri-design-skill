# Changelog

## 1.2.0 · 2026-12-10

- New `references/quality-bar.md`: fit the target project first (read its Figma libraries or codebase, reuse its components, a 5-line fit note, real domain content), per-screen recipes (hero, primary action, key content, visual moment), an AI-slop ban list (emoji, pictograph checkmarks, em dashes, exclamation marks, hype words, placeholder copy, template layouts, default layer names), and a gate: Figma scan snippet plus a 7-line screenshot rubric.
- `scripts/verify.cjs`: new `SLOP` check on visible text and alt/aria/placeholder/title attributes.
- `SKILL.md`: merged the mobile-first rewrite (style identity, use cases, bootstrap scripts, icons, CSS components) with the 1.1.x flow rules; workflow now starts with "Fit the project" and gates screens before annotation.
- Added `references/mobile.md`, `references/use-cases.md`, `assets/figma/01-04`, `assets/icons/`, `assets/code/`, root `scripts/build.mjs` and `scripts/validate.mjs`.
- Motion tokens follow the Figma audit: hover 150ms, cards 200ms, press 100ms; primary pressed is Forge Red.
- `eitri-product-brainstorm` 1.1.0: screens table gains Hero / Primary action / Key content / Visual moment, a Sample data block, domain vocabulary, and a no-slop rule.
- Removed emoji and em dashes from skill examples.

## 1.1.1 — 2026-12-10

- Layout rules tightened after an end-to-end test (coffee pre-order, 390): frame outline on Void, lane placement after branch rows, diamond outcomes in arrow labels, local fallback components, arrow routing through column gaps, a geometric pre-handoff check.
- `arrows.md`: plain-vector recipe.

## 1.1.0 — 2026-12-10

- Added the `eitri-product-brainstorm` skill: idea → feature brief (`features/<feature>/brief.md`) → FigJam flowchart of screens with codes.
- `eitri-design`: new "Laying out a feature: brief, flowchart, section" section on top of `flows-and-annotation.md`, and `references/arrows.md` (clone a connector pasted from FigJam, or draw plain vectors).
- `eitri-design` description: version prefix and flow-section trigger.

## 1.0.0

- Eitri design skill.
