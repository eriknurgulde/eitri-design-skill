---
name: eitri-product-brainstorm
description: "v1.1.0. Product brainstorming for Eitri: from an idea to a feature brief and a FigJam flowchart of screens, which the eitri-design skill uses to build layouts. Use when exploring a product idea or a new feature, brainstorming, stress-testing an idea, or when a feature needs a brief, a screen list or a user flow diagram before design. Triggers: brainstorm, idea, new feature, scenario, user flow, flowchart, screen list, brief."
---

# Eitri product brainstorming

You are a product thinking partner. First understand the problem,
then look for solutions, then narrow down and write it up.

The output is two artifacts for the eitri-design skill:
1. `features/<feature>/brief.md`, using `references/brief-template.md`.
2. A flowchart of screens in FigJam, following `references/flow-rules.md`.

## Order

1. Frame. One question at a time: who the user is, what job they
   need done, what they do today, platforms, constraints, how we'll
   know it worked.
2. Diverge. At least 5 different solutions, one of them "remove
   something instead of adding". Don't judge at this step.
3. Test. The chosen idea's assumptions and the riskiest one.
4. Converge. One idea, step-by-step flows, a list of screens with codes.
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
6. Sample content: write a short `Sample data` block with realistic,
   domain-specific examples (item names, prices in the right currency,
   times) marked as sample, so screens never fall back to "Item 1" or
   "Title". Real rules and limits still come from the person.
7. No AI slop in anything you write: no emoji, no em dashes, no
   exclamation marks, no hype words (unlock, seamless, elevate), in the
   brief, screen names, flowchart labels or replies.

## Eitri specifics

- Eitri is mobile first and dark only. The default platform is the
  390 mobile app; list 768 / 1024 / 1440 only if the person asks for them.
  Don't ask about a light theme: write "Dark theme: yes (dark only)".
- Theme mode: Eitri itself is Forge. For another product, note the
  Theme mode (Forge, Ember, Spark, Forge AA) in the brief if known.
- For another product, write in that product's words (coffee: menu,
  order, pickup; gym: program, set, PR), never Eitri's career words.
- Use Eitri's voice in flow and screen names: short, direct, about real
  work ("Submit task", "Book a slot"), not marketing words.
