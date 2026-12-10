// M12 secret-sauce: a short confetti burst when a task is shipped (moved to Done).
const COLORS = ['#6366F1', '#A855F7', '#EC4899', '#10B981', '#F59E0B', '#38BDF8'];

export default function Confetti({ burst }) {
  if (!burst) return null;
  const pieces = Array.from({ length: 36 }, (_, i) => {
    const angle = (i / 36) * Math.PI * 2;
    const dist = 120 + ((i * 53) % 140);
    return {
      i,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 60,
      r: (i * 47) % 360,
      c: COLORS[i % COLORS.length],
      d: 700 + ((i * 37) % 500),
      w: i % 3 === 0 ? 10 : 6,
    };
  });
  return (
    <div key={burst.id} aria-hidden className="pointer-events-none fixed z-50" style={{ left: burst.x, top: burst.y }}>
      {pieces.map((p) => (
        <span
          key={p.i}
          className="confetti-piece absolute block rounded-sm"
          style={{
            width: p.w,
            height: 6,
            background: p.c,
            '--x': `${p.x}px`,
            '--y': `${p.y}px`,
            '--r': `${p.r + 360}deg`,
            animationDuration: `${p.d}ms`,
          }}
        />
      ))}
    </div>
  );
}
