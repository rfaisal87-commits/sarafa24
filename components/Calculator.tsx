"use client";
import { useState } from "react";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
const TOLA = 11.664;
export default function Calculator({ g24, t }: { g24: number; t: Record<string, string> }) {
  const [w, setW] = useState("1"); const [unit, setUnit] = useState<"tola" | "gram" | "masha" | "ratti">("tola"); const [k, setK] = useState(22);
  const [mk, setMk] = useState("0"); const [mode, setMode] = useState<"g" | "p">("g"); const [wa, setWa] = useState("0");
  const [stone, setStone] = useState(""); const [stoneW, setStoneW] = useState(""); const [labor, setLabor] = useState(""); const [hall, setHall] = useState(""); const [quoted, setQuoted] = useState("");
  const num = (v: string) => Number(v.replace(/,/g, "")) || 0;
  const grams = num(w) * (unit === "tola" ? TOLA : unit === "masha" ? TOLA / 12 : unit === "ratti" ? TOLA / 96 : 1);
  const perG = (g24 * k) / 24 / TOLA; const gold = grams * perG * (1 + num(wa) / 100);
  const making = mode === "g" ? grams * num(mk) : gold * (num(mk) / 100);
  const est = gold + making + num(stone) + num(labor) + num(hall); const q = num(quoted); const diff = q - est; const pct = est ? (diff / est) * 100 : 0;
  const verdict = Math.abs(pct) < 3 ? t.fqOk : diff > 0 ? t.fqOver : t.fqUnder;
  const slip = () => {
    const lines = [`*${t.fqSlipH}* · TolaX`, new Date().toLocaleDateString("en-GB"), "",
      `${t.carat}: ${k}K · ${t.weight}: ${w} ${t[unit]}`, `${t.fqRate} (24K/${t.tola}): Rs ${f(g24)}`, "",
      `${t.fqGold}${num(wa) ? ` (+${num(wa)}% ${t.fqWaste})` : ""}: Rs ${f(gold)}`, `${t.fqMaking}: Rs ${f(making)}`,
      ...(num(stoneW) ? [`${t.fqStoneW}: ${num(stoneW)}`] : []), ...(num(stone) ? [`${t.fqStone.replace(" (Rs)", "").replace(" (روپے)", "")}: Rs ${f(num(stone))}`] : []),
      ...(num(labor) ? [`${t.fqLabor.replace(" (Rs)", "").replace(" (روپے)", "")}: Rs ${f(num(labor))}`] : []),
      ...(num(hall) ? [`${t.fqHall.replace(" (Rs)", "").replace(" (روپے)", "")}: Rs ${f(num(hall))}`] : []),
      `*${t.fqFair}: Rs ${f(est)}*`, ...(q ? [`${t.fqQuoted.replace(" (Rs)", "").replace(" (روپے)", "")}: Rs ${f(q)}`, `${t.fqDiff}: ${diff >= 0 ? "+" : "-"}Rs ${f(Math.abs(diff))} (${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%)`, verdict] : []), "", t.fqNote].join("\n");
    if (typeof navigator !== "undefined" && navigator.share) navigator.share({ text: lines }).catch(() => {}); else window.open(`https://wa.me/?text=${encodeURIComponent(lines)}`, "_blank");
  };
  const seg = (on: boolean) => `press flex-1 rounded-xl py-2.5 text-sm font-bold ${on ? "bg-ink text-paper" : "bg-chip"}`;
  const inp = "num w-full rounded-xl border border-line bg-card px-3 py-3 text-lg font-bold outline-none focus:border-[#D4AF37]";
  return (<div className="flex flex-col gap-4">
    <div className="rounded-3xl border border-line bg-card p-4"><label className="text-xs font-bold text-mute">{t.weight}</label>
      <div className="mt-1 flex gap-2"><input inputMode="decimal" dir="ltr" value={w} onChange={(e) => setW(e.target.value)} className={inp} />
      </div><div className="mt-2 flex gap-2">{(["tola", "masha", "ratti", "gram"] as const).map((u) => <button key={u} onClick={() => setUnit(u)} className={seg(unit === u)}>{t[u]}</button>)}</div>
      <div dir="ltr" className="num mt-3 grid grid-cols-2 gap-x-3 gap-y-1 rounded-xl bg-chip p-3 text-xs font-semibold"><p className="col-span-2 text-mute">{t.convT}</p>{([["gram", grams], ["tola", grams / TOLA], ["masha", (grams / TOLA) * 12], ["ratti", (grams / TOLA) * 96]] as const).map(([u, v]) => (<p key={u}>{+v.toFixed(3)} {t[u]}</p>))}</div></div>
    <div className="rounded-3xl border border-line bg-card p-4"><p className="text-xs font-bold text-mute">{t.carat}</p>
      <div className="mt-2 flex gap-2">{[24, 22, 21, 18].map((c) => <button key={c} onClick={() => setK(c)} className={seg(k === c)}>{c}K</button>)}</div></div>
    <div className="rounded-3xl border border-line bg-card p-4"><p className="text-xs font-bold text-mute">{t.making}</p>
      <div className="mt-2 flex gap-2"><button onClick={() => setMode("g")} className={seg(mode === "g")}>{t.makingPer}</button><button onClick={() => setMode("p")} className={seg(mode === "p")}>{t.makingPct}</button></div>
      <input inputMode="decimal" dir="ltr" value={mk} onChange={(e) => setMk(e.target.value)} className={`${inp} mt-2`} />
      <label className="mt-3 block text-xs font-bold text-mute">{t.wastage}</label><input inputMode="decimal" dir="ltr" value={wa} onChange={(e) => setWa(e.target.value)} className={`${inp} mt-1`} /></div>
    <div className="goldcard rounded-[28px] p-5"><div className="flex justify-between text-sm font-semibold"><span>{t.goldVal}</span><span dir="ltr" className="num">Rs {f(gold)}</span></div>
      <div className="mt-1 flex justify-between text-sm font-semibold"><span>{t.makingVal}</span><span dir="ltr" className="num">Rs {f(making)}</span></div>
      <div className="mt-3 border-t border-black/15 pt-3"><p className="text-xs font-bold">{t.total}</p><p dir="ltr" className="num text-[38px] font-extrabold leading-tight">Rs {f(gold + making)}</p></div></div>
    <p className="text-center text-xs text-mute">{t.calcNote}</p>
    <div className="rounded-3xl border border-line bg-card p-4"><h2 className="text-lg font-extrabold">{t.fqT}</h2><p className="text-sm text-mute">{t.fqD}</p>
      {([[t.fqStoneW, stoneW, setStoneW], [t.fqStone, stone, setStone], [t.fqLabor, labor, setLabor], [t.fqHall, hall, setHall], [t.fqQuoted, quoted, setQuoted]] as const).map(([lb, v, set]) => (<div key={lb} className="mt-3"><label className="text-xs font-bold text-mute">{lb}</label>
        <input inputMode="decimal" dir="ltr" value={v} onChange={(e) => set(e.target.value)} className={`${inp} mt-1`} /></div>))}
      <div className="mt-4 rounded-2xl bg-chip p-4"><div className="flex justify-between text-sm font-semibold"><span>{t.fqFair}</span><span dir="ltr" className="num font-extrabold">Rs {f(est)}</span></div>
        {q > 0 && <><div className="mt-1 flex justify-between text-sm font-semibold"><span>{t.fqDiff}</span><span dir="ltr" className={`num font-extrabold ${Math.abs(pct) < 3 ? "text-up" : diff > 0 ? "text-down" : "text-up"}`}>{diff >= 0 ? "+" : "-"}Rs {f(Math.abs(diff))} ({pct >= 0 ? "+" : ""}{pct.toFixed(1)}%)</span></div>
        <p className="mt-2 text-sm font-bold">{verdict}</p></>}</div>
      <button onClick={slip} className="press mt-3 w-full rounded-full bg-ink py-3 font-bold text-paper">{t.fqSlip}</button></div></div>);
}
