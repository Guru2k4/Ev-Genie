"use client";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";
import { stats } from "../lib/data";

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="home"
      className={`relative z-10 min-h-screen flex items-center justify-center overflow-hidden pt-[70px] px-4 ${
        isDark ? "bg-slate-950" : "bg-white"
      }`}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(26,111,219,0.18) 0%, transparent 70%)"
            : "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(26,111,219,0.10) 0%, transparent 70%)",
        }}
      />
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.07] pointer-events-none" />

      {/* Fixed bg logo watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <Image
          src="/logo.png"
          alt=""
          width={600}
          height={600}
          className="opacity-[0.04] blur-md select-none"
          aria-hidden
          style={{ width: "auto", height: "auto" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Logo - LCP element, eager load */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="EV Genie"
            width={130}
            height={130}
            loading="eager"
            priority
            className="animate-float drop-shadow-[0_0_30px_rgba(26,111,219,0.6)] object-contain"
            style={{ width: "130px", height: "auto" }}
          />
        </div>

        <p className={`font-orbitron text-[0.65rem] tracking-[0.35em] uppercase mb-3 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
          Tamil Nadu&apos;s Premier EV Service Centre
        </p>

        <h1 className="font-orbitron font-black text-5xl md:text-7xl leading-tight mb-2">
          <span className="text-blue-500">EV</span>{" "}
          <span className={isDark ? "text-white" : "text-slate-900"}>GENIE</span>
        </h1>

        <p className={`font-orbitron text-[0.75rem] tracking-[0.3em] uppercase mb-4 ${isDark ? "text-slate-400" : "text-blue-500 opacity-70"}`}>
          Endless Energy. Limitless Future.
        </p>

        <p className={`text-base max-w-lg mx-auto mb-8 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          Expert electric vehicle service, diagnostics, and maintenance for all leading EV brands. Keeping you charged, safe, and road-ready.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a
            href="#booking"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-orbitron text-xs font-bold tracking-widest uppercase rounded transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30"
          >
            ⚡ Book a Service
          </a>
          <a
            href="#services"
            className={`px-8 py-3 border font-orbitron text-xs font-bold tracking-widest uppercase rounded transition-all duration-200 hover:-translate-y-1 ${
              isDark
                ? "border-blue-400 text-blue-400 hover:bg-blue-900/20"
                : "border-blue-600 text-blue-600 hover:bg-blue-50"
            }`}
          >
            Explore Services
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-orbitron font-black text-2xl text-blue-500">{s.num}</div>
              <div className={`text-[0.65rem] tracking-widest uppercase ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
