import { useState } from 'react';
import { GLASS } from '../lib/ui.js';
import { PlusIcon } from './Icons.jsx';
import TaskCard from './TaskCard.jsx';

export default function Column({ stage, tasks, onOpen, onAdd, onHandoff, onCopy, onMove, onFocus, highlightId, now }) {
  const [over, setOver] = useState(false);
  return (
    <section
      aria-labelledby={`col-${stage.id}`}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (!over) setOver(true);
      }}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const id = e.dataTransfer.getData('text/plain');
        if (id) onMove(id, stage.id, { x: e.clientX, y: e.clientY });
      }}
      className={`${GLASS} flex min-h-[26rem] flex-col p-3 transition duration-200 ${over ? 'bg-white/85 ring-2 ring-brand-accent/60 shadow-xl shadow-brand-primary/10' : ''}`}
    >
      <header className="mb-3 flex items-center justify-between px-1 pt-1">
        <h2 id={`col-${stage.id}`} className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
          {stage.label}
          <span className="ml-2 rounded-full bg-slate-900/5 px-2 py-0.5 font-sans text-[11px] font-semibold text-ink-primary">
            {tasks.length}
          </span>
        </h2>
        <button
          onClick={() => onAdd(stage.id)}
          aria-label={`Add task to ${stage.label}`}
          className="rounded-full p-1.5 text-ink-muted transition hover:bg-white hover:text-brand-primary"
        >
          <PlusIcon size={15} />
        </button>
      </header>
      <div className="flex flex-1 flex-col gap-3">
        {tasks.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink-muted/30 p-5 text-center text-xs text-ink-muted">
            Nothing here yet. Your next idea goes here.
          </p>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} onOpen={onOpen} onHandoff={onHandoff} onCopy={onCopy} onFocus={onFocus} highlighted={highlightId === task.id} now={now} />)
        )}
        {over && (
          <div className="flex h-16 items-center justify-center rounded-2xl border-2 border-dashed border-brand-accent/50 bg-brand-accent/5 text-xs font-medium text-brand-primary">
            {stage.id === 'done' ? 'Drop to ship it 🎉' : `Drop to move to ${stage.label}`}
          </div>
        )}
      </div>
    </section>
  );
}
