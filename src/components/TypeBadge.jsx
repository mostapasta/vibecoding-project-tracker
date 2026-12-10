import { BugIcon, SparkIcon } from './Icons.jsx';

// One source of truth for feature vs. bug styling (DESIGN.md §2, M6 tag-style).
export const TYPE_STYLE = {
  feature: {
    label: 'Feature',
    Icon: SparkIcon,
    text: 'text-ink-primary',
    pill: 'bg-ink-primary text-white',
  },
  bug: {
    label: 'Bug',
    Icon: BugIcon,
    text: 'text-[#BA1A1A]', // Material 3 error · tone 40
    pill: 'bg-[#BA1A1A] text-white',
  },
};

export default function TypeBadge({ type, size = 'md' }) {
  const s = TYPE_STYLE[type] ?? TYPE_STYLE.feature;
  const pad = size === 'lg' ? 'px-4 py-1.5 text-sm' : 'px-3 py-1 text-xs';
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold ${s.pill} ${pad}`}>
      <s.Icon size={size === 'lg' ? 15 : 13} />
      {s.label}
    </span>
  );
}
