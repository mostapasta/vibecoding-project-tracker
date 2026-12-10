import { useState, useEffect } from 'react';

/**
 * Vibecoding Project Tracker — starter scaffold.
 *
 * This file is intentionally almost empty. The boilerplate (Vite, React,
 * Tailwind) is configured for you, plus a few shared constants and a
 * localStorage helper. Everything visible on screen, you build.
 *
 * Where to start (build sequence in Phase 3):
 *   - M4  data-model    : render the four columns and the task cards below.
 *   - M5  crud-modal    : add the "+" button modal and the edit-on-click modal.
 *   - M6  tag-style     : feature vs. bug color coding (uses DESIGN.md §2 colors).
 *   - M7  task-owner    : assignee badge (you or an AI teammate) + "Hand off to..." dropdown.
 *   - M8  due-tint      : color cards by due date (uses DESIGN.md §2 due-state colors).
 *   - M9  context       : a curated Context briefing field on the modal.
 *   - M10 copy-prompt   : a "Copy as Prompt Context" button that serializes the task + context.
 *   - M11 project-deliverables : the Anchor Board above the Kanban.
 *   - M12 secret-sauce  : the one open-ended thing that makes your tracker yours.
 *
 * Search the file for `TODO M<n>` to find the right hook for each milestone.
 */

/**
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

// The four columns of the board, in render order.
// Use these IDs everywhere — do not invent new ones.
export const STAGES = [
  { id: 'todo',        label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review',      label: 'Review' },
  { id: 'done',        label: 'Done' },
];

// Replace these placeholders with your name and your AI teammates from PRD §8 before M4.
// They become the only valid values for `Task.assignee`.
export const TEAM = ['Pasta', 'Claude Code', 'Claude'];

/**
 * A tiny localStorage hook — survives reloads, no library needed.
 *
 * Usage:
 *   const [tasks, setTasks] = useLocalStorage('vibetracker.tasks', []);
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota or private-mode error — silently ignore for hackathon */
    }
  }, [key, value]);

  return [value, setValue];
}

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

const GLASS = 'bg-surface-card/70 backdrop-blur-md border border-white/60 rounded-2xl';

function TaskCard({ task }) {
  return (
    <article className={`${GLASS} p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}>
      <h3 className="text-sm font-medium text-ink-primary">{task.title}</h3>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{task.description}</p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
        <span className="font-medium text-ink-primary">{task.assignee}</span>
        {task.dueDate && <span className="font-mono">{task.dueDate}</span>}
      </div>
    </article>
  );
}

function Column({ stage, tasks }) {
  return (
    <section className={`${GLASS} flex min-h-[24rem] flex-col p-4`}>
      <header className="mb-4 flex items-center justify-between">
        <h2 className="font-heading text-base font-semibold uppercase tracking-wide text-ink-primary">
          {stage.label}
        </h2>
        <span className="text-xs text-ink-muted">{tasks.length}</span>
      </header>
      <div className="flex flex-1 flex-col gap-3">
        {tasks.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ink-muted/40 p-4 text-center text-xs text-ink-muted">
            Nothing here yet. Your next idea goes here.
          </p>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </section>
  );
}

export default function App() {
  const [tasks] = useLocalStorage('vibetracker.tasks', SEED_TASKS);

  // TODO M5 crud-modal:
  //   const [editing, setEditing] = useState(null);
  //
  // TODO M11 project-deliverables:
  //   const [anchors, setAnchors] = useLocalStorage('vibetracker.anchors', [...]);

  return (
    <div className="min-h-screen p-6 text-ink-primary">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">
            <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
              VibeTrail
            </span>
          </h1>
          <p className="text-sm text-ink-muted">Every task, every prompt, from intent to ship.</p>
        </div>
      </header>

      {/* TODO M11 project-deliverables: render the Anchor Board above the board. */}

      {/* TODO M5 crud-modal: "+ New task" button and edit-on-click modal. */}
      <main className="grid grid-cols-4 gap-4">
        {STAGES.map((stage) => (
          <Column
            key={stage.id}
            stage={stage}
            tasks={tasks.filter((t) => t.status === stage.id)}
          />
        ))}
      </main>
    </div>
  );
}
