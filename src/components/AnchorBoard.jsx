import { useState } from 'react';
import { BookIcon, ExternalIcon, FileIcon, PlayIcon, PresentationIcon, XIcon } from './Icons.jsx';

// M11 project-deliverables: the four final-project anchors, pinned above the board.
export const DELIVERABLES = [
  { id: 'presentation', label: 'Presentation', hint: 'Slides link', Icon: PresentationIcon, tint: 'from-indigo-400 to-violet-500' },
  { id: 'demo', label: 'Demo', hint: 'Live URL or video', Icon: PlayIcon, tint: 'from-fuchsia-400 to-pink-500' },
  { id: 'report', label: 'Report', hint: 'Doc or PDF link', Icon: FileIcon, tint: 'from-sky-400 to-cyan-500' },
  { id: 'documentation', label: 'Documentation', hint: 'Repo, README or wiki', Icon: BookIcon, tint: 'from-emerald-400 to-teal-500' },
];

export const EMPTY_ANCHORS = { presentation: '', demo: '', report: '', documentation: '' };

/** Accepts "figma.com/x" or "https://…"; returns a clean URL or null. */
export function normalizeUrl(raw) {
  const v = raw.trim();
  if (!v) return '';
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(v) ? v : `https://${v}`);
    return url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

function AnchorCard({ item, value, onSave }) {
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState(false);
  const filled = Boolean(value);

  const commit = () => {
    const url = normalizeUrl(draft);
    if (url === null) return setError(true);
    setError(false);
    setDraft(url);
    if (url !== value) onSave(url);
  };

  return (
    <div className={`group flex flex-col gap-3 rounded-2xl border bg-white/60 p-4 backdrop-blur-md transition ${filled ? 'border-white/80 shadow-sm' : 'border-white/60'}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${item.tint}`}>
          <item.Icon size={17} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-sm font-bold text-ink-primary">{item.label}</p>
          <p className="truncate text-[11px] text-ink-muted">{filled ? host(value) : item.hint}</p>
        </div>
        <span
          title={filled ? 'Link added' : 'No link yet'}
          className={`h-2.5 w-2.5 shrink-0 rounded-full transition ${filled ? 'bg-type-feature shadow-[0_0_0_4px_rgba(16,185,129,0.15)]' : 'border-2 border-ink-muted/40'}`}
        >
          <span className="sr-only">{filled ? 'Link added' : 'No link yet'}</span>
        </span>
      </div>

      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={`anchor-${item.id}`}>{item.label} URL</label>
        <input
          id={`anchor-${item.id}`}
          type="url"
          inputMode="url"
          value={draft}
          placeholder="Paste a link…"
          onChange={(e) => (setDraft(e.target.value), setError(false))}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          aria-invalid={error}
          className={`min-w-0 flex-1 rounded-lg border bg-white/80 px-2.5 py-1.5 text-xs text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:ring-4 ${error ? 'border-type-bug focus:ring-type-bug/15' : 'border-slate-200/80 focus:border-brand-primary focus:ring-brand-primary/15'}`}
        />
        {filled && (
          <>
            <a href={value} target="_blank" rel="noreferrer" aria-label={`Open ${item.label}`} className="rounded-lg p-1.5 text-brand-primary transition hover:bg-brand-primary/10">
              <ExternalIcon size={15} />
            </a>
            <button type="button" onClick={() => (setDraft(''), onSave(''))} aria-label={`Remove ${item.label} link`} className="rounded-lg p-1.5 text-ink-muted transition hover:bg-slate-900/5 hover:text-type-bug">
              <XIcon size={14} />
            </button>
          </>
        )}
      </div>
      {error && <p className="-mt-1 text-[11px] text-type-bug">That doesn't look like a link yet.</p>}
    </div>
  );
}

export default function AnchorBoard({ anchors, onChange }) {
  const done = DELIVERABLES.filter((d) => anchors[d.id]).length;
  return (
    <section aria-labelledby="anchors-title" className="mb-6">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 id="anchors-title" className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
          Final-project deliverables
        </h2>
        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-muted">
          <span>{done} of 4 linked</span>
          <span className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-900/10">
            <span className="block h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500" style={{ width: `${(done / 4) * 100}%` }} />
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {DELIVERABLES.map((d) => (
          <AnchorCard key={d.id} item={d} value={anchors[d.id] || ''} onSave={(url) => onChange({ ...anchors, [d.id]: url })} />
        ))}
      </div>
    </section>
  );
}
