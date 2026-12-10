// Shared Tailwind class strings so every surface looks like it came from DESIGN.md.
export const PANEL = 'bg-surface-card rounded-[32px] shadow-[0_1px_0_rgba(28,27,23,0.04),0_12px_40px_-20px_rgba(28,27,23,0.25)]';
export const GLASS = PANEL; // kept for older imports

export const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-full bg-ink-primary px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-black hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink-primary/20 disabled:cursor-not-allowed disabled:opacity-50';

export const BTN_GHOST =
  'inline-flex items-center justify-center gap-2 rounded-full bg-surface-sand px-4 py-2.5 text-sm font-medium text-ink-primary transition hover:bg-[#E3D9C0] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink-primary/15';

export const BTN_DANGER =
  'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-type-bug transition hover:bg-type-bug/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-type-bug';

export const INPUT =
  'w-full rounded-2xl border border-[#E6DECA] bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/60 transition focus:border-ink-primary focus:outline-none focus:ring-4 focus:ring-ink-primary/10';

export const LABEL = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-muted';
