// Teammate identity (M7 task-owner). Each teammate gets a stable color.
export const MEMBER_STYLE = {
  Pasta: { initials: 'P', bg: 'bg-gradient-to-br from-brand-primary to-brand-accent', role: 'Human' },
  'Claude Code': { initials: 'CC', bg: 'bg-gradient-to-br from-orange-400 to-rose-400', role: 'AI teammate' },
  Claude: { initials: 'C', bg: 'bg-gradient-to-br from-teal-400 to-sky-500', role: 'AI teammate' },
};

const fallback = (name = '?') => ({
  initials: name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
  bg: 'bg-slate-400',
  role: '',
});

export const memberStyle = (name) => MEMBER_STYLE[name] ?? fallback(name);

export default function Avatar({ name, size = 'md' }) {
  const s = memberStyle(name);
  const dims = size === 'lg' ? 'h-9 w-9 text-xs' : size === 'sm' ? 'h-6 w-6 text-[9px]' : 'h-7 w-7 text-[10px]';
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm ring-2 ring-white ${s.bg} ${dims}`}
    >
      {s.initials}
    </span>
  );
}
