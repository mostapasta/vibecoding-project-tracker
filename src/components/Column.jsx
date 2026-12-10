import { useState } from 'react';
import { PlusIcon } from './Icons.jsx';
import TaskCard from './TaskCard.jsx';
import DoneStack from './DoneStack.jsx';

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
      className={`flex min-h-[28rem] flex-col rounded-[28px] p-1 transition duration-200 ${over ? 'bg-ink-primary/[0.04] outline-dashed outline-2 outline-ink-primary/20' : ''}`}
    >
      <header className="mb-4 flex items-center gap-2 px-2">
        <h2 id={`col-${stage.id}`} className="font-heading text-[15px] font-semibold text-ink-primary">{stage.label}</h2>
        <span className="text-sm font-medium text-ink-muted">{tasks.length}</span>
        <button
          onClick={() => onAdd(stage.id)}
          aria-label={`Add task to ${stage.label}`}
          className="ml-auto rounded-full p-1.5 text-ink-muted transition hover:bg-ink-primary hover:text-white"
        >
          <PlusIcon size={14} />
        </button>
      </header>
      <div className="flex flex-1 flex-col gap-4">
        {tasks.length === 0 && !over ? (
          <p className="rounded-3xl border border-dashed border-ink-primary/15 p-6 text-center text-xs text-ink-muted">
            Nothing here yet. Your next idea goes here.
          </p>
        ) : stage.id === 'done' ? (
          <DoneStack tasks={tasks} cardProps={{ onOpen, onHandoff, onCopy, onFocus, now, highlighted: false }} />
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
