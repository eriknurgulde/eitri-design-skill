# Changelog

## 1.3.0 · 2026-12-19

- Packaged as a Claude Code plugin: `.claude-plugin/marketplace.json` at the root, plugin `eitri` in `plugins/eitri/` (version in `plugin.json`), skills in `plugins/eitri/skills/`. Install with `/plugin install eitri --marketplace eriknurgulde/eitri-design-skill`; updates come with each version bump.
- Added two ready-made skills, copied unchanged with their licenses: `product-brainstorming` (anthropics/knowledge-work-plugins, Apache 2.0) and `grilling` (mattpocock/skills, MIT).
- `eitri-product-brainstorm` is now the idea-to-flow step: it starts from the chosen direction and the grilling decisions, asks only for what is missing, and never re-asks a decision.
- Brief template: new Decisions section and a Platforms column in the screens table (`mobile, web` by default, or `mobile only` / `web only`).
- `eitri-design` flow to design: one section per platform in the brief, by default mobile (390) and web (1440) with the same codes, lanes and arrows; the pre-handoff check covers both. The description names "flow to design".
- State screens (loading, error, empty) have a fixed place in flow sections: the row below their screen, with a STATE tag and a Note.
- No glow behind headers: removed "one heat glow behind the word" from the success recipe and the visual-moment list; glows behind a header, hero or display word are on the slop list. Heat glow stays only on progress lines and the Eitri sign-in backdrop.
- Flow sections include a wired prototype: forward CTAs, back arrows, sidebar items, flow starting points, scrolling mobile screens; the pre-handoff check clicks through each flow.
- `arrows.md`: main-path arrows are FigJam connector clones; a branch and return between the same two screens stay plain vectors in separate lanes.
- `scripts/build.mjs` and `scripts/validate.mjs` follow the new paths.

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
