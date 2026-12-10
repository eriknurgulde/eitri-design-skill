# Eitri Design

A Claude skill for designing in the visual language of **Eitri**, a dark, heat-accented career platform built around one idea: *stop studying, start doing*.

Use it to design, extend, or code Eitri screens, components, and prototypes that stay consistent with the Eitri design system across desktop, laptop, tablet, and mobile.

## What it does

- Applies the Eitri color system: near-black Neutrals, the Heat Palette, and the Ember → Core Glow brand gradient
- Uses the right typeface and text style for every role and breakpoint (Climate Crisis, Manrope, Roboto Mono)
- Builds UI from Eitri components with correct variants and hover/press states
- Adapts layouts to 1440 / 1024 / 768 / 390, including mobile and tablet app chrome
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

### Claude Code

```bash
git clone https://github.com/eriknurgulde/eitri-design-skill.git
cp -r eitri-design-skill/eitri-design ~/.claude/skills/
cp -r eitri-design-skill/eitri-product-brainstorm ~/.claude/skills/
```

To use it in a single project, copy the folder into `<project>/.claude/skills/` instead.

### Claude.ai

1. Download or clone this repository.
2. Zip the `eitri-design` folder, and separately the `eitri-product-brainstorm` folder.
3. Go to **Settings → Capabilities → Skills** and upload each zip.

### Other agents

Point the agent at `eitri-design/SKILL.md`. It loads the reference files as needed.

## Usage

The skill activates automatically when a request involves Eitri. Example prompts:

```
Design a mobile Notifications screen for Eitri.
Build the Eitri pricing page in React using the Eitri tokens.
Add a Mentor page to the Eitri prototype at all four breakpoints.
Create an Eitri-style empty state for the My Work page.
```

## From idea to layout

The repo ships two skills that work as a pair:

- **eitri-product-brainstorm** thinks about the product and doesn't draw screens. It asks one question at a time, then writes `features/<feature>/brief.md` and a FigJam flowchart of screens with codes (`A1`, `A2`, `B1`).
- **eitri-design** draws screens and doesn't invent the product. It reads the brief and the flowchart and lays the screens out as one Figma section: lanes top to bottom, screens left to right, labeled arrows between them.

```
Let's brainstorm. <the problem>. Product: Eitri, mobile app. Feature: <feature-name>.
Build the screens for features/<feature-name>/brief.md and the FigJam flowchart. File: <Figma page link>.
```

Optional one-time setup for arrows: copy any arrow from the FigJam flowchart and paste it into the product file (e.g. on a `_service` page). Figma design files can't create connectors from a script, so the design skill clones that one and the arrows stay attached to the frames. Without it, the skill draws plain vector arrows.

## Structure

```
eitri-design/
├── SKILL.md                         # Core rules, workflow, and checklist
├── scripts/verify.cjs               # Token/font/radius checker for generated HTML
├── references/
│   ├── quality-bar.md               # Fit the project, screen recipes, AI-slop ban list, the gate
│   ├── mobile.md                    # App shell, safe areas, thumb zone, sheets, forms
│   ├── use-cases.md                 # Applying the look to other effort-driven products
│   ├── tokens.md                    # Colors, gradient, type, spacing, radius, effects, motion
│   ├── components.md                # Component anatomy and variants
│   ├── states.md                    # State matrix as it exists in Figma, plus proposed extensions
│   ├── layout-and-breakpoints.md    # Grids and desktop → mobile adaptation rules
│   ├── patterns-and-voice.md        # Page patterns, flows, and copy voice
│   ├── flows-and-annotation.md      # Flow annotation: notes, arrow labels, instance-reactions rule
│   ├── arrows.md                    # Drawing flow arrows: cloned FigJam connector or plain vectors
│   └── figma-source.md              # Styles and components in the Eitri Figma file
└── assets/
    ├── tokens.json                  # Design tokens (source of truth)
    ├── tokens.css                   # CSS custom properties and base classes
    ├── code/                        # components.css and a live gallery
    ├── icons/                       # SVG line icons, sprite, icons.json
    └── figma/                       # Bootstrap scripts 01-04 for use_figma

eitri-product-brainstorm/
├── SKILL.md                         # Idea → brief → FigJam flowchart
└── references/
    ├── brief-template.md            # features/<feature>/brief.md template
    └── flow-rules.md                # Mermaid flowchart rules for FigJam
```
