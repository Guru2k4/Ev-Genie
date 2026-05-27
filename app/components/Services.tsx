"use client";
import { useTheme } from "./ThemeProvider";
import { services } from "../lib/data";

export default function Services() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="services"
      className={`relative py-20 px-4 ${isDark ? "bg-slate-900/80" : "bg-blue-50/60"}`}
      style={{ isolation: "isolate" }}
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
            What We Do
          </p>
          <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>
            Explore <span className="text-blue-500">Our Services</span>
          </h2>
          <p className={`max-w-lg mx-auto text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Complete electric vehicle care — from battery health to motor diagnostics — handled by trained EV specialists.
          </p>
        </div>

        {/* 8 service cards — 2 cols → 4 cols, evenly balanced */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.name}
              className={`group relative rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 overflow-hidden ${
                isDark
                  ? "bg-slate-800/70 border-blue-900/30 hover:border-blue-600/50 hover:shadow-lg hover:shadow-blue-900/30 backdrop-blur-sm"
                  : "bg-white border-blue-100 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100"
              }`}
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="flex items-start gap-2 mb-2 flex-wrap">
                <h3 className={`font-orbitron font-bold text-[0.78rem] leading-tight ${isDark ? "text-white" : "text-slate-800"}`}>
                  {s.name}
                </h3>
                {s.badge && (
                  <span className="shrink-0 mt-0.5 px-2 py-0.5 rounded text-[0.55rem] font-orbitron font-bold tracking-wider border border-blue-500/40 text-blue-500 bg-blue-500/10">
                    {s.badge}
                  </span>
                )}
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
