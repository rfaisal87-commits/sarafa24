// Vector illustrations used until real photos are uploaded.
const G = "url(#ag)";
const defs = (<defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3D98B" /><stop offset=".5" stopColor="#D4A73C" /><stop offset="1" stopColor="#A87B1E" /></linearGradient><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#BFD9E8" /></linearGradient></defs>);
const Dia = ({ x, y, s }: { x: number; y: number; s: number }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 -6L-6 -14H6L12 -6L0 14Z" fill="url(#dg)" stroke="#8FB3C8" strokeWidth="1" /><path d="M-12 -6H12M-6 -14L-3 -6L0 14L3 -6L6 -14" fill="none" stroke="#8FB3C8" strokeWidth=".8" /></g>);
const ART: Record<string, React.ReactNode> = {
  rings: <><circle cx="60" cy="68" r="26" fill="none" stroke={G} strokeWidth="9" /><circle cx="60" cy="68" r="26" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 8" /></>,
  sets: <><path d="M22 28C24 70 40 86 60 86C80 86 96 70 98 28" fill="none" stroke={G} strokeWidth="4" strokeLinecap="round" /><path d="M60 86L48 104L60 118L72 104Z" fill={G} /><circle cx="60" cy="104" r="4" fill="#fff" fillOpacity=".6" /><circle cx="40" cy="74" r="4" fill={G} /><circle cx="80" cy="74" r="4" fill={G} /></>,
  bangles: <><ellipse cx="60" cy="70" rx="34" ry="30" fill="none" stroke={G} strokeWidth="9" /><ellipse cx="60" cy="70" rx="26" ry="22" fill="none" stroke={G} strokeWidth="5" opacity=".7" /></>,
  earrings: <><g><circle cx="38" cy="36" r="4" fill={G} /><path d="M38 40V58" stroke={G} strokeWidth="3" /><path d="M38 58L28 78L38 94L48 78Z" fill={G} /></g><g><circle cx="82" cy="36" r="4" fill={G} /><path d="M82 40V58" stroke={G} strokeWidth="3" /><path d="M82 58L72 78L82 94L92 78Z" fill={G} /></g></>,
  "d-rings": <><circle cx="60" cy="76" r="24" fill="none" stroke={G} strokeWidth="7" /><Dia x={60} y={44} s={1} /></>,
  "d-studs": <><circle cx="36" cy="66" r="14" fill="none" stroke={G} strokeWidth="4" /><Dia x={36} y={66} s={.6} /><circle cx="84" cy="66" r="14" fill="none" stroke={G} strokeWidth="4" /><Dia x={84} y={66} s={.6} /></>,
  "d-pendants": <><path d="M24 26Q60 74 96 26" fill="none" stroke={G} strokeWidth="2.5" /><Dia x={60} y={78} s={1.2} /></>,
  "d-bracelets": <><path d="M14 74Q60 40 106 74" fill="none" stroke={G} strokeWidth="6" strokeLinecap="round" /><Dia x={34} y={66} s={.5} /><Dia x={60} y={58} s={.5} /><Dia x={86} y={66} s={.5} /></>,
  "i-solitaire": <><circle cx="60" cy="80" r="22" fill="none" stroke={G} strokeWidth="6" /><path d="M50 56L56 50H64L70 56Z" fill={G} /><Dia x={60} y={40} s={1.4} /></>,
  "i-loose": <><Dia x={60} y={66} s={3} /><path d="M52 24L60 14L68 24" fill="none" stroke="#D4A73C" strokeWidth="2" /></>,
};
export default function Art({ id }: { id: string }) {
  return (<svg viewBox="0 0 120 120" className="h-full w-full" role="img" aria-label="Illustration">{defs}{ART[id] ?? ART.rings}</svg>);
}
