# Page Patterns, Flows and Voice

## Product flows

Each breakpoint is a self-contained prototype flow (never link across breakpoints). Build the **Mobile 390** flow first.

1. **Landing**: cookie consent (first visit) → Home.
2. **Authentication**: Sign In ↔ Sign Up; Sign In → Forgot Password → Email sent → Back to sign in.
3. **Onboarding**: Onboarding 1 (intro) → 2 → 3 → 4 → 5 (questions) → Offer (pricing).
4. **Workspace**: Profile (dashboard) ↔ Project description → Project build; Settings.

## Page patterns

Each pattern below lists its section order. On mobile the order is the same, stacked in one column, with the shell from `mobile.md`.

### Landing (Home)
1. **Hero**: `STOP STUDYING.` (White) / `START [video chip] DOING.` (Hot Orange), Manrope ExtraBold uppercase, centered; skills node-graph band; one-line value prop; primary CTA "Enter the workspace ↗".
2. **Knowing vs doing**: H2 `KNOWING ISN'T THE SAME AS DOING.` + intro; Comparison cards (Theory vs Practice); chart "Skill development × Knowledge development" (active-learning curve in Forge Orange with glow, passive in Ash).
3. **Do it**: `DON'T JUST STUDY THE WORK.` + Climate Crisis `DO IT.`; 4 process steps on one continuous heat-gradient path (Start with a real brief → Work through the process → Get your work reviewed → Build evidence of your skills).
4. **Your career**: Climate Crisis `YOUR CAREER` + `STARTS WITH THE WORK.`; 4 Role cards (Software Engineering, Data & Analytics, AI & Machine Learning, Product & Design).

### Authentication
Heat-glow background (blurred ember images/circles), site-tree sidebar on desktop/laptop, glass form panel. Typing-animation title ("YOUR WORKSPACE AWAITS_", "BACK TO THE BENCH_"). Fields, Remember me + Forgot password?, primary "Enter your workspace ↗", "or" divider, Continue with Google / Apple, account switch link.

### Onboarding
Progress header; Climate Crisis question (`WHERE ARE YOU STARTING FROM?`); one-line helper; 5 Option cards; Continue (disabled until a choice). Intro step: `LET'S GET YOU TO WORK.`, node graph, three benefit points with orange icons, "Set up my workspace ↗".

### Offer (pricing)
`YOUR NEXT STEP IS` + Climate Crisis `REAL WORK.` (Forge Orange); subline; Starter / Pro (featured) / Pro+ plan cards.

### Workspace (mobile: Profile is the Home tab; Project description and build are pushed screens with an Action bar)
- **Profile**: `WELCOME, JORDAN`; avatar + name + role + location + PRO+ badge; three big stats (`08 Tasks completed`); My work carousel; My skills grid; Activity feed + latest mentor feedback; Recommended carousel.
- **Project description**: breadcrumb (mono), project title (uppercase), subtitle, topic tags, stats; numbered sections with mono indices (`01 / CONTEXT · THE BRIEF`, `02 / GOALS · OBJECTIVES`, `03 / OUTPUT · DELIVERABLES`, `04 / PLAN · TASKS`); details panel with "Start building ↗".
- **Project build**: task progress bar; current task (status label, checklist, resources), mentor note (Ember panel), upload deliverable (dropzone, notes, Submit task / Save draft); task stepper.
- **Settings**: Account, Plan, Notifications (toggles), Privacy, Danger zone (Log out / Delete account).

### Generic app patterns (any product, mobile first)

| Pattern | Mobile structure (top → bottom) |
|---|---|
| **Notifications / activity feed** | Large-title bar (`NOTIFICATIONS`, Mark all read as trailing action) → Filter tabs with counts → groups (`TODAY · 3`, `THIS WEEK`, `EARLIER` mono labels) of List items (Highlighted = unread) → Empty state when filtered list is empty → bottom nav (Profile active) |
| **Dashboard / today** | Section header (mono date index, imperative H2, one-line lead) → 2-up Stat tiles → Heat scale for today's target → the one primary action → feed of List items |
| **List → detail** | List: Large-title bar + Filter tabs + Cards or List items. Detail: Default bar (back) → media → mono overline + title + tags → Stat tiles / details rows → long content → Action bar with the main action |
| **Search** | Top bar with a full-width search field (Text field, search icon) → recent searches (List items, no icon box) → results grouped by type with mono labels → Empty state "NO MATCHES" with a clear-filters link |
| **Booking / checkout** | Default bar → Option cards (time slot / plan) → Steppers (quantity, guests) → details rows (price breakdown on Iron dividers) → Action bar One: `Pay $29 ↗` → Toast Success + confirmation screen with Climate Crisis `BOOKED.` |
| **Settings** | Large-title bar → mono group labels → rows (label + Toggle / value + chevron-right) on Iron dividers → danger zone (Outline + destructive confirm Dialog) |
| **Onboarding wizard** | Progress header → Climate Crisis question → helper line → Option cards → Action bar One (Continue, disabled until valid) |
| **Empty / first run** | Section header → Empty state with one CTA; never a blank list |

## Recurring visual devices

- **Mono section index**: `01 / CONTEXT` in Forge Orange above an uppercase title.
- **Middle-dot lists**: `CODE · DEBUG · SHIP`, `LEVEL 3 · ADVANCED`, `Est. 3 h · Due Oct 8`.
- **Typing cursor**: titles ending in `_` that type themselves in.
- **Heat path**: gradient lines that "heat up" as the user progresses; a glow, if any, sits on the line itself, never behind a header.
- **Image chip**: a small dotted/pixel video image inline between headline words.
- **Skills node graph**: constellation of skills around "Eitri", heat-colored hubs.

## Voice and copy

The voice carries the emotions of the style (see SKILL.md › Style identity): **determination, momentum, focus, credibility, respect.** It is a coach or a senior engineer: demanding, honest, on your side.

- **Direct, practical, imperative.** "Stop studying. Start doing." "Don't just study the work. Do it."
- **About real work, not lessons**: briefs, deliverables, mentors, reviews, portfolios, stakeholders.
- **Short.** Headlines ≤ 6 words; body ≤ 2 sentences; buttons 1–3 words + ↗ for forward moves.
- **Honest and encouraging**, never hype: "No need to know everything already." "You can pause anytime. Progress is saved automatically."
- **Uppercase** for headings and labels; sentence case for body, buttons, and field labels.
- Examples: "Enter the workspace", "Set up my workspace", "Start building", "Explore projects", "Submit task", "Choose Pro".
- **Emotion through verbs, not adjectives.** "Ship it." "Log set." "Fire it up." Not "Amazing progress!!!". No exclamation marks, no emoji in UI.
- **Name the real thing.** Briefs, sets, deliverables, orders, incidents, never "items" or "content".
- **Errors are calm and fixable.** "Upload failed. Try again." "Enter a valid email." Never blame the user.
- **Empty states point forward.** "Nothing here yet. Start a project and your feedback shows up here."
- **Domain voice swaps** (see `use-cases.md`): gym "Leg day. Do it." · BBQ "Smoked since 6 a.m." · dev tools "Deploy shipped. 0 errors." Same rhythm: short, imperative, concrete.

## Danger zone (proposed, derived from tokens, not in Figma)
Block on `#181818` with a 1px `#a51d0b` (Forge Red) border, square corners. Title in mono caps `#d63212`. Log out = secondary button (Graphite border). Delete account = filled `#d63212` button with `#f5f5f2` text, confirms through the Action sheet. Desktop/laptop: buttons side by side; mobile: stacked, 44px tall.
