---
name: eitri-product-brainstorm
description: "v1.3.0. Idea to flow for Eitri: turns a chosen product direction and its decisions into a feature brief and a FigJam flowchart of screens, which the eitri-design skill uses to build the mobile and web layouts. Use after product-brainstorming and grilling, or when a feature needs a brief, scenarios, a screen list or a user flow diagram before design. Triggers: brief, scenario, user flow, flowchart, screen list, idea to flow."
---

# Eitri idea to flow

This is the third of four steps: product-brainstorming (one direction),
grilling (decisions, in numbered rounds), this skill (brief and
flowchart), eitri-design (the layouts). Start from the chosen direction
and the grilling decisions in this chat. If there is no direction yet,
run product-brainstorming first; if the direction was never grilled,
suggest grilling, and go on only if the person says so.

The output is two artifacts for the eitri-design skill:
1. `features/<feature>/brief.md`, using `references/brief-template.md`.
2. A flowchart of screens in FigJam, following `references/flow-rules.md`.

## Order

1. Collect. List the decisions already made (problem, user, direction,
   grilling answers) as one line each. Never re-ask any of them.
2. Fill gaps. For what the brief still needs (platforms, metric,
   constraints), ask one question at a time. Unknown stays an open question.
3. Flows. Lanes in the order the user walks them, numbered steps.
4. Screens. A list of screens with codes, platforms and states.
5. Show the flows and the screen list. Wait for "ok".
6. Write brief.md.
7. Draw the flowchart in FigJam (generate_diagram), put its link in brief.md.
8. Cross-check: every screen in the brief is on the flowchart, every
   node on the flowchart is in the brief, the codes match.

## Hard rules

1. Don't invent facts for the person: numbers, limits, copy.
   No answer means an open question in the brief.
2. Screen code: lane letter + step number (A1, A2, B1).
   One code is one screen, in every file.
3. Empty state, error, loading: separate screens with a code
   if they change the screen.
4. A transition label is the user's action in their words:
   "tapped Pay".
5. Don't build layouts. That's the eitri-design skill's job. But do say
   what each screen is for visually: fill the Hero, Primary action, Key
   content and Visual moment columns of the screens table (recipes in
   eitri-design `references/quality-bar.md`). A screen whose biggest thing
   is a list row is not designed yet.
6. Mobile and web share every code. A screen on one platform only says
   so in the Platforms column (`mobile only`, `web only`).
7. Sample content: write a short `Sample data` block with realistic,
   domain-specific examples (item names, prices in the right currency,
   times) marked as sample, so screens never fall back to "Item 1" or
   "Title". Real rules and limits still come from the person.
8. No AI slop in anything you write: no emoji, no em dashes, no
   exclamation marks, no hype words (unlock, seamless, elevate), in the
   brief, screen names, flowchart labels or replies.

## Eitri specifics

- Eitri is mobile first and dark only. Default platforms: mobile (390)
  and web (1440); add tablet (768) or 1024 only if the person asks.
  Don't ask about a light theme: write "Dark theme: yes (dark only)".
- Theme mode: Eitri itself is Forge. For another product, note the
  Theme mode (Forge, Ember, Spark, Forge AA) in the brief if known.
- For another product, write in that product's words (coffee: menu,
  order, pickup; gym: program, set, PR), never Eitri's career words.
- Use Eitri's voice in flow and screen names: short, direct, about real
  work ("Submit task", "Book a slot"), not marketing words.
