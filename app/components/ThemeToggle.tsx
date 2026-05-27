"use client";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`fixed bottom-7 right-6 z-[9999] flex items-center gap-1 rounded-full border p-1 shadow-lg transition-all duration-300 ${
      isDark
        ? "bg-slate-800 border-blue-900/40 shadow-blue-900/30"
        : "bg-white border-blue-100 shadow-blue-100"
    }`}>
      <button
        onClick={() => !isDark && toggle()}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-orbitron text-[0.58rem] font-bold tracking-wider uppercase transition-all duration-200 ${
          isDark
            ? "bg-blue-600 text-white scale-105"
            : "text-slate-400 hover:text-blue-500"
        }`}
      >
        <span>🌙</span> Dark
      </button>
      <button
        onClick={() => isDark && toggle()}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-orbitron text-[0.58rem] font-bold tracking-wider uppercase transition-all duration-200 ${
          !isDark
            ? "bg-blue-600 text-white scale-105"
            : "text-slate-500 hover:text-blue-400"
        }`}
      >
        <span>☀️</span> Light
      </button>
    </div>
  );
}
