import { useState } from 'react';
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
      className={`group relative cursor-grab rounded-[28px] p-5 text-ink-primary transition duration-200 active:cursor-grabbing hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(28,27,23,0.45)] hover:grayscale-0 hover:opacity-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink-primary/30 ${type.fill} ${dueCard} ${highlighted ? 'handoff-flash' : ''} ${dragging ? 'rotate-2 scale-[0.97] opacity-40' : ''}`}
    >
      <div className="flex items-center justify-between gap-2">
        <TypeBadge type={task.type} />
        {hasRealContext(task) && (
          <span title="Has a context briefing" className="truncate whitespace-nowrap rounded-full bg-white/55 px-2.5 py-1 font-mono text-[10px] font-medium text-ink-primary">
            ✦ {task.contextTool || 'context'}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-heading text-[17px] font-semibold leading-snug">{task.title}</h3>
      {task.description && <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-primary/70">{task.description}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {task.dueDate && <DueChip task={task} now={now} />}
        <CopyButton onCopy={() => onCopy(task)} />
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        {/* Owner + hand-off (M7) */}
        <div className="flex min-w-0 items-center">
          <span className="relative z-10">
            <Avatar name={task.assignee} size="lg" ring="ring-white/80" />
          </span>
          <label
            className="relative -ml-1.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-ink-primary/80 text-[13px] font-bold text-white ring-[3px] ring-white/80 transition hover:bg-ink-primary"
            title="Hand off to…"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            ⇄
            <span className="sr-only">Hand off {task.title} to</span>
            <select
              value=""
              onChange={(e) => e.target.value && onHandoff(task, e.target.value)}
              className="absolute inset-0 cursor-pointer appearance-none rounded-full opacity-0"
            >
              <option value="" disabled>Hand off to…</option>
              {others.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </label>
          <span className="ml-2 truncate text-xs font-medium text-ink-primary/70">{task.assignee}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {task.status !== 'done' && (
            <button
              type="button"
              title="Start a focus session"
              aria-label={`Focus on ${task.title}`}
              onClick={(e) => (e.stopPropagation(), onFocus(task))}
              onKeyDown={(e) => e.stopPropagation()}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/60 text-ink-primary transition hover:bg-ink-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
            >
              <TargetIcon size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
