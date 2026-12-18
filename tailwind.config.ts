import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], darkMode: "class",
  theme: { extend: { colors: { paper: "var(--bg)", card: "var(--card)", ink: "var(--ink)", mute: "var(--mute)", line: "var(--line)", chip: "var(--chip)", sand: "var(--sand)", gold: "var(--gold)", gold2: "var(--gold2)", accent: "var(--accent)", up: "var(--up)", down: "var(--down)", stale: "var(--stale)" },
    keyframes: { up: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } }, shimmer: { "100%": { transform: "translateX(100%)" } } },
    animation: { up: "up .5s cubic-bezier(.2,.7,.2,1) both" } } }, plugins: [] } satisfies Config;
