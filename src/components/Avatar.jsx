// Teammate identity (M7 task-owner). Each teammate gets a stable color.
export const MEMBER_STYLE = {
  // Material 3 tone 40 accents with tone 90 tracks
  Pasta: { initials: 'P', bg: 'bg-[#415F91]', stroke: '#415F91', track: '#D6E3FF', role: 'Human' },
  'Claude Code': { initials: 'CC', bg: 'bg-[#8E4957]', stroke: '#8E4957', track: '#FFD9E2', role: 'AI teammate' },
  Claude: { initials: 'C', bg: 'bg-[#2E6A44]', stroke: '#2E6A44', track: '#CDEED4', role: 'AI teammate' },
};

const fallback = (name = '?') => ({
  initials: name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
  bg: 'bg-ink-muted',
  stroke: '#6F6A5C',
  track: '#ECE4D0',
  role: '',
});

export const memberStyle = (name) => MEMBER_STYLE[name] ?? fallback(name);

const SIZES = {
  sm: 'h-6 w-6 text-[9px] ring-2',
  md: 'h-8 w-8 text-[11px] ring-2',
  lg: 'h-10 w-10 text-[11px] tracking-tight ring-[3px]',
  xl: 'h-12 w-12 text-sm ring-[3px]',
};

export default function Avatar({ name, size = 'md', ring = 'ring-white' }) {
  const s = memberStyle(name);
  return (
    <span title={name} className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ${ring} ${s.bg} ${SIZES[size]}`}>
      {s.initials}
    </span>
  );
}
