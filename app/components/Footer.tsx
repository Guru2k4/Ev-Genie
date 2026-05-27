"use client";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";
import { navLinks, brands } from "../lib/data";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className={`border-t px-4 pt-10 pb-6 ${isDark ? "bg-slate-900 border-blue-900/30" : "bg-blue-50/80 border-blue-100"}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image src="/logo.png" alt="EV Genie" width={40} height={40} className="object-contain" style={{ width: "40px", height: "auto" }} />
              <div>
                <div className={`font-orbitron font-bold text-sm tracking-wider ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                  EV GENIE
                </div>
                <div className={`font-orbitron text-[0.5rem] tracking-[0.2em] ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  ENDLESS ENERGY. LIMITLESS FUTURE.
                </div>
              </div>
            </div>
            <p className={`text-xs leading-relaxed max-w-[240px] ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              Tamil Nadu&apos;s trusted electric vehicle service centre. Certified, transparent, and always on time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-orbitron text-[0.65rem] tracking-[0.15em] uppercase mb-4 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`text-xs transition-colors ${isDark ? "text-slate-500 hover:text-blue-400" : "text-slate-400 hover:text-blue-600"}`}
                >
                  {l.label}
                </a>
              ))}
              <a href="#booking" className={`text-xs transition-colors ${isDark ? "text-slate-500 hover:text-blue-400" : "text-slate-400 hover:text-blue-600"}`}>
                Book a Service
              </a>
            </div>
          </div>

          {/* Brands */}
          <div>
            <h4 className={`font-orbitron text-[0.65rem] tracking-[0.15em] uppercase mb-4 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              Brands Serviced
            </h4>
            <div className="flex flex-col gap-2">
              {brands.map((b) => (
                <a
                  key={b.name}
                  href="#brands"
                  className={`text-xs transition-colors ${isDark ? "text-slate-500 hover:text-blue-400" : "text-slate-400 hover:text-blue-600"}`}
                >
                  {b.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t ${isDark ? "border-blue-900/30" : "border-blue-100"}`}>
          <p className={`text-xs ${isDark ? "text-slate-600" : "text-slate-400"}`}>
            © 2025 <span className="text-blue-500">EV Genie</span>. All rights reserved. Udumelpet, Tamil Nadu.
          </p>
          <div className="flex gap-2">
            {["📸", "📘", "💬", "▶️"].map((icon) => (
              <a
                key={icon}
                href="#"
                className={`w-8 h-8 flex items-center justify-center rounded border text-sm transition-all hover:-translate-y-0.5 ${
                  isDark
                    ? "border-blue-900/40 hover:border-blue-600 text-slate-500 hover:text-blue-400"
                    : "border-blue-100 hover:border-blue-400 text-slate-400 hover:text-blue-600"
                }`}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
