"use client";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { bookingSteps, brands } from "../lib/data";

export default function Booking() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [form, setForm] = useState({
    brand: "", model: "", name: "", phone: "", location: "", issue: "", date: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.brand)    e.brand    = "Please select a brand";
    if (!form.model)    e.model    = "Please enter vehicle model";
    if (!form.name)     e.name     = "Please enter your name";
    if (!form.phone || form.phone.length < 10) e.phone = "Please enter valid phone number";
    if (!form.location) e.location = "Please enter your location";
    if (!form.issue)    e.issue    = "Please describe the issue";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setSubmitted(true);
  };

  const inputClass = `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors font-rajdhani ${
    isDark
      ? "bg-slate-900 border-blue-900/40 text-white placeholder:text-slate-600 focus:border-blue-500"
      : "bg-blue-50/60 border-blue-100 text-slate-800 placeholder:text-slate-400 focus:border-blue-400"
  }`;

  const labelClass = `block font-orbitron text-[0.65rem] tracking-widest uppercase mb-1 ${isDark ? "text-slate-400" : "text-slate-500"}`;

  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      id="booking"
      className={`relative py-20 px-4 ${isDark ? "bg-slate-900/80" : "bg-blue-50/60"}`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 items-start">
        {/* Left info */}
        <div>
          <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
            Get Started
          </p>
          <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Book a{" "}
            <span className="text-blue-500">Service</span>
          </h2>
          <p className={`text-sm mb-8 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Fill out the form and our team will confirm your slot within 10 minutes. We offer doorstep pickup across Udumelpet.
          </p>

          <div className="space-y-5">
            {bookingSteps.map((s) => (
              <div key={s.num} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-orbitron text-[0.6rem] font-bold text-white shrink-0">
                  {s.num}
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-800"}`}>{s.title}</div>
                  <div className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? "bg-slate-800 border-blue-900/30" : "bg-white border-blue-100 shadow-lg shadow-blue-100/50"}`}>
          <h3 className={`font-orbitron font-bold text-sm mb-6 ${isDark ? "text-white" : "text-slate-800"}`}>
            🗓 Service Booking Form
          </h3>

          {submitted ? (
            <div className="animate-successpop relative overflow-hidden rounded-xl border border-blue-500 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/10 p-8 text-center">
              <div className="animate-pulseglow" />
              <div className="text-5xl mb-3">✅</div>
              <div className={`font-orbitron font-bold text-sm mb-2 ${isDark ? "text-white" : "text-slate-800"}`}>
                Booking Confirmed!
              </div>
              <div className="text-blue-600 text-sm font-medium mb-2">
                Booking received! Our team will call you within 10 minutes to confirm your slot.
              </div>
              <div className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                📞 +91 86800 95000 &nbsp;|&nbsp; 💬 WhatsApp us anytime
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Vehicle Brand</label>
                  <select
                    className={inputClass}
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  >
                    <option value="">Select Brand</option>
                    {brands.map((b) => (
                      <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand}</p>}
                </div>
                <div>
                  <label className={labelClass}>Vehicle Model</label>
                  <input
                    type="text"
                    placeholder="e.g. RV400"
                    className={inputClass}
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                  />
                  {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model}</p>}
                </div>
              </div>

              <div>
                <label className={labelClass}>Your Name</label>
                <input type="text" placeholder="Full Name" className={inputClass}
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className={labelClass}>Mobile Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" className={inputClass} maxLength={15}
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className={labelClass}>Your Location / Address</label>
                <input type="text" placeholder="Street, Area, Udumelpet — Tamil Nadu" className={inputClass}
                  value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>

              <div
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                  isDark ? "border-blue-900/40 text-slate-400 hover:border-blue-500" : "border-blue-100 text-slate-400 hover:border-blue-400"
                }`}
                onClick={() => window.open("https://maps.google.com", "_blank")}
              >
                <span>📍</span>
                <span>Pin your location on map</span>
                <span className="ml-auto text-blue-500 text-xs font-semibold">Open Maps ↗</span>
              </div>

              <div>
                <label className={labelClass}>Issue / Service Required</label>
                <textarea
                  rows={3}
                  placeholder="Describe the issue or service needed…"
                  className={`${inputClass} resize-none`}
                  value={form.issue}
                  onChange={(e) => setForm({ ...form, issue: e.target.value })}
                />
                {errors.issue && <p className="text-red-500 text-xs mt-1">{errors.issue}</p>}
              </div>

              <div>
                <label className={labelClass}>Preferred Date</label>
                <input type="date" min={today} className={inputClass}
                  value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-orbitron text-xs font-bold tracking-widest uppercase rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
              >
                ⚡ CONFIRM BOOKING
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
