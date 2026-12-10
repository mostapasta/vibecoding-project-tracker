// Segmented semicircle gauge (sidebar "Overall progress").
const N = 15;
// Material 3 tone 80: pink → purple → blue → green → yellow
const PALETTE = ['#FFB1C8', '#FFB1C8', '#FFB1C8', '#D0BCFF', '#D0BCFF', '#D0BCFF', '#AAC7FF', '#AAC7FF', '#AAC7FF', '#9DD5AB', '#9DD5AB', '#9DD5AB', '#FFD966', '#FFD966', '#FFD966'];

const mood = (p) =>
  p >= 100 ? 'All shipped 🎉' : p >= 75 ? 'Near complete' : p >= 50 ? 'Over halfway' : p >= 25 ? 'Picking up speed' : 'Just getting started';

export default function ProgressGauge({ percent }) {
  const filled = Math.round((percent / 100) * N);
  const cx = 150;
  const cy = 150;
  const r = 116;
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <svg viewBox="0 0 300 172" className="w-full" role="img" aria-label={`Overall progress ${percent}%`}>
        {Array.from({ length: N }, (_, i) => {
          const a = Math.PI - (i + 0.5) * (Math.PI / N);
          const x = cx + r * Math.cos(a);
          const y = cy - r * Math.sin(a);
          const deg = 90 - (a * 180) / Math.PI;
          return (
            <rect
              key={i}
              x={x - 8.5}
              y={y - 17}
              width="17"
              height="34"
              rx="7"
              fill={i < filled ? PALETTE[i] : '#EFE9DA'}
              transform={`rotate(${deg} ${x} ${y})`}
              style={{ transition: `fill 400ms ease ${i * 30}ms` }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-1 text-center">
        <p className="font-heading text-4xl font-bold tracking-tight text-ink-primary">{percent}%</p>
        <p className="text-sm font-medium text-ink-primary/80">{mood(percent)}</p>
      </div>
    </div>
  );
}
