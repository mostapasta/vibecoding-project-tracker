import { BugIcon, SparkIcon } from './Icons.jsx';

// One source of truth for feature vs. bug styling (DESIGN.md §2, M6 tag-style).
export const TYPE_STYLE = {
  feature: {
    label: 'Feature',
    Icon: SparkIcon,
    text: 'text-type-feature',
    fill: 'bg-pastel-sky',
    pill: 'bg-deep-sky text-white',
  },
  bug: {
    label: 'Bug',
    Icon: BugIcon,
    text: 'text-type-bug',
    fill: 'bg-pastel-pink',
    pill: 'bg-deep-pink text-white',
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
