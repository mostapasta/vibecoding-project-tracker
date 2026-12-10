import { useState } from 'react';
import { AI_TOOLS, renderMarkdown, timeAgo } from '../lib/context.js';
import { INPUT, LABEL } from '../lib/ui.js';
import CopyButton from './CopyButton.jsx';

/** M9: Markdown context briefing + AI tool + "last updated" hint. */
export default function ContextField({ draft, onChange, onCopy }) {
  const [tab, setTab] = useState('write');
  const updated = timeAgo(draft.contextUpdatedAt);

  return (
    <section className="flex flex-col rounded-[24px] border border-[#E9E1CC] bg-surface-page/70 p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor="f-context" className={`${LABEL} mb-0`}>Context</label>
        <span className="text-[11px] text-ink-muted" aria-live="polite">
          {updated ? `Last updated ${updated}` : 'Not written yet'}
        </span>
      </div>
      <p className="mb-3 text-xs text-ink-muted">
        Your briefing for the AI. Copy it into any tool and continue where you left off.
      </p>

      <div role="tablist" className="mb-2 inline-flex self-start rounded-full bg-surface-sand p-0.5 text-xs font-medium">
        {['write', 'preview'].map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full px-3 py-1 capitalize transition ${tab === t ? 'bg-white text-ink-primary shadow-sm' : 'text-ink-muted hover:text-ink-primary'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'write' ? (
        <textarea
          id="f-context"
          rows={14}
          value={draft.context || ''}
          onChange={(e) => onChange({ context: e.target.value, contextUpdatedAt: new Date().toISOString() })}
          spellCheck={false}
          className={`${INPUT} resize-y font-mono text-[13px] leading-relaxed`}
        />
      ) : (
        <div
          className="md-preview min-h-[20rem] rounded-2xl border border-[#E6DECA] bg-white px-4 py-3 text-sm text-ink-primary"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(draft.context) || '<p class="text-ink-muted">Nothing to preview yet.</p>' }}
        />
      )}

      <div className="mt-3 flex items-center gap-3">
        <label htmlFor="f-tool" className="whitespace-nowrap text-xs font-medium text-ink-muted">AI tool</label>
        <select
          id="f-tool"
          value={draft.contextTool || ''}
          onChange={(e) => onChange({ contextTool: e.target.value })}
          className={`${INPUT.replace('w-full', 'w-44')} py-1.5 text-xs`}
        >
          <option value="">Not set</option>
          {AI_TOOLS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <CopyButton size="md" className="ml-auto" onCopy={onCopy} />
      </div>
    </section>
  );
}
