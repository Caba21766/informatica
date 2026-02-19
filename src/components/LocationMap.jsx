'use client';

export default function LocationMap() {
  return (
    <section className="relative bg-[#020617] py-20 overflow-hidden">

      {/* Glow azul institucional */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 h-[500px] w-[90vw]
                     -translate-x-1/2 rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Card contenedora */}
        <div
          className="relative rounded-3xl overflow-hidden
                     border border-white/10
                     bg-white/5 backdrop-blur"
        >

          {/* Mapa */}
          <div className="relative w-full aspect-[16/9]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.6175528655226!2d-60.43282060000005!3d-26.3388808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94411af86a917ef7%3A0x2877742776456602!2sInstituto%20de%20Ense%C3%B1anza%20en%20Inform%C3%A1tica!5e0!3m2!1ses-419!2sar!4v1766666646581!5m2!1ses-419!2sar"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Tooltip del lugar */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20">
            <div
              className="relative bg-[#020617]/90 text-blue-300 text-sm font-semibold
                         px-4 py-2 rounded-xl shadow-lg
                         border border-blue-400/40"
            >
              Instituto de Enseñanza en Informática
              <span
                className="absolute left-1/2 -bottom-2 -translate-x-1/2
                           w-0 h-0 border-l-8 border-r-8 border-t-8
                           border-l-transparent border-r-transparent
                           border-t-[#020617]/90"
              />
            </div>
          </div>

          {/* Botones */}
          <div className="absolute bottom-5 right-5 z-20 flex flex-col gap-3">

            {/* Abrir en Google Maps */}
            <a
              href="https://www.google.com/maps/place/Instituto+de+Ense%C3%B1anza+en+Inform%C3%A1tica"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl
                         bg-gradient-to-r from-blue-500 to-blue-600
                         hover:from-blue-600 hover:to-blue-700
                         px-5 py-3 text-sm font-semibold tracking-wide
                         text-white
                         shadow-lg shadow-blue-600/30
                         transition text-center"
            >
              Abrir en Google Maps
            </a>

            {/* Cómo llegar */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-26.3388808,-60.4328206"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white/90 hover:bg-white
                         px-5 py-3 text-sm font-semibold tracking-wide
                         text-[#020617]
                         shadow-lg transition text-center"
            >
              Cómo llegar
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}