"use client";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";
import { brands } from "../lib/data";

export default function Brands() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="brands"
      className={`relative py-20 px-4 ${isDark ? "bg-slate-950/80" : "bg-white/80"}`}
      style={{ isolation: "isolate" }}
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
            Authorised Service
          </p>
          <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>
            Brands We <span className="text-blue-500">Support</span>
          </h2>
          <p className={`max-w-lg mx-auto text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Our certified technicians are trained to service all major electric two-wheeler brands available in India.
          </p>
        </div>

        {/* 6 brands — 3 cols on mobile, 6 cols on lg — perfectly balanced */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 max-w-4xl mx-auto">
          {brands.map((b) => (
            <div
              key={b.name}
              className={`group rounded-xl border p-4 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? "bg-slate-800/80 border-blue-900/30 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-900/40 backdrop-blur-sm"
                  : "bg-white border-blue-100 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-100"
              }`}
            >
              <div className={`w-full h-14 flex items-center justify-center rounded-lg p-2 ${isDark ? "bg-white/10" : "bg-slate-50"}`}>
                <Image
                  src={b.logo}
                  alt={b.name}
                  width={80}
                  height={48}
                  loading="lazy"
                  className="object-contain max-h-10 group-hover:scale-105 transition-transform duration-300"
                  style={{ width: "auto", height: "auto", maxHeight: "40px" }}
                />
              </div>
              <div className={`font-orbitron font-bold text-[0.6rem] text-center tracking-wide leading-tight ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                {b.name}
              </div>
              <div className={`text-[0.58rem] text-center leading-tight ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                {b.models}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
