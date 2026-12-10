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
  const pad = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs';
  return (
    <button
      type="button"
      onClick={click}
      onKeyDown={(e) => e.stopPropagation()}
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 transition ${pad} ${
        copied
          ? 'bg-type-feature/10 text-type-feature ring-type-feature/30'
          : 'bg-white/70 text-brand-primary ring-brand-primary/25 hover:bg-brand-primary hover:text-white'
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${className}`}
    >
      {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
      {copied ? 'Copied' : 'Copy Context'}
    </button>
  );
}
