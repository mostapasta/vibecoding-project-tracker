import { useEffect, useState } from 'react';
import { cardColor } from '../lib/constants.js';
import { prettyDate } from '../lib/due.js';
import { TYPE_STYLE } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { CheckIcon, CopyIcon, PencilIcon } from './Icons.jsx';

/**
 * Done column as an interactive card stack (M12 polish).
 *  • Stacked: cards overlap; the front card shows its details.
 *  • Click any card → it stays on top, the others slide down into a stack below.
 *  • Click the top card → everything slides back up into one stack.
 *  • Click a card in the lower stack → it swaps places with the top card.
 */
const CARD_H = 176; // a card that shows details
const MINI_H = 84; // a card in the lower stack (title strip only)
const STEP = 54; // visible strip of each stacked card
const GAP = 18; // space between the top card and the lower stack

function StackCard({ task, top, height, z, tilt, detailed, label, onClick, onCopy, onEdit }) {
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  const [dragging, setDragging] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id);
        e.dataTransfer.effectAllowed = 'move';
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      onClick={onClick}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onClick())}
      aria-label={label}
      style={{ top, height, zIndex: z, transform: `rotate(${tilt}deg)` }}
      className={`wallet-card absolute left-0 w-full cursor-pointer overflow-hidden rounded-[26px] px-5 pt-4 text-ink-primary shadow-[0_-10px_30px_-18px_rgba(28,27,23,0.55)] ring-1 ring-black/[0.04] hover:brightness-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary ${cardColor(task).bg} ${dragging ? 'opacity-40' : ''}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="truncate font-heading text-[15px] font-semibold">{task.title}</p>
        <span className={`-mr-1 -mt-0.5 flex shrink-0 items-center transition-opacity duration-300 ${detailed ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <button
            type="button"
            title="Edit task"
            aria-label={`Edit ${task.title}`}
            tabIndex={detailed ? 0 : -1}
            onClick={(e) => (e.stopPropagation(), onEdit(task))}
            className="rounded-full p-1.5 text-ink-primary/60 transition hover:bg-ink-primary hover:text-white"
          >
            <PencilIcon size={14} />
          </button>
          <button
            type="button"
            title="Copy Context"
            aria-label={`Copy Context for ${task.title}`}
            tabIndex={detailed ? 0 : -1}
            onClick={(e) => (e.stopPropagation(), onCopy(task))}
            className="rounded-full p-1.5 text-ink-primary/60 transition hover:bg-ink-primary hover:text-white"
          >
            <CopyIcon size={14} />
          </button>
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium">
        <span className={`inline-flex items-center gap-1 ${type.text}`}>
          <type.Icon size={12} /> {type.label}
        </span>
        <span className="text-ink-primary/30">·</span>
        <span className="inline-flex items-center gap-1 text-ink-primary/60">
          <CheckIcon size={12} /> Done
        </span>
      </div>

      <div className={`transition-opacity duration-300 ${detailed ? 'opacity-100 delay-200' : 'opacity-0'}`}>
        {task.description && <p className="mt-3 line-clamp-2 text-[13px] leading-snug text-ink-primary/65">{task.description}</p>}
        <div className="mt-3 flex items-center gap-2 text-xs text-ink-primary/70">
          <Avatar name={task.assignee} size="sm" ring="ring-white/70" />
          <span className="font-medium">{task.assignee}</span>
          {task.dueDate && <span className="ml-auto font-mono text-[11px]">{prettyDate(task.dueDate)}</span>}
        </div>
      </div>
    </div>
  );
}

export default function DoneStack({ tasks, cardProps }) {
  const [topId, setTopId] = useState(null); // expanded: the card that stays on top
  const [frontId, setFrontId] = useState(null); // stacked: the card in front

  useEffect(() => {
    if (topId && !tasks.some((t) => t.id === topId)) setTopId(null);
    if (frontId && !tasks.some((t) => t.id === frontId)) setFrontId(null);
  }, [tasks, topId, frontId]);

  const newestFirst = [...tasks].reverse();
  const n = tasks.length;
  const expanded = Boolean(topId && tasks.some((t) => t.id === topId));

  // Compute where every card goes.
  let layout;
  let height;
  if (expanded) {
    const rest = newestFirst.filter((t) => t.id !== topId);
    layout = [
      { task: tasks.find((t) => t.id === topId), top: 0, height: CARD_H, z: n + 1, tilt: 0, detailed: true, role: 'top' },
      ...rest.map((t, i) => ({
        task: t,
        top: CARD_H + GAP + i * STEP,
        height: MINI_H,
        z: i + 1,
        tilt: i % 2 ? -1 : 1,
        detailed: false,
        role: 'below',
      })),
    ];
    height = CARD_H + GAP + (rest.length ? (rest.length - 1) * STEP + MINI_H : 0) + 8;
  } else {
    const front = tasks.find((t) => t.id === frontId) ?? newestFirst[0];
    const ordered = front ? [front, ...newestFirst.filter((t) => t.id !== front.id)] : [];
    layout = ordered.map((t, rank) => ({
      task: t,
      top: (n - 1 - rank) * STEP,
      height: CARD_H,
      z: n - rank,
      tilt: rank === 0 ? 0 : rank % 2 ? -1.5 : 1.5,
      detailed: rank === 0,
      role: 'stack',
    }));
    height = (n - 1) * STEP + CARD_H + 8;
  }

  const click = (item) => {
    if (item.role === 'top') {
      // Collapse: everything slides back up, the top card stays in front.
      setFrontId(item.task.id);
      setTopId(null);
    } else {
      // From the stack → expand with this card on top; from below → swap with the top card.
      setTopId(item.task.id);
    }
  };

  const label = (item) =>
    item.role === 'top'
      ? `${item.task.title}. Click to stack all cards again`
      : item.role === 'below'
        ? `Bring ${item.task.title} to the top`
        : `Spread the stack with ${item.task.title} on top`;

  return (
    <div className="wallet relative w-full" style={{ height }}>
      {layout.map((item) => (
        <StackCard
          key={item.task.id}
          {...item}
          label={label(item)}
          onClick={() => click(item)}
          onCopy={cardProps.onCopy}
          onEdit={cardProps.onOpen}
        />
      ))}
    </div>
  );
}
