import { GLASS } from '../lib/ui.js';
import { PlusIcon } from './Icons.jsx';
import TaskCard from './TaskCard.jsx';

export default function Column({ stage, tasks, onOpen, onAdd, onHandoff, onCopy, highlightId, now }) {
  return (
    <section aria-labelledby={`col-${stage.id}`} className={`${GLASS} flex min-h-[26rem] flex-col p-3`}>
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
          tasks.map((task) => <TaskCard key={task.id} task={task} onOpen={onOpen} onHandoff={onHandoff} onCopy={onCopy} highlighted={highlightId === task.id} now={now} />)
        )}
      </div>
    </section>
  );
}
