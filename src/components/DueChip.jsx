import { DUE_STYLE, dueInfo, prettyDate } from '../lib/due.js';
import { CalendarIcon } from './Icons.jsx';

export default function DueChip({ task, now }) {
  const info = dueInfo(task, now);
  if (!info) return null;
  const s = DUE_STYLE[info.state];
  return (
    <span
      title={`Due ${prettyDate(task.dueDate)}`}
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${s.chip}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {info.label}
      <span className="flex items-center gap-1 font-mono font-normal opacity-70">
        <CalendarIcon size={11} />
        {prettyDate(task.dueDate)}
      </span>
    </span>
  );
}
