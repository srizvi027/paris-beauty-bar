/** Original line-art of a fanned lash set, used where a product / category photo hasn't been supplied. */
export default function LashArt({ className = "" }: { className?: string }) {
  const strokes = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const x = 30 + t * 240;
    const lift = 70 + Math.sin(t * Math.PI) * 38;
    const sway = (t - 0.5) * 62;
    return `M ${x} 168 C ${x + sway * 0.2} ${168 - lift * 0.55}, ${x + sway * 0.9} ${168 - lift}, ${x + sway * 1.35} ${168 - lift - 10}`;
  });
  return (
    <svg viewBox="0 0 300 200" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lashg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4A4646" />
          <stop offset="0.5" stopColor="#ABA9AA" />
          <stop offset="1" stopColor="#4A4646" />
        </linearGradient>
      </defs>
      <path d="M 24 170 Q 150 190 276 170" stroke="url(#lashg)" strokeWidth="1.2" />
      {strokes.map((d, i) => (
        <path key={i} d={d} stroke="url(#lashg)" strokeWidth="1" strokeLinecap="round" opacity={0.85} />
      ))}
    </svg>
  );
}
