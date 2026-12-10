# Vibecoding Project Tracker — Design

**Status:** Completed by Pasta (mostapasta) for the hackathon.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Twenty minutes of design decisions here will be visible on every screen for as long as you use this tracker.

**Who owns this.** You. Fill it in right after (or alongside) the PRD review in M2. Before you start M4 (`data-model`), this file should be filled in and the colors should already be in `tailwind.config.js`.

---

## 1. Mood / vibe

One sentence that captures the feeling the tracker should leave you with.

Warm, friendly and calm: a cream desk with bold pastel blocks, big confident type and one black accent, like a well-organised studio planner.

Two or three references that capture the vibe (links to dribbble shots, screenshots of apps you admire, Pinterest boards — anything visual):

- Pastel team-planner dashboards on Dribbble: cream canvas, light blue / pink / butter / lilac blocks, rounded 28–32 px corners
- Segmented progress gauges and ring charts for at-a-glance progress
- Linear (linear.app): restraint, crisp type, colour only as signal

Anti-references — what we are explicitly **not** trying to look like:

- Default Tailwind-blue admin dashboards, loud neon gradients, heavy drop shadows, cluttered cards.

## 2. Color palette

These are the colors the build milestones will reference. Once chosen, paste the hex values into `tailwind.config.js` so you and your AI teammates can use Tailwind utility classes (e.g. `bg-brand-primary`, `border-due-warning`).

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#1C1B17 (ink black)` | Header, "+" button, focus rings |
| `brand-accent` | `#2F5EB8 (deep blue)` | Highlights, hover states, links |
| `surface-page` | `#F5EFE1 (warm cream)` | Page background |
| `surface-card` | `#FFFDF8` | Card background |
| `text-primary` | `#1C1B17` | Body text |
| `text-muted` | `#6F6A5C` | Captions, dates, counts |

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#1C1B17 label + ✦ icon` | Cards tagged `feature` (accent stripe + icon) |
| `type-bug` | `#BA1A1A label + bug icon (Material 3 error 40)` | Cards tagged `bug` (accent stripe + icon) |

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#4F8A3C` | More than 2 days out |
| `due-warning` | `#F59E0B` | Less than 24 hours |
| `due-overdue` | `#E0433A` | Past due |
| `due-neutral` | `#A8A291 (card greys out)` | Done (overrides date) |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | Plus Jakarta Sans | Modern, friendly geometric sans that looks premium on glass surfaces. |
| Body | Inter | Highly legible at 12–14 px, which is where most card text lives. |
| Monospace (tags, badges, code) | JetBrains Mono | Clear for prompts and context blocks; signals "this is for the AI". |

Suggested sizes (override only if the design demands it):

- Page title: 24 px / semibold
- Section header: 16 px / semibold uppercase
- Card title: 14 px / medium
- Body: 14 px / regular
- Caption: 12 px / regular muted

## 4. Component principles

One short sentence per element. These set the tone for the build phase. The modal and the anchor board should both feel like they came from this doc, whichever AI teammate generated them.

- **Cards:** Solid pastel blocks in 5 Material 3 tone-90 colors the user picks (yellow #FFE7A1, green #CDEED4, blue #D6E3FF, pink #FFD9E2, purple #EADDFF); feature vs. bug shown by the label (black ✦ vs. red bug), rounded-[28px], dark ink text for contrast, type pill top-left, owner avatars bottom-left; lift with a soft shadow on hover.
- **Buttons:** Primary is a solid black pill with a white circular icon; secondary is a sand pill; small actions are white/60 round buttons.
- **Modal:** Centered, max-w-4xl, rounded-[32px] cream-white panel over a warm 40% backdrop; fields left, Context right.
- **Empty states:** Dashed border, muted text, always encouraging, never sad.
- **Drag affordance (if used):** Status dropdown first; if drag is added as secret sauce, the card lifts with a shadow and the target column gets a brand-accent outline.

## 5. Voice / microcopy

Three lines of microcopy that capture the tone of the product. Keep it short — these are the words a stressed user reads at 11pm.

| Where | Text |
|---|---|
| "+" button label | + New task |
| Empty column placeholder | Nothing here yet. Your next idea goes here. |
| Toast after "Copy as Prompt Context" | Context copied. Paste it into your AI and keep vibing. |
| Confirm-delete message | Delete this task? This can't be undone. |
| Handoff toast (M7 `task-owner`) | Handed off to {name}. They've got it. |

## 6. Logo / wordmark

The tracker probably doesn't need a logo, but it does need a name and a wordmark style.

- **Product name:** VibeTrail
- **Wordmark style:** "VibeTrail" in a small black pill above a large greeting ("Good afternoon, Pasta 👋").

## 7. Out of scope (this hackathon)

To keep design tight, the following are explicitly not part of `design-done`:

- A dark mode toggle. Pick one mode and ship it.
- Multiple themes. One brand, applied consistently.
- Animations beyond a 200 ms fade on toast notifications.
- A custom icon set. Use [Lucide icons](https://lucide.dev) via Tailwind classes if you need any.

---

*DESIGN.md version: hackathon-starter v1*
