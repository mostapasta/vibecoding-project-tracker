import { useEffect, useState } from 'react';
import { STAGES, TEAM, newId } from './lib/constants.js';
import { appendTried, buildPromptContext, copyText } from './lib/context.js';
import { useLocalStorage } from './lib/storage.js';
import { BTN_PRIMARY } from './lib/ui.js';
import Column from './components/Column.jsx';
import TaskModal from './components/TaskModal.jsx';
import { ToastStack, useToasts } from './components/Toast.jsx';
import { PlusIcon } from './components/Icons.jsx';
import TeamStrip, { MemberStack } from './components/TeamStrip.jsx';
import ProgressGauge from './components/ProgressGauge.jsx';
import { PANEL } from './lib/ui.js';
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

// M13 pitch-ready: a demoable board (~3 tasks per column). Dates are relative to today,
// so the due-date colors always show every state during the live demo.
const day = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const hoursAgo = (h) => new Date(Date.now() - h * 36e5).toISOString();

const task = (id, title, description, type, status, assignee, due, extra = {}) => ({
  id,
  title,
  description,
  type,
  status,
  assignee,
  dueDate: day(due),
  createdDate: day(-6),
  context: '',
  contextTool: '',
  contextUpdatedAt: null,
  ...extra,
});

/** @type {Task[]} */
export const SEED_TASKS = [
  // To Do
  task('demo-1', 'Write hero headline and subline', 'One clear sentence on who I am and what I design.', 'feature', 'todo', 'Pasta', 5),
  task('demo-2', 'Nav overlaps the logo on mobile', 'Below 380px the menu button covers the logo.', 'bug', 'todo', 'Claude Code', 0),
  task('demo-3', 'Case study page template', 'Reusable sections: problem, process, outcome, reflection.', 'feature', 'todo', 'Claude', 3),
  // In Progress
  task('demo-4', 'Animated project grid', 'Portfolio home grid that feels alive but stays fast.', 'feature', 'in-progress', 'Claude Code', 2, {
    context: `## Background
The portfolio home needs a project grid that feels alive but stays fast and accessible.

## Constraints
- React + Tailwind only, no animation libraries
- Respect prefers-reduced-motion
- Cards must stay keyboard accessible (Tab + Enter)

## Tried so far
- ✅ CSS grid + hover lift works well
- 🔧 Staggered fade-in with JS timeouts is janky in Safari

## Pick up
Replace the JS stagger with CSS animation-delay per card, then test in Safari.
`,
    contextTool: 'Claude',
    contextUpdatedAt: hoursAgo(2),
  }),
  task('demo-5', 'Text looks blurry on cards in Safari', 'Card titles render soft on top of blurred backgrounds.', 'bug', 'in-progress', 'Claude', -1, {
    context: `## Background
Card titles look soft in Safari only.

## Tried so far
- 🧱 backdrop-blur-md on the card: still blurry

## Pick up
Compare backdrop-blur-sm vs. no blur, and try transform: translateZ(0).
`,
    contextTool: 'Cursor',
    contextUpdatedAt: hoursAgo(5),
  }),
  task('demo-6', 'Contact form with validation', 'Name, email, message, with friendly inline errors.', 'feature', 'in-progress', 'Pasta', 4),
  // Review
  task('demo-7', 'Responsive type scale', 'Fluid headings from mobile to desktop with clamp().', 'feature', 'review', 'Pasta', 1),
  task('demo-8', 'Broken links in the footer', 'Mailto and LinkedIn links point to old URLs.', 'bug', 'review', 'Claude Code', 6),
  task('demo-9', 'SEO meta and Open Graph image', 'Title, description and a share image for LinkedIn.', 'feature', 'review', 'Claude', 2),
  // Done
  task('demo-10', 'PRD reviewed', 'Sections 8 and 11 filled in, zero TODOs left.', 'feature', 'done', 'Pasta', -2),
  task('demo-11', 'Design system tokens', 'Colors, type and due states from DESIGN.md in Tailwind.', 'feature', 'done', 'Pasta', -1),
  task('demo-12', '404 on the /about route', 'Vercel rewrite was missing for client-side routes.', 'bug', 'done', 'Claude Code', -3),
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage('vibetracker.tasks.v2', SEED_TASKS);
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
      if (document.querySelector('[role="dialog"][aria-label^="Focus on"]')) return;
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

  // Sidebar numbers: weighted progress across the board.
  const WEIGHT = { todo: 0, 'in-progress': 0.35, review: 0.7, done: 1 };
  const percent = tasks.length ? Math.round((tasks.reduce((sum, t) => sum + (WEIGHT[t.status] ?? 0), 0) / tasks.length) * 100) : 0;
  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const hour = new Date(now).getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="mx-auto min-h-screen max-w-[1600px] px-5 py-8 text-ink-primary lg:px-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-ink-primary px-3 py-1 text-xs font-semibold text-white">
            VibeTrail <span className="font-normal text-white/60">· every task, every prompt, from intent to ship</span>
          </p>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            {greeting}, Pasta <span className="wave inline-block origin-[70%_70%]">👋</span>
          </h1>
        </div>
        <button onClick={() => openCreate()} className={`${BTN_PRIMARY} py-2 pl-2 pr-5 text-base`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-primary">
            <PlusIcon size={18} />
          </span>
          New task
          <kbd className="ml-1 rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-medium">N</kbd>
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <AnchorBoard anchors={anchors} onChange={setAnchors} />

          <main className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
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
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
          <section className={`${PANEL} p-6`} aria-labelledby="progress-title">
            <h2 id="progress-title" className="font-heading text-lg font-semibold">Overall progress</h2>
            <div className="mt-4">
              <ProgressGauge percent={percent} />
            </div>
            <p className="mt-3 text-center text-xs text-ink-muted">
              {doneCount} of {tasks.length} tasks shipped
            </p>
          </section>

          <section className={`${PANEL} p-6`} aria-labelledby="team-title">
            <div className="mb-5 flex items-center justify-between">
              <h2 id="team-title" className="font-heading text-lg font-semibold">Who's driving</h2>
              <span className="text-xs font-medium text-deep-sky">% shipped</span>
            </div>
            <TeamStrip tasks={tasks} />
            <div className="mt-6 border-t border-surface-sand pt-5">
              <p className="mb-3 font-heading text-sm font-semibold">Members</p>
              <MemberStack />
            </div>
          </section>
        </aside>
      </div>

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
