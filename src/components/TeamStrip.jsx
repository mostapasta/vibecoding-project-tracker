import { TEAM } from '../lib/constants.js';
import Avatar, { memberStyle } from './Avatar.jsx';

/** "Who's driving" strip: what each teammate is working on right now. */
export default function TeamStrip({ tasks }) {
  return (
    <section aria-label="Who's driving" className="mb-6 flex flex-wrap gap-3">
      {TEAM.map((name) => {
        const mine = tasks.filter((t) => t.assignee === name && t.status !== 'done');
        const driving = mine.find((t) => t.status === 'in-progress') ?? mine[0];
        return (
          <div key={name} className="flex min-w-[14rem] flex-1 items-center gap-3 rounded-2xl border border-white/60 bg-white/50 px-4 py-3 backdrop-blur-md">
            <Avatar name={name} size="lg" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-primary">
                {name}
                <span className="ml-2 text-[11px] font-medium text-ink-muted">{memberStyle(name).role}</span>
              </p>
              <p className="truncate text-xs text-ink-muted">
                {driving ? (
                  <>Driving: <span className="text-ink-primary">{driving.title}</span></>
                ) : (
                  'Free to pick something up'
                )}
              </p>
            </div>
            <span className="ml-auto rounded-full bg-slate-900/5 px-2 py-0.5 text-[11px] font-semibold text-ink-primary" title="Open tasks">
              {mine.length}
            </span>
          </div>
        );
      })}
    </section>
  );
}
