export default function Spark({ data, w = 300, h = 64, stroke = "currentColor", fill = true, big = false }: { data: number[]; w?: number; h?: number; stroke?: string; fill?: boolean; big?: boolean }) {
  if (data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data), r = max - min || 1, pad = big ? 8 : 4;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - pad - ((d - min) / r) * (h - pad * 2)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const id = `g${Math.abs(Math.round(data[0] + data.length * 7))}${big ? "b" : "s"}`;
  return (<svg viewBox={`0 0 ${w} ${h}`} className="block w-full" style={{ height: h }} preserveAspectRatio="none" aria-hidden>
    {fill && <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={stroke} stopOpacity=".28" /><stop offset="1" stopColor={stroke} stopOpacity="0" /></linearGradient></defs>
    <path d={`${line} L${w} ${h} L0 ${h}Z`} fill={`url(#${id})`} /></>}
    <path d={line} fill="none" stroke={stroke} strokeWidth={big ? 2.4 : 2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={big ? 4 : 3} fill={stroke} vectorEffect="non-scaling-stroke" />
  </svg>);
}
