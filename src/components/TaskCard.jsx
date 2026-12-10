import { useState } from 'react';
import { TYPE_STYLE } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { TEAM, cardColor } from '../lib/constants.js';
import { DUE_STYLE, dueInfo, prettyDate } from '../lib/due.js';
import { hasRealContext } from '../lib/context.js';
import CopyButton from './CopyButton.jsx';
import { TargetIcon } from './Icons.jsx';

/**
 * Minimal task card — four layers only:
 *   1. type + due      2. title      3. one-line description      4. owner · actions
 */
export default function TaskCard({ task, onOpen, onHandoff, onCopy, onFocus, highlighted, now }) {
  const [dragging, setDragging] = useState(false);
  const open = () => onOpen(task);
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  const due = dueInfo(task, now);
  const dueStyle = due ? DUE_STYLE[due.state] : null;
  const others = TEAM.filter((m) => m !== task.assignee);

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
      className={`group relative cursor-grab rounded-3xl p-5 text-ink-primary transition duration-200 active:cursor-grabbing hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(28,27,23,0.5)] hover:grayscale-0 hover:opacity-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink-primary/25 ${cardColor(task).bg} ${dueStyle?.card ?? ''} ${highlighted ? 'handoff-flash' : ''} ${dragging ? 'rotate-1 scale-[0.98] opacity-40' : ''}`}
    >
      {/* 1 · type + due */}
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-xs">
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/60 px-2.5 py-1 font-semibold ${type.text}`}>
          <type.Icon size={13} />
          {type.label}
          {hasRealContext(task) && (
            <span title={`Has a context briefing${task.contextTool ? ` (${task.contextTool})` : ''}`} className="text-ink-primary/40">✦</span>
          )}
        </span>
        {due && (
          <span
            title={`Due ${prettyDate(task.dueDate)}`}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 font-medium ${dueStyle.chip}`}
          >
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dueStyle.dot}`} />
            {due.label}
          </span>
        )}
      </div>

      {/* 2 · title, 3 · description */}
      <h3 className="mt-4 font-heading text-[15px] font-semibold leading-snug">{task.title}</h3>
      {task.description && <p className="mt-1.5 line-clamp-1 text-[13px] text-ink-primary/60">{task.description}</p>}

      {/* 4 · owner + actions */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-ink-primary/[0.08] pt-4">
        <label
          className="relative flex min-w-0 cursor-pointer items-center gap-2 rounded-full pr-2 transition hover:bg-white/40"
          title="Hand off to…"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <span className="relative">
            <Avatar name={task.assignee} size="md" ring="ring-white/70" />
            <span aria-hidden className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-ink-primary text-[9px] text-white ring-2 ring-white/80">⇄</span>
          </span>
          <span className="hidden truncate text-xs font-medium text-ink-primary/75 2xl:inline">{task.assignee}</span>
          <span className="sr-only">Hand off {task.title} to</span>
          <select
            value=""
            onChange={(e) => e.target.value && onHandoff(task, e.target.value)}
            className="absolute inset-0 cursor-pointer appearance-none opacity-0"
          >
            <option value="" disabled>Hand off to…</option>
            {others.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <div className="flex shrink-0 items-center gap-1">
          {task.status !== 'done' && (
            <button
              type="button"
              title="Start a focus session"
              aria-label={`Focus on ${task.title}`}
              onClick={(e) => (e.stopPropagation(), onFocus(task))}
              onKeyDown={(e) => e.stopPropagation()}
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-primary/70 transition hover:bg-ink-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <TargetIcon size={15} />
            </button>
          )}
          <CopyButton onCopy={() => onCopy(task)} />
        </div>
      </div>
    </article>
  );
}
