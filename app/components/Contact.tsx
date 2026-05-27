"use client";
import { useTheme } from "./ThemeProvider";

const contacts = [
  { icon: "📍", label: "Address",           value: "EV Genie Service Centre\nUdumelpet, Tamil Nadu, India", link: null },
  { icon: "📞", label: "Phone",             value: "+91 86800 95000",             link: "tel:+918680095000" },
  { icon: "✉️", label: "Email",             value: "evgenie.service@gmail.com",   link: "mailto:evgenie.service@gmail.com" },
  { icon: "🕐", label: "Working Hours",     value: "Mon – Sat: 9:00 AM – 7:00 PM\nSunday: Emergency Only", link: null },
  { icon: "💬", label: "WhatsApp",          value: "Chat on WhatsApp ↗",          link: "https://wa.me/918680095000" },
];

export default function Contact() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="contact"
      className={`relative py-20 px-4 ${isDark ? "bg-slate-900/80" : "bg-blue-50/60"}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className={`font-orbitron text-[0.6rem] tracking-[0.4em] uppercase mb-2 ${isDark ? "text-cyan-400" : "text-blue-500"}`}>
            Reach Us
          </p>
          <h2 className={`font-orbitron font-black text-3xl md:text-4xl mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>
            Get in <span className="text-blue-500">Touch</span>
          </h2>
          <p className={`max-w-lg mx-auto text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            We&apos;re available 6 days a week. Drop by, call us, or send a message — we&apos;re happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact cards */}
          <div className="flex flex-col gap-3">
            {contacts.map((c) => (
              <div
                key={c.label}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 hover:-translate-x-1 ${
                  isDark
                    ? "bg-slate-800 border-blue-900/30 hover:border-blue-600/50"
                    : "bg-white border-blue-100 hover:border-blue-300 hover:shadow-md hover:shadow-blue-100"
                }`}
              >
                <span className="text-2xl shrink-0">{c.icon}</span>
                <div>
                  <div className={`font-orbitron text-[0.6rem] tracking-widest uppercase mb-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    {c.label}
                  </div>
                  {c.link ? (
                    <a
                      href={c.link}
                      target={c.link.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <div className={`text-sm whitespace-pre-line ${isDark ? "text-white" : "text-slate-700"}`}>
                      {c.value}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className={`rounded-2xl overflow-hidden border relative min-h-[320px] ${isDark ? "border-blue-900/30" : "border-blue-100"}`}>
            <div className={`absolute top-3 left-3 z-10 px-3 py-1 rounded font-orbitron text-[0.6rem] tracking-wider border ${
              isDark ? "bg-slate-900/90 border-blue-900/40 text-blue-400" : "bg-white/90 border-blue-100 text-blue-600"
            }`}>
              📍 EV GENIE — UDUMELPET
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31489.123456789!2d77.24899999999999!3d10.585300000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9eba35f9a0b9d%3A0xc0b6b748e1d6a5f0!2sUdumalpet%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716000000001"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px", filter: isDark ? "invert(0.88) hue-rotate(180deg)" : "none" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
