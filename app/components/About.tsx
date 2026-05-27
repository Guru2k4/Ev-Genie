"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";
import { aboutPoints, badges } from "../lib/data";

/* ── fires once when element enters viewport ── */
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── animated counter ── */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useInView(0.3);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 25);
    return () => clearInterval(timer);
  }, [visible, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "EVs Serviced",   target: 2000, suffix: "+" },
  { label: "Brands",         target: 6,    suffix: "+" },
  { label: "Happy Clients",  target: 98,   suffix: "%" },
  { label: "Yrs Experience", target: 5,    suffix: "+" },
];

/* fixed particle layout — no Math.random(), deterministic for SSR */
const PARTICLE_COUNT = 18;
const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  angle: (i / PARTICLE_COUNT) * 360,
  /* deterministic pseudo-variation using index */
  r:    110 + (i % 5) * 7,
  size: 3   + (i % 4) + 1,
  dur:  3   + (i % 4),
  delay: (i % 6) * 0.5,
}));

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { ref: sectionRef, visible } = useInView(0.1);

  /* particles only rendered client-side to avoid hydration mismatch */
  const [clientReady, setClientReady] = useState(false);
  useEffect(() => { setClientReady(true); }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-24 px-4 overflow-hidden ${isDark ? "bg-slate-900" : "bg-blue-50/60"}`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* ── LEFT: animated visual ── */}
        <div className="flex items-center justify-center">
          <div className="relative w-72 h-72 flex items-center justify-center">

            {/* outer glow */}
            <div
              className="absolute inset-0 rounded-full transition-opacity duration-1000"
              style={{
                background: isDark
                  ? "radial-gradient(circle, rgba(26,111,219,0.18) 0%, transparent 70%)"
                  : "radial-gradient(circle, rgba(26,111,219,0.12) 0%, transparent 70%)",
                opacity: visible ? 1 : 0,
              }}
            />

            {/* Ring 1 */}
            <div
              className="absolute rounded-full border-2 border-dashed animate-spin"
              style={{
                inset: 0,
                borderColor: isDark ? "rgba(26,111,219,0.35)" : "rgba(26,111,219,0.25)",
                animationDuration: "22s",
              }}
            >
              <div className="absolute w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_4px_rgba(26,111,219,0.6)]"
                style={{ top: "-6px", left: "50%", transform: "translateX(-50%)" }} />
            </div>

            {/* Ring 2 */}
            <div
              className="absolute rounded-full border border-dashed animate-spin"
              style={{
                inset: "28px",
                borderColor: isDark ? "rgba(0,212,255,0.3)" : "rgba(26,111,219,0.2)",
                animationDuration: "16s",
                animationDirection: "reverse",
              }}
            >
              <div className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_3px_rgba(0,212,255,0.7)]"
                style={{ bottom: "-4px", left: "50%", transform: "translateX(-50%)" }} />
            </div>

            {/* Ring 3 */}
            <div
              className="absolute rounded-full border animate-spin"
              style={{
                inset: "56px",
                borderColor: isDark ? "rgba(77,163,255,0.2)" : "rgba(26,111,219,0.15)",
                animationDuration: "10s",
              }}
            />

            {/* Particles — client-only, avoids hydration mismatch */}
            {clientReady && particles.map((p) => {
              const rad = (p.angle * Math.PI) / 180;
              const x = Math.cos(rad) * p.r;
              const y = Math.sin(rad) * p.r;
              return (
                <div
                  key={p.id}
                  className="absolute rounded-full"
                  style={{
                    width: p.size,
                    height: p.size,
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: "translate(-50%, -50%)",
                    background: isDark ? "rgba(77,163,255,0.8)" : "rgba(26,111,219,0.6)",
                    boxShadow: isDark
                      ? "0 0 6px 2px rgba(77,163,255,0.5)"
                      : "0 0 6px 2px rgba(26,111,219,0.3)",
                    animation: visible
                      ? `particleFloat ${p.dur}s ${p.delay}s ease-in-out infinite`
                      : "none",
                    opacity: visible ? undefined : 0,
                  }}
                />
              );
            })}

            {/* Centre logo with pulse rings */}
            <div className="relative z-10 flex items-center justify-center">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="absolute rounded-full border border-blue-500/30"
                  style={{
                    width:  80 + n * 22,
                    height: 80 + n * 22,
                    animation: visible ? `pulseRing 2.4s ${n * 0.6}s ease-out infinite` : "none",
                  }}
                />
              ))}
              <div
                className="relative z-10 transition-all duration-1000"
                style={{
                  opacity:   visible ? 1 : 0,
                  transform: visible ? "scale(1)" : "scale(0.6)",
                }}
              >
                <Image
                  src="/logo.png"
                  alt="EV Genie"
                  width={110}
                  height={110}
                  className="object-contain drop-shadow-[0_0_28px_rgba(26,111,219,0.7)] animate-float"
                  style={{ width: "110px", height: "auto" }}
                />
              </div>
            </div>

            {/* Corner stat badges */}
            {[
              { label: "ISO",  sub: "Certified", pos: "top-0 left-0" },
              { label: "OEM",  sub: "Trained",   pos: "top-0 right-0" },
              { label: "100%", sub: "Warranty",  pos: "bottom-0 left-0" },
              { label: "5★",   sub: "Rated",     pos: "bottom-0 right-0" },
            ].map((b, i) => (
              <div
                key={b.label}
                className={`absolute ${b.pos} flex flex-col items-center justify-center w-14 h-14 rounded-xl border shadow-lg transition-all duration-700 ${
                  isDark
                    ? "bg-slate-800 border-blue-700/40 text-blue-400"
                    : "bg-white border-blue-200 text-blue-600"
                }`}
                style={{
                  opacity:   visible ? 1 : 0,
                  transform: visible ? "scale(1)" : "scale(0.5)",
                  transitionDelay: `${i * 150 + 400}ms`,
                }}
              >
                <span className="font-orbitron font-black text-[0.7rem]">{b.label}</span>
                <span className={`text-[0.5rem] font-semibold tracking-wide ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  {b.sub}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: text content ── */}
        <div>
          <div className="transition-all duration-700"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)" }}>
            <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
              Our Story
            </p>
            <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-4 leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              About <span className="text-blue-500">EV Genie</span>
            </h2>
          </div>

          <div className="transition-all duration-700 delay-100"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)" }}>
            <p className={`text-sm leading-relaxed mb-3 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              EV Genie was founded with a single mission: to make electric vehicle ownership effortless in Tamil Nadu. As EVs became mainstream, we became the go-to specialist workshop for EV owners who demand quality, transparency, and speed.
            </p>
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              Our team of certified EV technicians brings deep expertise across battery systems, motor electronics, and smart software — backed by the latest diagnostic equipment.
            </p>
          </div>

          {/* Stat counters */}
          <div className="grid grid-cols-4 gap-3 mb-6 transition-all duration-700 delay-200"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)" }}>
            {stats.map((s) => (
              <div key={s.label} className={`rounded-xl p-3 text-center border ${
                isDark ? "bg-slate-800 border-blue-900/30" : "bg-white border-blue-100 shadow-sm"
              }`}>
                <div className="font-orbitron font-black text-lg text-blue-500">
                  <Counter target={s.target} suffix={s.suffix} />
                </div>
                <div className={`text-[0.58rem] tracking-wide font-semibold mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Points list */}
          <ul className="space-y-2 mb-6">
            {aboutPoints.map((p, i) => (
              <li key={p} className="flex items-start gap-2 transition-all duration-500"
                style={{
                  opacity:   visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-20px)",
                  transitionDelay: `${300 + i * 80}ms`,
                }}>
                <span className="text-blue-500 mt-0.5 shrink-0 animate-pulse">▸</span>
                <span className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>{p}</span>
              </li>
            ))}
          </ul>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            {badges.map((badge, i) => (
              <span key={badge}
                className={`px-3 py-1.5 rounded-lg font-orbitron text-[0.62rem] tracking-wider border transition-all duration-500 hover:scale-105 cursor-default ${
                  isDark
                    ? "bg-blue-900/20 border-blue-700/40 text-blue-400 hover:bg-blue-900/40"
                    : "bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100"
                }`}
                style={{
                  opacity:   visible ? 1 : 0,
                  transform: visible ? "scale(1)" : "scale(0.8)",
                  transitionDelay: `${700 + i * 100}ms`,
                }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes particleFloat {
          0%, 100% { opacity: 0.15; transform: translate(-50%, -50%) scale(1); }
          50%       { opacity: 0.9;  transform: translate(-50%, -50%) scale(1.6); }
        }
        @keyframes pulseRing {
          0%   { transform: scale(0.85); opacity: 0.8; }
          100% { transform: scale(1.6);  opacity: 0; }
        }
      `}</style>
    </section>
  );
}