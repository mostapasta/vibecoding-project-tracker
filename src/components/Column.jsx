import { useState } from 'react';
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
      className={`flex min-h-[28rem] flex-col rounded-[32px] p-2 transition duration-200 ${over ? 'bg-ink-primary/[0.04] outline-dashed outline-2 outline-ink-primary/20' : ''}`}
    >
      <header className="mb-3 flex items-center justify-center gap-2 px-1 pt-1">
        <h2 id={`col-${stage.id}`} className="font-heading text-lg font-medium text-ink-muted">{stage.label}</h2>
        <span className="rounded-full bg-surface-sand px-2 py-0.5 text-[11px] font-semibold text-ink-primary">{tasks.length}</span>
        <button
          onClick={() => onAdd(stage.id)}
          aria-label={`Add task to ${stage.label}`}
          className="ml-1 rounded-full p-1.5 text-ink-muted transition hover:bg-ink-primary hover:text-white"
        >
          <PlusIcon size={14} />
        </button>
      </header>
      <div className="flex flex-1 flex-col gap-3">
        {tasks.length === 0 && !over ? (
          <p className="rounded-[28px] border-2 border-dashed border-ink-primary/10 p-6 text-center text-xs text-ink-muted">
            Nothing here yet. Your next idea goes here.
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onOpen={onOpen} onHandoff={onHandoff} onCopy={onCopy} onFocus={onFocus} highlighted={highlightId === task.id} now={now} />
          ))
        )}
        {over && (
          <div className="flex h-20 items-center justify-center rounded-[28px] border-2 border-dashed border-ink-primary/25 bg-white/50 text-xs font-semibold text-ink-primary">
            {stage.id === 'done' ? 'Drop to ship it 🎉' : `Drop to move to ${stage.label}`}
          </div>
        )}
      </div>
    </section>
  );
}
