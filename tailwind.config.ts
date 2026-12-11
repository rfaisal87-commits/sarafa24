import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { paper: "#FAFAF7", ink: "#1D1D1F", mute: "#6B6B6B", gold: "#8A6A25", sand: "#F3EBDA", chip: "#EFECE4" } } }, plugins: [] } satisfies Config;
