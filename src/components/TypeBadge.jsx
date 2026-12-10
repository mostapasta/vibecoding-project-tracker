import { BugIcon, SparkIcon } from './Icons.jsx';

// One source of truth for feature vs. bug styling (DESIGN.md §2, M6 tag-style).
export const TYPE_STYLE = {
  feature: {
    label: 'Feature',
    Icon: SparkIcon,
    text: 'text-type-feature',
    bg: 'bg-type-feature/10',
    ring: 'ring-type-feature/30',
    bar: 'bg-type-feature',
  },
  bug: {
    label: 'Bug',
    Icon: BugIcon,
    text: 'text-type-bug',
    bg: 'bg-type-bug/10',
    ring: 'ring-type-bug/30',
    bar: 'bg-type-bug',
  },
};

export default function TypeBadge({ type, iconOnly = false }) {
  const s = TYPE_STYLE[type] ?? TYPE_STYLE.feature;
  return (
    <span
      title={s.label}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full ${s.bg} ${s.text} ring-1 ${s.ring} ${iconOnly ? 'p-1.5' : 'px-2 py-0.5'} text-[11px] font-semibold`}
    >
      <s.Icon size={12} />
      {!iconOnly && s.label}
      {iconOnly && <span className="sr-only">{s.label}</span>}
    </span>
  );
}
