'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HeroAlt() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* ===== Imagen de fondo ===== */}
      <Image
        src="/hero/frente1.png"
        alt="Frente del instituto"
        fill
        priority
        className="object-cover brightness-90 contrast-110"
      />

      
      {/* Overlay institucional suave */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/55 to-black/70" />

      {/* ===== Glow institucional ===== */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-48 left-1/2 -translate-x-1/2
                     h-[600px] w-[90vw] rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.45), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-36 text-center">

        {/* ===== Badge ===== */}
        <div className="flex justify-center mb-14">
          <span
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full
                       border border-white/20
                       bg-white/5 backdrop-blur
                       text-white text-xs font-semibold tracking-[0.35em] uppercase"
          >
            <ShieldIcon />
            Institución reconocida
          </span>
        </div>

        {/* ===== Título ===== */}
        <h1
          className="text-4xl sm:text-6xl xl:text-7xl
                    font-extrabold tracking-tight leading-[1.05]
                    bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800
                    bg-clip-text text-transparent"
        >
          Instituto de Enseñanza
          <span className="block mt-3">en Informática</span>
        </h1>

        {/* ===== Subtítulo ===== */}
        <p
          className="mt-12 max-w-4xl mx-auto text-lg sm:text-xl xl:text-2xl
                     text-slate-300 leading-relaxed font-medium"
        >
          Formación tecnológica y desarrollo de competencias digitales con más de{' '}
          <span className="text-white font-semibold">
            30 años de trayectoria institucional
          </span>
          , acompañando a personas, empresas y organizaciones.
        </p>

        {/* ===== Pilares ===== */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-16">

          <Pilar
            icon={<AcademicIcon />}
            title="Formación continua"
            text="Procesos educativos sólidos, actualizados y alineados a la realidad tecnológica actual."
          />

          <Pilar
            icon={<TechIcon />}
            title="Conocimiento aplicado"
            text="Soluciones digitales orientadas a la optimización de procesos y la toma de decisiones."
          />

          <Pilar
            icon={<ExperienceIcon />}
            title="Experiencia institucional"
            text="Más de tres décadas formando profesionales y fortaleciendo el desarrollo productivo."
          />

        </div>

        {/* ===== CTA ===== */}
        <div className="mt-28 flex justify-center">
          <Link
            href="/contacto"
            className="group relative inline-flex items-center gap-4
                       rounded-xl px-14 py-5
                       text-white text-lg font-semibold tracking-wide
                       bg-gradient-to-r from-blue-500 to-blue-600
                       hover:from-blue-600 hover:to-blue-700
                       shadow-lg shadow-blue-600/30
                       transition"
          >
            Contacto institucional
            <ArrowIcon />
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/30 transition" />
          </Link>
        </div>

      </div>
    </section>
  );
}

/* ================= PILAR ================= */

function Pilar({ icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center gap-6">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl
                   bg-blue-500/10 border border-blue-400/30 text-blue-400"
      >
        {icon}
      </div>
      <h4 className="text-xl font-semibold text-white tracking-tight">
        {title}
      </h4>
      <p className="max-w-xs text-base text-slate-300 leading-relaxed font-medium">
        {text}
      </p>
    </div>
  );
}

/* ================= ICONOS ================= */

function ShieldIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 1l6 3v4c0 5-3.5 7.5-6 9-2.5-1.5-6-4-6-9V4l6-3z" />
    </svg>
  );
}

function AcademicIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M17 4l13 6-13 6-13-6 13-6z" />
      <path d="M7 14v7c0 3 20 3 20 0v-7" />
    </svg>
  );
}

function TechIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="5" y="6" width="24" height="16" rx="2" />
      <path d="M12 26h10M17 22v4" />
    </svg>
  );
}

function ExperienceIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="17" cy="17" r="13" />
      <path d="M17 10v7l5 3" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 14l6-6-6-6M13 8H6" />
    </svg>
  );
}