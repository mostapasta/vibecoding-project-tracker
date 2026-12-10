# VibeTrail — Pitch (≈ 90 seconds)

**Tagline:** Every task, every prompt, from intent to ship.

---

## 1. Hook (10 s)
"When I vibecode, my work is scattered: tasks in my head, prompts in five chat windows, and next morning I can't remember what I already tried. So I built **VibeTrail**."

## 2. What it is (15 s)
"It's a Kanban tracker made for vibecoding. My AI tools are my teammates: Claude Code and Claude own tasks just like I do."
→ *Point at the board, the "Who's driving" rings and the Overall progress gauge.*

## 3. Live demo (45 s)
1. **Board at a glance:** "Each task has its own color; the black ✦ label is a feature, the red one is a bug. The outline tells me what's urgent: amber is due today, red is overdue, and done fades out."
2. **Hand off:** open the ⇄ on *Nav overlaps the logo* → hand it to **Claude**. "Reassigned, confirmed, and the rings update."
3. **Context + Copy Context:** open *Animated project grid* → show Background / Constraints / Tried so far / Pick up → **Copy Context** → paste into Claude. "One click and the AI has the whole briefing, including what already failed."
4. **Secret sauce: Vibe Focus:** click ◎ on *Animated project grid* → **Start focus**. "The board steps back, there's a timer, and it shows my next step." → **I'm done** → pick 🔧 *Partly*, type one line → **Save to Context**. "Every session is written into the task's context, so my **next prompt starts smarter**."
5. **Ship it:** drag *Responsive type scale* into **Done** → 🎉.
6. **Deliverables:** "And the four final-project links are always pinned on top."

## 4. Close (15 s)
"Most trackers only list your work. **VibeTrail helps you do it**: one focused session at a time, and every session makes the next prompt smarter. Built in one afternoon with Claude Code and Claude as my teammates. Thank you!"

---

### Demo checklist
- [ ] `npm run dev` running, browser zoom 90–100 %, other tabs closed
- [ ] Claude open in a second tab for the paste
- [ ] Fresh board? In DevTools → Application → Local Storage, delete `vibetracker.tasks.v4` and reload
