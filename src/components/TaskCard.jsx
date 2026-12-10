import { GLASS } from '../lib/ui.js';

export default function TaskCard({ task, onOpen }) {
  const open = () => onOpen(task);
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      aria-label={`Open task: ${task.title}`}
      className={`${GLASS} group cursor-pointer p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary`}
    >
      <h3 className="text-sm font-semibold leading-snug text-ink-primary">{task.title}</h3>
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
