# Use Cases: Where the Eitri Language Fits

Eitri was built for a "stop studying, start doing" career platform, but the language underneath it is broader: **a dark workshop at night, heat that rises with effort, square industrial geometry, spec-sheet mono labels, and direct imperative copy.** It works anywhere the product is about *effort, progress, craft, or heat*. This file says where it fits, where it doesn't, and how to adapt it without breaking it.

## 1. The fit test

Use the Eitri language when at least three of these are true:

| Signal | Why it matters |
|---|---|
| The user **does** something hard and measurable (lifts, ships, cooks, races, fixes) | The heat scale and progress glow encode effort |
| Progress or intensity is a core idea (levels, streaks, zones, severity, spice) | The 5-step heat scale is an ordered meter, not decoration |
| The tone can be direct and a little tough | Imperative uppercase headlines, no softness |
| Dark UI is natural (night use, focus, screens in a gym, kitchen, garage, stage) | Void background is non-negotiable |
| There is a "spec sheet" layer of data (sets × reps, temps, SKUs, timestamps) | Roboto Mono labels carry that data |

If fewer than three are true, the language will feel forced (see **Poor fits** below).

## 2. Domain map

Each row says which Theme mode to start from, how Eitri's vocabulary maps, and which existing components carry the domain.

| Domain | Theme mode | Vocabulary mapping | Key components |
|---|---|---|---|
| **Strength gym / training app** | Ember | Brief → program · Task → session · Mentor → coach · Review → form check · Portfolio → PR history · Level → RPE/zone | Stat tile (PRs, streak), Heat scale (RPE / effort zone), Stepper (kg, reps), List item (sets, coach notes), Card (programs), Plan card (memberships), Process step (program phases) |
| **Boxing / MMA / martial arts club** | Ember | Project → fight camp · Task → round · Review → sparring notes · Plan → membership | Section header, Card (classes), List item (schedule), Heat scale (intensity), Dialog (booking) |
| **Running / cycling / endurance** | Forge | Task → workout · Level → heart-rate zone · Portfolio → race log | Heat scale (HR zones 1–5), Stat tile (pace, distance), Progress bar with brand gradient (weekly load) |
| **Bootcamps, trade schools, apprenticeships** | Forge | Same as Eitri | Everything as-is; this is home turf |
| **Hackathons, game jams, build challenges** | Forge or Spark | Brief → challenge · Submit → ship · Review → judging | Card (challenges), Stat tile (teams, hours left), List item (feed), Badge (LIVE, NEW) |
| **Maker spaces, woodworking, blacksmithing, ceramics studios** | Forge | Project → build · Resource → tool · Mentor → instructor · Plan → studio pass | Card (classes, tool booking), Option card (skill level), Stepper (hours), Tag (materials) |
| **Garages, auto service, motorsport, racing sim** | Ember | Task → job card · Review → inspection · Level → wear / severity | List item (job queue), Heat scale (severity), Stat tile (lap time), Toast (job done) |
| **Fire-driven food: BBQ, smokehouse, grill, hot sauce, pizza ovens** | Spark | Plan → menu · Level → spice level · Task → order | Card (menu items), Heat scale (spice 1–5), Stepper (quantity), Tag (allergens), Plan card (catering packs) |
| **Coffee roasters** | Spark | Level → roast level · Project → origin · Plan → subscription | Heat scale (roast light → dark, reversed only if labeled), Card (beans), Plan card (subscriptions) |
| **Night events: techno, industrial, festivals, ticketing** | Spark | Plan → ticket tier · Task → set time · Portfolio → lineup | Climate Crisis display words, Card (acts), Plan card (tiers), Badge (SOLD OUT), Dialog (checkout confirm) |
| **Developer tools, CLIs, infra / on-call dashboards** | Forge (Ember for incidents) | Task → job / deploy · Review → PR review · Level → severity | List item (incidents, deploys), Heat scale (severity), Stat tile (uptime), Toast (deploy state), mono everywhere |
| **Energy, solar, thermal monitoring, climate data stories** | Forge | Level → temperature band | Heat scale, Stat tile, the continuous brand gradient as a temperature legend |
| **Habit, focus and streak trackers** | Forge or Forge AA | Task → habit · Level → streak heat | Stat tile (streak), Heat scale (week heat), Toggle, List item |
| **Esports teams, gaming tournaments** | Ember or Spark | Project → tournament · Portfolio → match history | Stat tile (K/D, rank), Card (teams), List item (match feed) |

## 3. Poor fits (say so, then suggest a different system)

| Domain | Why it fails |
|---|---|
| Healthcare, therapy, meditation, wellness spas | Heat reads as alarm and urgency; the tone is too hard |
| Products for young children | Dark, uppercase and tough copy are wrong for the audience |
| Banking and finance dashboards needing red/green gains and losses | The heat-only rule cannot express up/down without color confusion |
| Government and public forms with strict light-mode or WCAG AAA rules | Dark-only system (Forge AA mode reaches AA, not AAA) |
| Luxury fashion, weddings, beauty | Square industrial geometry and mono specs fight the softness these need |
| Long-form reading (news, docs, books) | Dark heat UI tires the eye over long text; use it for the shell only |

If the user insists on one of these, use the system for marketing moments only (a campaign page, an event, a launch) and keep the core product in a calmer system.

## 4. How to adapt Eitri to a new domain (5 steps)

1. **Pick the Theme mode.** Forge (default, focused), Ember (deeper, intense: fitness, combat, fire, on-call), Spark (brighter, warm, social: food, events), Forge AA (strict accessibility). Set it on the page frame (Figma: `Theme` collection mode; code: `data-theme`).
2. **Map the vocabulary.** Write a one-line mapping like the table above (brief → program, mentor → coach). Keep Eitri's structure; change the words.
3. **Map the heat scale.** Decide what "hotter" means in this domain (effort, spice, severity, roast, temperature) and always label it in mono (`LEVEL 4 · VERY HARD`, `SPICE 3 / 5`).
4. **Swap the brand surface, keep the invariants.**
   - Swap: product name and wordmark (a Climate Crisis word mark is acceptable for non-Eitri brands), display words (`LIFT.`, `SERVE IT.`, `SHIP IT.`), imagery, icon choices from the set, bottom-nav tabs.
   - Never swap: Void background, heat-only accents, square corners, the three typefaces and their jobs, continuous gradient, 44px targets, states on every interactive.
5. **Rewrite copy in the voice.** Imperative, short, about the real activity. "Log set." not "Click here to record your set." "Your brisket is resting." not "Order status updated."

## 5. Worked examples

### Gym: "Today" screen (mobile, Ember)
- Section header: `TUE · WEEK 3 OF 8` / `LEG DAY. DO IT.` / one-line session summary.
- Two Stat tiles: `12 · DAY STREAK · +1 TODAY`, `140 · DEADLIFT PR · KG`.
- Heat scale level 4: `TARGET EFFORT · RPE 8 · VERY HARD`.
- Set logger row: mono label + Stepper (kg) + full-width Primary `Log set` (with the `check` icon).
- Feed of List items: coach form check (Highlighted), new PR (Default).
- App bottom nav: Home · Programs · **Train** · PRs · Profile.
(This exact screen is the reference test for the bootstrap; see `figma-source.md`.)

### BBQ restaurant: menu (mobile, Spark)
- Display word in Climate Crisis: `SMOKED.` Lead: "Low and slow since 6 a.m."
- Filter tabs: Meats · Sides · Sauces · Drinks.
- Cards per dish: Media on, mono overline `BRISKET · 14 H SMOKE`, title, one line, Heat scale for spice, Stepper + Primary `Add`.
- Toast on add: `SUCCESS · Added 2 × Brisket.`

### On-call dashboard (desktop, Forge → Ember during incidents)
- Stat tiles: uptime, open incidents, p95 latency.
- List items for incidents with Heat scale severity and `ACK` action; Highlighted = unacknowledged.
- Switch the frame to Ember while an incident is open, so the whole shell runs hotter.

## 6. Output formats beyond product UI

| Format | Size | Notes |
|---|---|---|
| Social post | 1080×1080, 1080×1350 | Void background, one Climate Crisis word, mono caption, one heat glow max |
| Story / reel cover | 1080×1920 | Keep text in the middle 1080×1420 safe area |
| Open Graph image | 1200×630 | Wordmark + one headline + mono URL |
| Email | 600px wide | Table layout, Graphite 00 cards on Void, bulletproof square Forge Orange button, web-safe fallback font for Climate Crisis (render display words as images) |
| Slide deck | 1920×1080 | Section header pattern per slide; one idea per slide; Stat tiles for numbers |
| Certificate / badge | A4 landscape, 512×512 | The continuous brand gradient as a single line; Climate Crisis name; mono ID and date |
| Printed signage (gym, kitchen, venue) | any | Increase contrast: avoid Steel and Ash for any text that must be read at distance |
