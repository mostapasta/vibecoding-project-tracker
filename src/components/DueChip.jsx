import { DUE_STYLE, dueInfo, prettyDate } from '../lib/due.js';

export default function DueChip({ task, now }) {
  const info = dueInfo(task, now);
  if (!info) return null;
  const s = DUE_STYLE[info.state];
  return (
    <span title={`Due ${prettyDate(task.dueDate)}`} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-surface-sand/70 px-2.5 py-1 text-xs font-semibold ${s.chip}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {info.label}
      <span className="font-mono text-[11px] font-normal opacity-70">· {prettyDate(task.dueDate)}</span>
    </span>
  );
}
