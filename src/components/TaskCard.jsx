import { GLASS } from '../lib/ui.js';
import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';

export default function TaskCard({ task, onOpen }) {
  const open = () => onOpen(task);
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      aria-label={`Open task: ${task.title}`}
      className={`${GLASS} group relative cursor-pointer overflow-hidden p-4 pl-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary`}
    >
      <span aria-hidden className={`absolute inset-y-3 left-0 w-1 rounded-r-full ${type.bar}`} />
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug text-ink-primary">{task.title}</h3>
        <TypeBadge type={task.type} iconOnly />
      </div>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">{task.description}</p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
        <span className="font-medium text-ink-primary">{task.assignee}</span>
        {task.dueDate && <span className="font-mono">{task.dueDate}</span>}
      </div>
    </article>
  );
}
