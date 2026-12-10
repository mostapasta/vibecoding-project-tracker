import { useCallback, useRef, useState } from 'react';
import { CheckIcon } from './Icons.jsx';

/** Small toast queue. 200 ms fade (DESIGN.md §7), auto-dismiss after 2.6 s. */
export function useToasts() {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);
  const push = useCallback((message) => {
    const id = ++counter.current;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);
  return { toasts, push };
}

export function ToastStack({ toasts }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-in flex items-center gap-2 rounded-full bg-ink-primary/90 px-4 py-2 text-sm text-white shadow-lg backdrop-blur-md"
        >
          <CheckIcon size={14} className="text-type-feature" />
          {t.message}
        </div>
      ))}
    </div>
  );
}
