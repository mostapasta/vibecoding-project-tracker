import { TEAM } from '../lib/constants.js';
import Avatar, { memberStyle } from './Avatar.jsx';

function Ring({ value, stroke, track }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke={track} strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          style={{ transition: 'stroke-dashoffset 600ms ease' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-ink-primary">{value}</span>
    </div>
  );
}

/** "Who's driving" (M7): each teammate's progress ring + what they're on right now. */
export default function TeamStrip({ tasks }) {
  return (
    <ul className="flex flex-col gap-4">
      {TEAM.map((name) => {
        const mine = tasks.filter((t) => t.assignee === name);
        const done = mine.filter((t) => t.status === 'done').length;
        const pct = mine.length ? Math.round((done / mine.length) * 100) : 0;
        const open = mine.filter((t) => t.status !== 'done');
        const driving = open.find((t) => t.status === 'in-progress') ?? open[0];
        const s = memberStyle(name);
        return (
          <li key={name} className="flex items-center gap-4">
            <Ring value={pct} stroke={s.stroke} track={s.track} />
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-heading text-[15px] font-semibold text-ink-primary">
                {name}
                <span className="text-[11px] font-medium text-ink-muted">{s.role}</span>
              </p>
              <p className="line-clamp-2 text-[13px] leading-snug text-ink-muted">
                {driving ? <>Driving: {driving.title}</> : 'Free to pick something up'}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function MemberStack() {
  return (
    <div className="flex items-center">
      {TEAM.map((n, i) => (
        <span key={n} className={i ? '-ml-3' : ''}>
          <Avatar name={n} size="xl" ring="ring-surface-card" />
        </span>
      ))}
    </div>
  );
}
