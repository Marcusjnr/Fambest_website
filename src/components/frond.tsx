// A palm frond like the ones on the FamBest label, drawn from a curved
// stem with paired leaflets that shorten toward the tip.
function buildFrond(pairs = 17) {
  const at = (t: number) => ({
    x: 100 + 46 * t * t,
    y: 400 - 385 * t,
  });
  const leaves: string[] = [];
  for (let i = 0; i < pairs; i++) {
    const t = 0.14 + (0.84 * i) / (pairs - 1);
    const p = at(t);
    const len = 20 + 92 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)), 0.8);
    const lean = Math.atan2(-385, 92 * t);
    for (const side of [-1, 1]) {
      const a = lean + side * (1.12 - 0.5 * t);
      const ex = p.x + Math.cos(a) * len;
      const ey = p.y + Math.sin(a) * len;
      const w = len * 0.13;
      const nx = -Math.sin(a) * w;
      const ny = Math.cos(a) * w;
      const mx = p.x + Math.cos(a) * len * 0.5;
      const my = p.y + Math.sin(a) * len * 0.5;
      const f = (n: number) => n.toFixed(1);
      leaves.push(
        `M${f(p.x)} ${f(p.y)}Q${f(mx + nx)} ${f(my + ny)} ${f(ex)} ${f(ey)}Q${f(mx - nx)} ${f(my - ny)} ${f(p.x)} ${f(p.y)}Z`,
      );
    }
  }
  return leaves.join("");
}

export const frondLeaves = buildFrond();

export function Frond({
  className,
  sway = 9,
}: {
  className?: string;
  sway?: number;
}) {
  return (
    <svg viewBox="0 0 260 410" className={className} fill="currentColor" aria-hidden="true">
      <g className="frond" style={{ transformOrigin: "100px 400px", "--sway": `${sway}s` } as React.CSSProperties}>
        <path d="M98 408Q104 200 146 15Q110 200 103 408Z" />
        <path d={frondLeaves} />
      </g>
    </svg>
  );
}
