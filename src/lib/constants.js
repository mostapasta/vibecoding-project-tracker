// Shared constants. Use these IDs everywhere — do not invent new ones.

export const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

// PRD §8 — the only valid values for Task.assignee.
export const TEAM = ['Pasta', 'Claude Code', 'Claude'];

export const TYPES = [
  { id: 'feature', label: 'Feature' },
  { id: 'bug', label: 'Bug' },
];

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const newId = () =>
  (crypto.randomUUID ? crypto.randomUUID() : `t-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);

// Card colors — Material 3 tonal palettes, tone 90 (soft, readable with dark text).
export const CARD_COLORS = [
  { id: 'yellow', label: 'Yellow', hex: '#FFE7A1', bg: 'bg-[#FFE7A1]' },
  { id: 'green', label: 'Green', hex: '#CDEED4', bg: 'bg-[#CDEED4]' },
  { id: 'blue', label: 'Blue', hex: '#D6E3FF', bg: 'bg-[#D6E3FF]' },
  { id: 'pink', label: 'Pink', hex: '#FFD9E2', bg: 'bg-[#FFD9E2]' },
  { id: 'purple', label: 'Purple', hex: '#EADDFF', bg: 'bg-[#EADDFF]' },
];

/** A task's card color; older tasks without one get a stable color from their id. */
export function cardColor(task) {
  const found = CARD_COLORS.find((c) => c.id === task.color);
  if (found) return found;
  const hash = [...String(task.id)].reduce((h, ch) => h + ch.charCodeAt(0), 0);
  return CARD_COLORS[hash % CARD_COLORS.length];
}
