"use client";
import { useTheme } from "./ThemeProvider";
import { testimonials } from "../lib/data";

export default function Testimonials() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`relative py-20 px-4 ${isDark ? "bg-slate-950/80" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
            Customer Stories
          </p>
          <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>
            What Our{" "}
            <span className="text-blue-500">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? "bg-slate-800 border-blue-900/30 hover:border-blue-600/40 hover:shadow-lg hover:shadow-blue-900/20"
                  : "bg-blue-50/60 border-blue-100 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className={`text-sm leading-relaxed mb-4 italic ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-orbitron font-bold text-xs">
                  {t.name[0]}
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-800"}`}>{t.name}</div>
                  <div className={`text-xs ${isDark ? "text-slate-500" : "text-slate-400"}`}>{t.vehicle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
