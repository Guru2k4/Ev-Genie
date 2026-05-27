import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EV Genie – Electric Vehicle Service Centre | Udumelpet, Tamil Nadu",
  description:
    "EV Genie is Tamil Nadu's premier electric vehicle service centre in Udumelpet. Expert EV servicing for Bajaj Chetak, Hero Vida, Ampere, Gaura, Okinawa, Revolt and Pure EV. Book your service today.",
  keywords: "EV service, electric vehicle service, Udumelpet, Tamil Nadu, Bajaj Chetak, Hero Vida, Ampere, Gaura, Okinawa, Revolt, Pure EV, EV repair",
  openGraph: {
    title: "EV Genie – Endless Energy. Limitless Future.",
    description: "Tamil Nadu's premier EV service centre. Expert electric vehicle service in Udumelpet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-slate-800 font-rajdhani antialiased">
        {children}
      </body>
    </html>
  );
}
