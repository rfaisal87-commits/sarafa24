"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  return (<button aria-label="Theme" onClick={() => { const d = !dark; setDark(d); document.documentElement.classList.toggle("dark", d); try { localStorage.setItem("theme", d ? "dark" : "light"); } catch {} }}
    className="press flex h-9 w-9 items-center justify-center rounded-full bg-chip"><Icon n={dark ? "sun" : "moon"} s={18} /></button>);
}
