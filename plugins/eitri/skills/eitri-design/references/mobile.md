# Mobile First

The 390 × 844 iPhone app screen is Eitri's primary canvas. Design it first, make it complete, then adapt up. This file is the playbook for the mobile screen itself.

## 1. Device targets

| Width | Device class | What to check |
|---|---|---|
| **390** | iPhone 12–16 (design width) | Primary canvas, 844 tall |
| 320 | iPhone SE 1st gen, small Android | Nothing clips, no horizontal scroll, tabs scroll, 2-up stat tiles still fit (else stack) |
| 360 | Most Android | Same as 390 with 20px sides |
| 375 | iPhone SE 2/3, mini | First-screen CTA still above the fold at 667 tall |
| 430 | Pro Max / Plus | Content may widen; cap text measure at ~390 inside cards |

Design at 390 with auto layout (Fill widths), then spot-check 320 and 430 by resizing the frame. Viewport height for "above the fold" decisions: 844 (and 667 for SE).

## 2. App shell anatomy

```
┌──────────────────────────────┐  Status bar            47  (fixed, Void)
│ ←  Title                  ⋯  │  Top app bar           56  (Default) / 96 (Large title)
├──────────────────────────────┤
│                              │  Content               scrolls; 20px sides;
│   sections, 56–72 apart      │                        bottom padding ≈ 117
│                              │
├──────────────────────────────┤
│ HOME  WORK  GOAL  JOBS  ME   │  App bottom nav        85  (fixed)  ─┐ one or
│ [ Save draft ][ Continue ↗ ] │  Action bar            99  (fixed)  ─┘ the other
│            ────              │  Home indicator        34  (fixed, inside nav/bar padding)
└──────────────────────────────┘
```

| Screen type | Top | Bottom |
|---|---|---|
| Top-level tab (Home, My Work, Explore, Career, Profile) | Top app bar **Large title**, no back | **App bottom nav** with the tab active |
| Pushed detail (project, workout, menu item) | Top app bar **Default** with back + title + more | Bottom nav hidden; **Action bar One** if there is a main action |
| Wizard / onboarding step | Progress header (back + 4px bar + `2/5`) | **Action bar One** (Continue disabled until valid) |
| Form / settings edit | Top app bar Default | **Action bar Two** (Save draft + Save) or none if autosave |
| Checkout / confirm | Top app bar Default | **Action bar One** with the price in the label: `Pay $29 ↗` |
| Modal task (filter, quick add) | Bottom sheet with its own header | Sheet's own buttons |
| Landing / marketing (logged out) | Header: logo only | Logged-out Bottom nav (Portfolio · Workspace · Career · Sign In) |

In Figma: put the status bar, bar/nav and home indicator as the last children of a non-auto-layout 390×844 frame and set `numberOfFixedChildren` so they stay fixed while content scrolls. Content is one vertical auto-layout frame starting below the status bar.

## 3. Thumb zone and hierarchy

- The **bottom third** is the easy zone. The primary action lives there (Action bar or a full-width button at the end of the first screen), never only in the top bar.
- The **top bar** holds navigation (back) and low-frequency actions (more ⋯, share, filter). Max one trailing icon; overflow goes into a sheet.
- The first screen (above 844, below the top bar) must say **what this is, the one thing to do, and the main CTA** without scrolling.
- One primary button per screen. Secondary actions are Outline or text links.

## 4. Navigation patterns

| Pattern | Use | Rules |
|---|---|---|
| App bottom nav | 3–5 top-level destinations | Always icon + label; active = Forge Orange; never hide on scroll in prototypes |
| Filter tabs | Switching views of the same list | Horizontally scrolling row, 44px tall, 2px underline; let the last tab peek to signal scroll |
| Segmented choice | 2–3 mutually exclusive options inline | Use Filter tabs or Option cards; no pill toggles |
| Stack (push) | Drill into an item | Back arrow top-left, title truncates with ellipsis |
| Bottom sheet | Filters, quick actions, confirm, pickers | Full width, Graphite 00, Iron top edge, 50% Void scrim, drag area at top, buttons at bottom above home indicator |
| Dialog (mobile) | Destructive confirm | Use the Dialog **Mobile** variant: it is a bottom sheet, not a centered card |

## 5. Lists, cards and density

- Default list = stacked **List item** components, 8px apart, full width. Highlighted = unread / live / needs action.
- Cards on mobile are full width (350) in a single column; carousels (work cards, recommended) scroll horizontally with the next card peeking 24–40px.
- Two **Stat tiles** side by side (169 each) are the max horizontal density; at 320 stack them.
- Mono meta labels stay one line; truncate the overline before the meta (time) does.

## 6. Forms and keyboard

- Labels above fields, never placeholder-only. Field height 48, input text 16px (prevents iOS zoom).
- One column, one field per row; group with a mono section label.
- Primary submit in the **Action bar**, which sits above the keyboard when it opens; keep the focused field visible above it.
- Show errors inline under the field (Error variant: Hot red border, alert icon, Hot Orange helper) and keep the user's input.
- Use the right keyboard (email, number, phone) and `Stepper` for small numeric values (reps, kg, quantity, guests).

## 7. Feedback states (every screen needs them)

| State | Mobile treatment |
|---|---|
| Loading | Skeleton blocks in Graphite 01 at the size of the real content; never a full-screen spinner for < 1 s |
| Empty | **Empty state** component in the content area with one forward CTA |
| Error (screen) | Empty-state layout with alert icon, `SOMETHING BROKE` title, one sentence, `Try again` |
| Error (action) | **Toast** Error at the top of the content, under the top bar, auto-hide 4 s, plus inline field errors |
| Success | Toast Success, or move forward to the next screen |
| Offline | Info toast that stays until reconnect |

Toasts sit 8px below the top app bar (not over the bottom nav, where the thumb is).

## 8. Gestures and motion

- Tap = primary. Swipe-to-act on list items only when there is also a visible button for the same action.
- Pressed state on everything tappable (200ms). Sheets slide up 300ms ease-out; push navigation slides from the right; tab switches dissolve 300ms.
- Pull to refresh on feeds is fine; show it with a thin brand-gradient line, not a spinner.
- Respect reduced motion: replace slides with dissolves.

## 9. Mobile type ramp in practice

| Role | Style | Notes |
|---|---|---|
| Hero (landing) | `Mobile/Hero` 38/36 | Wraps to 3–4 lines; keep ≤ 4 words per line |
| Display word | `Mobile/Display CC L` 44/52 or `M` 32/36 | One per screen, max |
| Screen title | `Mobile/H2` 24/28 | Large-title bar and section headers |
| Sub-section | `Mobile/H3` 20/24 | |
| Item title | `Mobile/Title` 17/22 | List items, cards, option cards |
| Body | `Mobile/Body` 14/21 | Never smaller |
| Labels / tabs | `Mobile/Label` 14/20 | |
| Meta | `Mobile/Mono` 12/16, caps | Times, counts, indices |
| Nav labels | `Mobile/Caption` 12/16 | Bottom nav only |

With the `Responsive/*` styles, set the frame's Layout mode to **Mobile** and use the same styles at every breakpoint.

## 10. Tablet (768) as "big mobile"

Tablet is still an app: iPad status bar (24), home indicator (20), App bottom nav or Action bar (iPad variant). Use 32px sides, 2-column grids for cards, and cap forms/onboarding at 560–600 centered. Everything else follows the mobile rules above.
