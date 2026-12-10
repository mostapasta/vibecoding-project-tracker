import { useEffect, useRef, useState } from 'react';
import { CARD_COLORS, STAGES, TEAM, TYPES, todayISO } from '../lib/constants.js';
import { BTN_DANGER, BTN_GHOST, BTN_PRIMARY, INPUT, LABEL } from '../lib/ui.js';
import { TrashIcon, XIcon } from './Icons.jsx';
import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';
import DueChip from './DueChip.jsx';
import ContextField from './ContextField.jsx';
import { CONTEXT_TEMPLATE } from '../lib/context.js';

const emptyDraft = (status = 'todo', color = 'yellow') => ({
  color,
  title: '',
  description: '',
  type: 'feature',
  status,
  assignee: TEAM[0],
  dueDate: '',
  context: CONTEXT_TEMPLATE,
  contextTool: '',
  contextUpdatedAt: null,
});

/**
 * One modal for both "create" and "edit".
 * task === null  -> create mode
 */
export default function TaskModal({ task, defaultStatus, defaultColor, onSave, onDelete, onClose, onCopy }) {
  const isEdit = Boolean(task);
  const [draft, setDraft] = useState(() =>
    task ? { ...task, context: task.context || CONTEXT_TEMPLATE } : emptyDraft(defaultStatus, defaultColor)
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [touched, setTouched] = useState(false);
  const titleRef = useRef(null);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const set = (field) => (e) => setDraft((d) => ({ ...d, [field]: e.target.value }));
  const titleMissing = draft.title.trim() === '';

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (titleMissing) return titleRef.current?.focus();
    onSave({
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
      dueDate: draft.dueDate || null,
      createdDate: draft.createdDate || todayISO(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#2A2618]/40 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        onSubmit={submit}
        className="modal-in flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px] bg-surface-card shadow-2xl"
      >
        <header className="flex items-center justify-between px-6 pt-6">
          <div className="flex items-center gap-3">
            <h2 id="task-modal-title" className="font-heading text-xl font-bold text-ink-primary">
              {isEdit ? 'Edit task' : 'New task'}
            </h2>
            <TypeBadge type={draft.type} />
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-ink-muted transition hover:bg-slate-900/5 hover:text-ink-primary">
            <XIcon size={18} />
          </button>
        </header>

        <div className="grid gap-6 overflow-y-auto px-6 py-5 md:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col gap-5">
          <div>
            <label htmlFor="f-title" className={LABEL}>Title</label>
            <input
              id="f-title"
              ref={titleRef}
              value={draft.title}
              onChange={set('title')}
              placeholder="e.g. Build the hero section"
              className={`${INPUT} ${touched && titleMissing ? 'border-type-bug focus:border-type-bug focus:ring-type-bug/15' : ''}`}
              aria-invalid={touched && titleMissing}
            />
            {touched && titleMissing && (
              <p className="mt-1.5 text-xs text-type-bug">Give your task a short title.</p>
            )}
          </div>

          <div>
            <label htmlFor="f-desc" className={LABEL}>Description</label>
            <textarea id="f-desc" rows={3} value={draft.description} onChange={set('description')} placeholder="What does done look like?" className={`${INPUT} resize-none`} />
          </div>

          <fieldset>
            <legend className={LABEL}>Type</legend>
            <div className="grid grid-cols-2 gap-2 rounded-full bg-surface-sand p-1">
              {TYPES.map((t) => {
                const st = TYPE_STYLE[t.id];
                const on = draft.type === t.id;
                return (
                  <label key={t.id} className={`flex cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-primary ${on ? `bg-white shadow-sm ${st.text}` : 'text-ink-muted hover:text-ink-primary'}`}>
                    <input type="radio" name="type" value={t.id} checked={on} onChange={set('type')} className="sr-only" />
                    <st.Icon size={15} />
                    {t.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className={LABEL}>Card color</legend>
            <div className="flex gap-2.5">
              {CARD_COLORS.map((c) => {
                const on = (draft.color || '') === c.id;
                return (
                  <label key={c.id} title={c.label} className={`relative h-9 w-9 cursor-pointer rounded-full transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink-primary ${on ? 'ring-2 ring-ink-primary ring-offset-2' : 'ring-1 ring-ink-primary/10 hover:scale-110'}`} style={{ background: c.hex }}>
                    <input type="radio" name="color" value={c.id} checked={on} onChange={set('color')} className="sr-only" />
                    <span className="sr-only">{c.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="f-status" className={LABEL}>Status</label>
              <select id="f-status" value={draft.status} onChange={set('status')} className={INPUT}>
                {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="f-assignee" className={LABEL}>Owner</label>
              <select id="f-assignee" value={draft.assignee} onChange={set('assignee')} className={INPUT}>
                {TEAM.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="f-due" className={LABEL}>Due date</label>
            <div className="flex items-center gap-3">
              <input id="f-due" type="date" value={draft.dueDate || ''} onChange={set('dueDate')} className={`${INPUT} max-w-[12rem]`} />
              <DueChip task={draft} />
            </div>
          </div>
          </div>

          <ContextField
            draft={draft}
            onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
            onCopy={() => onCopy({ ...draft, title: draft.title.trim() || 'Untitled task' })}
          />
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-surface-sand bg-surface-page/60 px-6 py-4">
          {isEdit ? (
            confirmDelete ? (
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <span>Delete this task? This can't be undone.</span>
                <button type="button" onClick={() => onDelete(task.id)} className="rounded-full bg-type-bug px-3 py-1.5 font-semibold text-white">Delete</button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="rounded-full px-2 py-1.5 font-medium hover:text-ink-primary">Keep</button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className={BTN_DANGER}>
                <TrashIcon size={15} /> Delete
              </button>
            )
          ) : (
            <span />
          )}
          {!confirmDelete && (
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className={BTN_GHOST}>Cancel</button>
              <button type="submit" className={BTN_PRIMARY}>{isEdit ? 'Save changes' : 'Create task'}</button>
            </div>
          )}
        </footer>
      </form>
    </div>
  );
}
