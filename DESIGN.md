# Vibecoding Project Tracker — Design

**Status:** Completed by Pasta (mostapasta) for the hackathon.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Twenty minutes of design decisions here will be visible on every screen for as long as you use this tracker.

**Who owns this.** You. Fill it in right after (or alongside) the PRD review in M2. Before you start M4 (`data-model`), this file should be filled in and the colors should already be in `tailwind.config.js`.

---

## 1. Mood / vibe

One sentence that captures the feeling the tracker should leave you with.

Minimal, modern and airy: frosted-glass cards floating over a soft, blurred pastel gradient, with color used only when it means something.

Two or three references that capture the vibe (links to dribbble shots, screenshots of apps you admire, Pinterest boards — anything visual):

- Apple visionOS / macOS Sonoma: frosted glass panels with backdrop blur over soft color
- Linear (linear.app): restraint, crisp type, colour only as signal
- Raycast: modern glass UI, clean spacing, one strong accent

Anti-references — what we are explicitly **not** trying to look like:

- Default Tailwind-blue admin dashboards, loud neon gradients, heavy drop shadows, cluttered cards.

## 2. Color palette

These are the colors the build milestones will reference. Once chosen, paste the hex values into `tailwind.config.js` so you and your AI teammates can use Tailwind utility classes (e.g. `bg-brand-primary`, `border-due-warning`).

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#6366F1` | Header, "+" button, focus rings |
| `brand-accent` | `#A855F7` | Highlights, hover states, links |
| `surface-page` | `#EEF2FF → #FAE8FF → #E0F2FE (gradient)` | Page background |
| `surface-card` | `#FFFFFF at 70% + backdrop-blur` | Card background |
| `text-primary` | `#0F172A` | Body text |
| `text-muted` | `#64748B` | Captions, dates, counts |

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#10B981` | Cards tagged `feature` (accent stripe + icon) |
| `type-bug` | `#F43F5E` | Cards tagged `bug` (accent stripe + icon) |

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#22C55E` | More than 2 days out |
| `due-warning` | `#F59E0B` | Less than 24 hours |
| `due-overdue` | `#EF4444` | Past due |
| `due-neutral` | `#94A3B8` | Done (overrides date) |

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

- **Cards:** Frosted glass (white/70, backdrop-blur-md), 1px white/60 border, rounded-2xl, a small type-colour pill; lift slightly with a soft shadow on hover.
- **Buttons:** Primary is a subtle brand-primary → brand-accent gradient with white text, rounded-full and generous padding; secondary is a glass ghost button.
- **Modal:** Centered, max-w-lg, rounded-3xl frosted glass (white/80, backdrop-blur-xl) over a slate-900/30 blurred backdrop; fields stacked with clear labels.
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
- **Wordmark style:** "VibeTrail" in Plus Jakarta Sans bold with a brand-primary → brand-accent gradient text fill. No icon.

## 7. Out of scope (this hackathon)

To keep design tight, the following are explicitly not part of `design-done`:

- A dark mode toggle. Pick one mode and ship it.
- Multiple themes. One brand, applied consistently.
- Animations beyond a 200 ms fade on toast notifications.
- A custom icon set. Use [Lucide icons](https://lucide.dev) via Tailwind classes if you need any.

---

*DESIGN.md version: hackathon-starter v1*
