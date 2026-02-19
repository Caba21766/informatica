import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Sora } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sora",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Instituto IEI",
  description: "Plataforma educativa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`
          ${sora.variable}
          ${geistMono.variable}
          antialiased
          text-white
          font-[var(--font-sora)]
          bg-[#020617]
        `}
      >
        <div className="relative min-h-screen overflow-hidden">

          {/* ===== BASE PROFUNDA AZUL → NEGRO ===== */}
          <div className="absolute inset-0 -z-10
            bg-[linear-gradient(to_bottom,#020617_0%,#0f172a_35%,#0b1120_70%,#000000_100%)]"
          />

          {/* ===== GLOW SUPERIOR INSTITUCIONAL ===== */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div
              className="absolute -top-48 left-1/2 -translate-x-1/2
                         h-[720px] w-[85vw] rounded-full blur-3xl opacity-55"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(37,99,235,0.45), transparent 70%)",
              }}
            />
          </div>

          {/* ===== GLOW LATERAL VIOLETA ELEGANTE ===== */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-1/3 -left-56 h-[650px] w-[650px]
                            rounded-full bg-indigo-600/20 blur-3xl" />
          </div>

          {/* ===== GLOW INFERIOR AZUL PROFUNDO ===== */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute bottom-0 right-0 h-[750px] w-[750px]
                            rounded-full bg-blue-700/10 blur-3xl" />
          </div>

          {/* ===== VIÑETA CINEMATOGRÁFICA (PROFUNDIDAD) ===== */}
          <div className="absolute inset-0 -z-10
            bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]"
          />

          {/* ===== TEXTURA ULTRA SUTIL ===== */}
          <div
            className="absolute inset-0 -z-10 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(1px 1px at 20px 20px, rgba(255,255,255,0.8) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* ===== CONTENIDO ===== */}
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />

        </div>
      </body>
    </html>
  );
}