import { useEffect, useMemo, useRef, useState } from 'react';
import { STAGES } from '../lib/constants.js';
import { nextStep } from '../lib/context.js';
import Avatar from './Avatar.jsx';
import TypeBadge from './TypeBadge.jsx';
import { CheckIcon, PauseIcon, StartIcon, XIcon } from './Icons.jsx';

/**
 * M12 secret-sauce — Vibe Focus mode.
 * One task, nothing else. An aurora background, a focus timer, and at the end
 * a short reflection that is written straight into Context › Tried so far.
 */
const LENGTHS = [15, 25, 45];
const OUTCOMES = [
  { id: 'worked', label: 'It worked', emoji: '✅' },
  { id: 'partly', label: 'Partly', emoji: '🔧' },
  { id: 'stuck', label: 'Stuck', emoji: '🧱' },
];
const R = 88;
const CIRC = 2 * Math.PI * R;

const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function chime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t = ctx.currentTime + i * 0.18;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 1);
    });
  } catch {
    /* audio not available — silent is fine */
  }
}

export default function FocusMode({ task, onClose, onFinish }) {
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('focus'); // 'focus' | 'reflect'
  const [note, setNote] = useState('');
  const [outcome, setOutcome] = useState('worked');
  const [status, setStatus] = useState(task.status === 'todo' ? 'in-progress' : task.status);
  const endAt = useRef(null);
  const noteRef = useRef(null);
  const step = useMemo(() => nextStep(task), [task]);

  const total = minutes * 60;
  const elapsedMin = Math.max(1, Math.round((total - remaining) / 60));
  const started = remaining < total;

  // Accurate ticking based on the end timestamp.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const left = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        setRunning(false);
        chime();
        setPhase('reflect');
      }
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  // Tab title shows the timer, so you can see it from other tabs (e.g. your AI chat).
  useEffect(() => {
    const prev = document.title;
    document.title = phase === 'focus' ? `${mmss(remaining)} · ${task.title} — Focus` : 'Session done — VibeTrail';
    return () => {
      document.title = prev;
    };
  }, [remaining, phase, task.title]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' && phase === 'focus' && !/TEXTAREA|INPUT|BUTTON/.test(document.activeElement?.tagName)) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (phase === 'reflect') setTimeout(() => noteRef.current?.focus(), 350);
  }, [phase]);

  const toggle = () => {
    if (running) {
      setRunning(false);
    } else {
      endAt.current = Date.now() + remaining * 1000;
      setRunning(true);
    }
  };

  const pickLength = (m) => {
    if (started) return;
    setMinutes(m);
    setRemaining(m * 60);
  };

  const finishEarly = () => {
    setRunning(false);
    setPhase('reflect');
  };

  const save = () =>
    onFinish({
      task,
      minutes: started ? elapsedMin : 0,
      outcome: OUTCOMES.find((o) => o.id === outcome),
      note: note.trim(),
      status,
    });

  const progress = 1 - remaining / total;

  return (
    <div role="dialog" aria-modal="true" aria-label={`Focus on ${task.title}`} className="focus-in fixed inset-0 z-50 overflow-y-auto bg-[#0B0A1A] text-white">
      {/* Aurora */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className={`aurora aurora-1 ${running ? 'is-running' : ''}`} />
        <div className={`aurora aurora-2 ${running ? 'is-running' : ''}`} />
        <div className={`aurora aurora-3 ${running ? 'is-running' : ''}`} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0B0A1A_75%)]" />
      </div>

      <header className="relative flex items-center justify-between px-8 py-6">
        <p className="font-heading text-sm font-semibold tracking-wide text-white/60">
          <span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">VibeTrail</span> · Focus
        </p>
        <button onClick={onClose} className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/60 transition hover:bg-white/10 hover:text-white">
          <kbd className="rounded border border-white/20 px-1.5 font-mono text-[10px]">Esc</kbd> Leave focus <XIcon size={14} />
        </button>
      </header>

      <main className="relative mx-auto flex min-h-[calc(100vh-88px)] max-w-2xl flex-col items-center justify-center px-6 pb-16 text-center">
        <div className="mb-4 flex items-center gap-3">
          <TypeBadge type={task.type} />
          <span className="flex items-center gap-2 text-xs text-white/60">
            <Avatar name={task.assignee} size="sm" /> {task.assignee}
          </span>
        </div>
        <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{task.title}</h1>

        {phase === 'focus' ? (
          <>
            <div className="mt-6 max-w-lg rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200/80">Your next step</p>
              <p className="mt-1 whitespace-pre-line text-sm text-white/85">
                {step || task.description || 'Decide the smallest next step, then start the timer.'}
              </p>
            </div>

            {/* Timer ring */}
            <div className={`relative my-10 h-56 w-56 ${running ? 'ring-breathe' : ''}`}>
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <defs>
                  <linearGradient id="focus-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#E879F9" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke="url(#focus-grad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={CIRC}
                  strokeDashoffset={CIRC * (1 - progress)}
                  style={{ transition: 'stroke-dashoffset 300ms linear' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-5xl font-medium tabular-nums tracking-tight" aria-live="off">{mmss(remaining)}</span>
                <span className="mt-1 text-xs text-white/50">{running ? 'in the zone' : started ? 'paused' : 'ready when you are'}</span>
              </div>
            </div>

            {!started && (
              <div className="mb-6 flex gap-2" role="radiogroup" aria-label="Session length">
                {LENGTHS.map((m) => (
                  <button
                    key={m}
                    role="radio"
                    aria-checked={minutes === m}
                    onClick={() => pickLength(m)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${minutes === m ? 'bg-white text-[#0B0A1A]' : 'bg-white/10 text-white/70 hover:bg-white/15'}`}
                  >
                    {m} min
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={toggle}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {running ? <PauseIcon size={16} /> : <StartIcon size={16} />}
                {running ? 'Pause' : started ? 'Resume' : 'Start focus'}
              </button>
              {started && (
                <button onClick={finishEarly} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10">
                  <CheckIcon size={16} /> I'm done
                </button>
              )}
            </div>
            <p className="mt-4 text-[11px] text-white/40">Space to start or pause</p>
          </>
        ) : (
          <section className="reflect-in mt-8 w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.07] p-6 text-left backdrop-blur-xl">
            <p className="font-heading text-xl font-bold">
              {started ? `Nice session: ${elapsedMin} min of deep focus.` : 'Before you go…'}
            </p>
            <p className="mt-1 text-sm text-white/60">What did you try? It's saved to this task's Context, so your next prompt starts smarter.</p>

            <div className="mt-5 flex gap-2" role="radiogroup" aria-label="How did it go">
              {OUTCOMES.map((o) => (
                <button
                  key={o.id}
                  role="radio"
                  aria-checked={outcome === o.id}
                  onClick={() => setOutcome(o.id)}
                  className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${outcome === o.id ? 'bg-white text-[#0B0A1A]' : 'bg-white/10 text-white/70 hover:bg-white/15'}`}
                >
                  {o.emoji} {o.label}
                </button>
              ))}
            </div>

            <label htmlFor="focus-note" className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200/80">
              What did you try?
            </label>
            <textarea
              id="focus-note"
              ref={noteRef}
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Asked Claude to refactor the card with backdrop-blur-md; Safari still blurry."
              className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 font-mono text-[13px] text-white placeholder:text-white/30 focus:border-fuchsia-300/60 focus:outline-none focus:ring-4 focus:ring-fuchsia-400/15"
            />

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200/80">Move task to</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5 rounded-xl bg-white/5 p-1">
              {STAGES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStatus(s.id)}
                  aria-pressed={status === s.id}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${status === s.id ? 'bg-white text-[#0B0A1A]' : 'text-white/60 hover:text-white'}`}
                >
                  {s.id === 'done' ? 'Done 🎉' : s.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button onClick={onClose} className="rounded-full px-4 py-2.5 text-sm font-medium text-white/60 hover:text-white">Skip</button>
              <button onClick={save} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-2.5 text-sm font-semibold shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110">
                <CheckIcon size={15} /> Save to Context
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
