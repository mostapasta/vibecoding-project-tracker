import { useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons.jsx';

/** "Copy Context" button with a short "Copied" state (M10). */
export default function CopyButton({ onCopy, size = 'sm', className = '' }) {
  const [copied, setCopied] = useState(false);
  const click = async (e) => {
    e.stopPropagation();
    const ok = await onCopy();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };
  const pad = size === 'sm' ? 'px-3 text-[11px]' : 'px-4 text-xs border border-[#E6DECA] bg-white';
  return (
    <button
      type="button"
      onClick={click}
      onKeyDown={(e) => e.stopPropagation()}
      aria-live="polite"
      className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition ${pad} ${
        copied ? 'bg-ink-primary text-white' : 'bg-white/55 text-ink-primary hover:bg-ink-primary hover:text-white'
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary ${className}`}
    >
      {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
      {copied ? 'Copied' : 'Copy Context'}
    </button>
  );
}
