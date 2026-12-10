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
