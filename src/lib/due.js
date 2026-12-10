// M8 due-tint: derive a due state from the existing dueDate. No new field.
const HOUR = 36e5;
const DAY = 24 * HOUR;

/** Due dates are calendar days, so a task is due at the END of that day (local time). */
const deadlineOf = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
};

/**
 * @returns {{ state: 'safe'|'warning'|'overdue'|'neutral', label: string } | null}
 *  safe     – more than 24 h left (calm)
 *  warning  – less than 24 h left
 *  overdue  – past due (alarm)
 *  neutral  – task is Done, always, even if it was overdue
 */
export function dueInfo(task, now = Date.now()) {
  if (!task.dueDate) return null;
  if (task.status === 'done') return { state: 'neutral', label: 'Done' };

  const left = deadlineOf(task.dueDate) - now;
  if (left < 0) {
    const days = Math.ceil(-left / DAY);
    return { state: 'overdue', label: `Overdue by ${days} day${days > 1 ? 's' : ''}` };
  }
  if (left < DAY) {
    const hours = Math.max(1, Math.floor(left / HOUR));
    return { state: 'warning', label: `Due in ${hours} h` };
  }
  const days = Math.floor(left / DAY);
  return { state: 'safe', label: days === 1 ? 'Due tomorrow' : `Due in ${days} days` };
}

// Tailwind classes per state (DESIGN.md §2 due-* tokens).
export const DUE_STYLE = {
  safe: { chip: 'bg-due-safe/10 text-due-safe ring-due-safe/25', dot: 'bg-due-safe', card: '' },
  warning: {
    chip: 'bg-due-warning/15 text-amber-700 ring-due-warning/40',
    dot: 'bg-due-warning animate-pulse',
    card: 'bg-amber-50/80 ring-1 ring-due-warning/40',
  },
  overdue: {
    chip: 'bg-due-overdue/10 text-due-overdue ring-due-overdue/30',
    dot: 'bg-due-overdue',
    card: 'bg-red-50/80 ring-1 ring-due-overdue/40',
  },
  neutral: { chip: 'bg-due-neutral/15 text-slate-500 ring-due-neutral/30', dot: 'bg-due-neutral', card: 'opacity-75 saturate-50' },
};

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
export const prettyDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return fmt.format(new Date(y, m - 1, d));
};
