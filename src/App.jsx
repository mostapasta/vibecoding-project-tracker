import { useEffect, useState } from 'react';
import { STAGES, TEAM, newId } from './lib/constants.js';
import { appendTried, buildPromptContext, copyText } from './lib/context.js';
import { useLocalStorage } from './lib/storage.js';
import { BTN_PRIMARY } from './lib/ui.js';
import Column from './components/Column.jsx';
import TaskModal from './components/TaskModal.jsx';
import { ToastStack, useToasts } from './components/Toast.jsx';
import { PlusIcon } from './components/Icons.jsx';
import TeamStrip from './components/TeamStrip.jsx';
import AnchorBoard, { EMPTY_ANCHORS } from './components/AnchorBoard.jsx';
import Confetti from './components/Confetti.jsx';
import FocusMode from './components/FocusMode.jsx';

/**
 * VibeTrail — Vibecoding Project Tracker.
 * Built milestone by milestone (see PRD.md §9). Styling follows DESIGN.md.
 *
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'feature'|'bug'} type
 * @property {'todo'|'in-progress'|'review'|'done'} status
 * @property {string} assignee
 * @property {string|null} dueDate     ISO 'YYYY-MM-DD'
 * @property {string} createdDate      ISO 'YYYY-MM-DD'
 */

export { STAGES, TEAM };
export { useLocalStorage } from './lib/storage.js';

// M4 data-model: seed tasks so the board isn't empty on first load.
/** @type {Task[]} */
export const SEED_TASKS = [
  {
    id: 'seed-1',
    title: 'Add / edit / delete task modal',
    description: 'Build the "+ New task" modal and reuse it for editing a card.',
    type: 'feature',
    status: 'todo',
    assignee: 'Claude Code',
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
  {
    id: 'seed-2',
    title: 'Kanban board with four columns',
    description: 'Render To Do, In Progress, Review and Done from STAGES.',
    type: 'feature',
    status: 'in-progress',
    assignee: 'Pasta',
    dueDate: '2026-12-11',
    createdDate: '2026-12-09',
  },
  {
    id: 'seed-3',
    title: 'Fix blurry text on glass cards',
    description: 'Card titles look soft over the gradient in Safari; check backdrop-blur stacking.',
    type: 'bug',
    status: 'review',
    assignee: 'Claude',
    dueDate: '2026-12-12',
    createdDate: '2026-12-08',
  },
  {
    id: 'seed-4',
    title: 'Design system in tailwind.config.js',
    description: 'Brand, type and due-date tokens from DESIGN.md.',
    type: 'feature',
    status: 'done',
    assignee: 'Pasta',
    dueDate: '2026-12-10',
    createdDate: '2026-12-07',
  },
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage('vibetracker.tasks', SEED_TASKS);
  // modal: null = closed, { task: null, status } = create, { task } = edit
  const [modal, setModal] = useState(null);
  const { toasts, push } = useToasts();
  // M11 project-deliverables
  const [anchors, setAnchors] = useLocalStorage('vibetracker.anchors', EMPTY_ANCHORS);
  const [highlightId, setHighlightId] = useState(null);

  // M8 due-tint: a ticking clock so card colors update by themselves.
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const openCreate = (status = 'todo') => setModal({ task: null, status });
  const openEdit = (task) => setModal({ task });
  const close = () => setModal(null);

  const saveTask = (data) => {
    if (modal?.task) {
      setTasks((all) => all.map((t) => (t.id === modal.task.id ? { ...t, ...data } : t)));
      push('Changes saved.');
    } else {
      setTasks((all) => [...all, { ...data, id: newId() }]);
      push('Task created.');
    }
    close();
  };

  const deleteTask = (id) => {
    setTasks((all) => all.filter((t) => t.id !== id));
    push('Task deleted.');
    close();
  };

  // M12 secret-sauce: drag cards across the board; shipping a task gets a celebration.
  const [burst, setBurst] = useState(null);
  const moveTask = (id, status, point) => {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.status === status) return;
    setTasks((all) => all.map((t) => (t.id === id ? { ...t, status } : t)));
    if (status === 'done') {
      push(`Shipped "${task.title}". Nice work!`);
      setBurst({ id: Date.now(), ...point });
      setTimeout(() => setBurst(null), 1300);
    } else {
      push(`Moved to ${STAGES.find((s) => s.id === status).label}.`);
    }
  };

  // M12 secret-sauce: Vibe Focus mode — one task, a timer, and a reflection saved to Context.
  const [focus, setFocus] = useState(null); // { id, prevStatus }
  const focusTask = tasks.find((t) => t.id === focus?.id) ?? null;

  const startFocus = (task) => {
    if (task.status === 'todo') {
      setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, status: 'in-progress' } : t)));
      push("Moved to In Progress. You're on it.");
    }
    setFocus({ id: task.id, prevStatus: task.status });
  };

  // Discard: nothing is saved, and an automatic move to In Progress is undone.
  const discardFocus = () => {
    if (focus) setTasks((all) => all.map((t) => (t.id === focus.id ? { ...t, status: focus.prevStatus } : t)));
    setFocus(null);
    push('Focus session discarded.');
  };

  const finishFocus = ({ task, minutes, outcome, note, status }) => {
    const stamp = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date());
    const line = `- ${outcome.emoji} ${stamp}${minutes ? ` · ${minutes} min focus` : ''} · ${outcome.label}${note ? `: ${note}` : ''}`;
    setTasks((all) =>
      all.map((t) =>
        t.id === task.id
          ? { ...t, context: appendTried(t.context, line), contextUpdatedAt: new Date().toISOString(), status }
          : t
      )
    );
    setFocus(null);
    if (status === 'done' && task.status !== 'done') {
      push(`Shipped "${task.title}". Nice work!`);
      setBurst({ id: Date.now(), x: window.innerWidth / 2, y: window.innerHeight / 2 });
      setTimeout(() => setBurst(null), 1300);
    } else {
      push('Saved to Context › Tried so far.');
    }
  };

  // M12: press "N" anywhere to start a new task (ignored while typing).
  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
      if (document.querySelector('[aria-label^="Focus on"]')) return;
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setModal((m) => m ?? { task: null, status: 'todo' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // M10 copy-context: one click -> clean Markdown briefing on the clipboard.
  const copyContext = async (task) => {
    const ok = await copyText(buildPromptContext(task));
    push(ok ? 'Context copied. Paste it into your AI and keep vibing.' : "Couldn't copy. Try again.");
    return ok;
  };

  // M7 task-owner: reassign and acknowledge visually (toast + card flash).
  const handoff = (task, name) => {
    setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, assignee: name } : t)));
    push(`Handed off to ${name}. They've got it.`);
    setHighlightId(task.id);
    setTimeout(() => setHighlightId((id) => (id === task.id ? null : id)), 1400);
  };

  return (
    <div className="mx-auto min-h-screen max-w-[1400px] px-6 py-8 text-ink-primary">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
              VibeTrail
            </span>
          </h1>
          <p className="mt-1 text-sm text-ink-muted">Every task, every prompt, from intent to ship.</p>
        </div>
        <button onClick={() => openCreate()} className={BTN_PRIMARY}>
          <PlusIcon size={16} /> New task
          <kbd className="ml-1 rounded-md bg-white/25 px-1.5 py-0.5 font-mono text-[10px] font-medium">N</kbd>
        </button>
      </header>

      <AnchorBoard anchors={anchors} onChange={setAnchors} />

      <TeamStrip tasks={tasks} />

      <main className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STAGES.map((stage) => (
          <Column
            key={stage.id}
            stage={stage}
            tasks={tasks.filter((t) => t.status === stage.id)}
            onOpen={openEdit}
            onAdd={openCreate}
            onHandoff={handoff}
            onCopy={copyContext}
            onMove={moveTask}
            onFocus={startFocus}
            highlightId={highlightId}
            now={now}
          />
        ))}
      </main>

      {modal && (
        <TaskModal
          key={modal.task?.id ?? 'new'}
          task={modal.task}
          defaultStatus={modal.status}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={close}
          onCopy={copyContext}
        />
      )}
      {focusTask && <FocusMode task={focusTask} onClose={discardFocus} onDiscard={discardFocus} onFinish={finishFocus} />}
      <Confetti burst={burst} />
      <ToastStack toasts={toasts} />
    </div>
  );
}
