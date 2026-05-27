"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { navLinks } from "../lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const pct =
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      setScrollPct(pct);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      {/* Scroll progress */}
      <div
        id="scroll-line"
        style={{ width: `${scrollPct}%` }}
        className="fixed top-[70px] left-0 h-[3px] bg-gradient-to-r from-blue-600 to-blue-400 z-[998] transition-all duration-100"
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-[999] h-[70px] flex items-center justify-between px-4 md:px-8 transition-all duration-300 ${
          scrolled || open
            ? isDark
              ? "bg-slate-950/95 backdrop-blur-md border-b border-blue-900/30"
              : "bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm"
            : isDark
            ? "bg-slate-950/80 backdrop-blur-sm"
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <Image src="/logo.png" alt="EV Genie" width={52} height={52} className="object-contain drop-shadow-[0_0_8px_rgba(26,111,219,0.5)]" style={{ width: "52px", height: "auto" }} />
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-4 py-2 rounded text-sm font-semibold tracking-widest uppercase transition-colors duration-200 font-orbitron ${
                isDark
                  ? "text-slate-400 hover:text-blue-400 hover:bg-blue-900/20"
                  : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest uppercase rounded transition-all duration-200 font-orbitron hover:-translate-y-0.5"
          >
            Book Now
          </a>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className={`p-2 rounded-full transition-colors ${
              isDark ? "text-blue-400 hover:bg-blue-900/30" : "text-blue-600 hover:bg-blue-50"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Hamburger */}
          <button
            className={`md:hidden p-2 rounded transition-colors ${
              isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed top-[70px] left-0 right-0 z-[997] transition-all duration-300 overflow-hidden ${
          open ? "max-h-screen" : "max-h-0"
        } ${isDark ? "bg-slate-950/98 border-b border-blue-900/30" : "bg-white/98 border-b border-blue-100"}`}
      >
        <div className="flex flex-col p-4 gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded text-sm font-semibold tracking-widest uppercase transition-colors font-orbitron ${
                isDark
                  ? "text-slate-400 hover:text-blue-400 hover:bg-blue-900/20"
                  : "text-slate-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-2 px-4 py-3 bg-blue-600 text-white text-center text-xs font-bold tracking-widest uppercase rounded font-orbitron"
          >
            ⚡ Book Now
          </a>
        </div>
      </div>
    </>
  );
}
