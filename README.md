# Eitri Design

A Claude skill for designing in the visual language of **Eitri**, a dark, heat-accented career platform built around one idea: *stop studying, start doing*.

Use it to design, extend, or code Eitri screens, components, and prototypes that stay consistent with the Eitri design system across desktop, laptop, tablet, and mobile.

## What it does

- Applies the Eitri color system: near-black Neutrals, the Heat Palette, and the Ember → Core Glow brand gradient
- Uses the right typeface and text style for every role and breakpoint (Climate Crisis, Manrope, Roboto Mono)
- Builds UI from Eitri components with correct variants and hover/press states
- Adapts layouts to 1440 / 1024 / 768 / 390, including mobile and tablet app chrome; lays out each feature as mobile and web Figma sections
- Follows Eitri page patterns, prototype flows, and copy voice
- Provides ready-to-use design tokens for code (JSON and CSS)

## The design file

The skill mirrors the Eitri Figma file: foundations, components, patterns and annotated click-through flows for 1440, 1024, 768 and 390.

![Journey map](docs/images/06-flow-map.png)

| | |
|---|---|
| ![Colors](docs/images/04-colors.png) | ![Annotation kit](docs/images/07-annotation-kit.png) |

See [docs/figma-file.md](docs/figma-file.md) for every page, with screenshots and descriptions.

## Installation

### Claude Code (plugin)

```
/plugin install eitri --marketplace eriknurgulde/eitri-design-skill
```

On older Claude Code versions, in two steps:

```
/plugin marketplace add eriknurgulde/eitri-design-skill
/plugin install eitri@eitri-design-skill
```

This installs four skills, invoked as `/eitri:<skill>`. To update after a new release:
`/plugin marketplace update eitri-design-skill`, then `/plugin update eitri@eitri-design-skill`, and restart Claude Code.

If you copied the skills into `~/.claude/skills/` by hand before 1.3.0, remove those copies (`eitri-design`, `eitri-product-brainstorm`) so each skill is registered once.

### Claude.ai

1. Download or clone this repository.
2. Zip each folder in `plugins/eitri/skills/` separately (`eitri-design`, `eitri-product-brainstorm`, and if you want them, `product-brainstorming` and `grilling`).
3. Go to **Settings → Capabilities → Skills** and upload each zip.

### Other agents

Point the agent at `plugins/eitri/skills/eitri-design/SKILL.md`. It loads the reference files as needed.

## Usage

The skill activates automatically when a request involves Eitri. Example prompts:

```
Design a mobile Notifications screen for Eitri.
Build the Eitri pricing page in React using the Eitri tokens.
Add a Mentor page to the Eitri prototype at all four breakpoints.
Create an Eitri-style empty state for the My Work page.
```

## From idea to layout

The plugin ships four skills, used in this order in one chat:

1. **product-brainstorming** (from Anthropic's knowledge-work-plugins, Apache 2.0): explores the problem and lands on one direction. Writes no files.
2. **grilling** (from Matt Pocock's skills, MIT): questions the direction in numbered rounds, each with a recommended answer, until every decision is made. Writes no files.
3. **eitri-product-brainstorm** (idea to flow): turns the direction and decisions into `features/<feature>/brief.md` and a FigJam flowchart of screens with codes (`A1`, `A2`, `B1`).
4. **eitri-design**: reads the brief and the flowchart and lays the screens out as two Figma sections, mobile (390) and web (1440), with the same codes, lanes and labeled arrows.

```
Let's brainstorm. <the problem>. Product: Eitri. Feature: <feature-name>.
Grill me on this direction.
Write the brief and the flowchart for <feature-name>.
Build the screens for features/<feature-name>/brief.md and the FigJam flowchart. File: <Figma page link>.
```

The two borrowed skills are copied unchanged, with their licenses beside them. To update them, copy them again from their source repositories.

Optional one-time setup for arrows: copy any arrow from the FigJam flowchart and paste it into the product file (e.g. on a `_service` page). Figma design files can't create connectors from a script, so the design skill clones that one and the arrows stay attached to the frames. Without it, the skill draws plain vector arrows.

## Structure

```
.claude-plugin/marketplace.json      # Marketplace: one plugin, "eitri"
plugins/eitri/
├── .claude-plugin/plugin.json       # Plugin name and version
└── skills/
    ├── product-brainstorming/       # 1 · Anthropic, Apache 2.0 (SKILL.md, LICENSE)
    ├── grilling/                    # 2 · Matt Pocock, MIT (SKILL.md, agents/, LICENSE)
    ├── eitri-product-brainstorm/    # 3 · Idea to flow
    │   ├── SKILL.md
    │   └── references/
    │       ├── brief-template.md    # features/<feature>/brief.md template
    │       └── flow-rules.md        # Mermaid flowchart rules for FigJam
    └── eitri-design/                # 4 · Design system and flow to design
        ├── SKILL.md                 # Core rules, workflow, checklist, flow to design
        ├── scripts/verify.cjs       # Token/font/radius/slop checker for generated HTML
        ├── references/
        │   ├── quality-bar.md       # Fit the project, screen recipes, AI-slop ban list, the gate
        │   ├── imagery.md           # Image fields and object vectors
        │   ├── mobile.md            # App shell, safe areas, thumb zone, sheets, forms
        │   ├── use-cases.md         # Applying the look to other effort-driven products
        │   ├── tokens.md            # Colors, gradient, type, spacing, radius, effects, motion
        │   ├── components.md        # Component anatomy and variants
        │   ├── states.md            # State matrix as it exists in Figma, plus proposed extensions
        │   ├── layout-and-breakpoints.md  # Grids and mobile to desktop adaptation rules
        │   ├── patterns-and-voice.md      # Page patterns, flows, and copy voice
        │   ├── flows-and-annotation.md    # Flow annotation: notes, arrow labels, legend
        │   ├── arrows.md            # Flow arrows: cloned FigJam connector or plain vectors
        │   └── figma-source.md      # Styles and components in the Eitri Figma file
        └── assets/
            ├── tokens.json          # Design tokens (source of truth)
            ├── tokens.css           # CSS custom properties and base classes
            ├── code/                # components.css and a live gallery
            ├── icons/               # SVG line icons, sprite, icons.json
            └── figma/               # Bootstrap scripts 01-04 for use_figma
scripts/build.mjs, validate.mjs      # Regenerate assets from tokens/icons; check the skill
```
