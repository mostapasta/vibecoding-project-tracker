import { useState } from 'react';
import { GLASS } from '../lib/ui.js';
import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { TEAM } from '../lib/constants.js';
import { DUE_STYLE, dueInfo } from '../lib/due.js';
import DueChip from './DueChip.jsx';
import { hasRealContext } from '../lib/context.js';
import CopyButton from './CopyButton.jsx';
import { TargetIcon } from './Icons.jsx';

export default function TaskCard({ task, onOpen, onHandoff, onCopy, onFocus, highlighted, now }) {
  const [dragging, setDragging] = useState(false);
  const open = () => onOpen(task);
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  const due = dueInfo(task, now);
  const dueCard = due ? DUE_STYLE[due.state].card : '';
  return (
    <article
      role="button"
      tabIndex={0}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id);
        e.dataTransfer.effectAllowed = 'move';
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      aria-label={`Open task: ${task.title}`}
      className={`${GLASS} group relative overflow-hidden p-4 pl-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-lg hover:opacity-100 hover:saturate-100 ${dueCard} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${highlighted ? 'handoff-flash' : ''} ${dragging ? 'rotate-1 scale-[0.98] opacity-40' : ''} cursor-grab active:cursor-grabbing`}
    >
      <span aria-hidden className={`absolute inset-y-3 left-0 w-1 rounded-r-full ${type.bar}`} />
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug text-ink-primary">{task.title}</h3>
        <TypeBadge type={task.type} iconOnly />
      </div>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">{task.description}</p>
      )}
      {(task.dueDate || hasRealContext(task)) && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <DueChip task={task} now={now} />
          {hasRealContext(task) && (
            <span title="Has a context briefing" className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium text-brand-primary ring-1 ring-brand-primary/20">
              ✦ context{task.contextTool ? ` · ${task.contextTool}` : ''}
            </span>
          )}
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <CopyButton onCopy={() => onCopy(task)} />
        {task.status !== 'done' && (
          <button
            type="button"
            onClick={(e) => (e.stopPropagation(), onFocus(task))}
            onKeyDown={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-2.5 py-1 text-[11px] font-semibold text-brand-accent ring-1 ring-brand-accent/25 transition hover:from-brand-primary hover:to-brand-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <TargetIcon size={12} /> Focus
          </button>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-900/5 pt-3">
        <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-ink-primary">
          <Avatar name={task.assignee} size="sm" />
          <span className="truncate">{task.assignee}</span>
        </span>
        <label className="relative" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
          <span className="sr-only">Hand off {task.title} to</span>
          <select
            value=""
            onChange={(e) => e.target.value && onHandoff(task, e.target.value)}
            className="cursor-pointer appearance-none rounded-full border border-slate-200/80 bg-white/70 py-1 pl-3 pr-7 text-[11px] font-medium text-ink-muted transition hover:border-brand-primary/40 hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            <option value="" disabled>Hand off to…</option>
            {TEAM.filter((m) => m !== task.assignee).map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <span aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-ink-muted">▼</span>
        </label>
      </div>
    </article>
  );
}
