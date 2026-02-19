import Image from "next/image";

export const metadata = {
  title: "Nosotros | Instituto IEI",
  description:
    "Historia, trayectoria y compromiso del Instituto de Enseñanza en Informática",
};

export default function NosotrosPage() {
  return (
    <section className="relative min-h-screen py-28 bg-transparent">
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Card principal */}
        <div
          className="relative rounded-3xl bg-white/5 backdrop-blur
                     border border-white/10 px-6 sm:px-10 py-10 sm:py-16"
        >
          {/* HEADER */}
          <div className="flex flex-col items-center mb-10">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              {/* Logo */}
              <div
                className="flex h-20 w-20 items-center justify-center
                           rounded-2xl bg-blue-500/10
                           border border-blue-400/30"
              >
                <Image
                  src="/logo1.png"
                  alt="Instituto IEI"
                  width={100}
                  height={100}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Título */}
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide text-blue-300">
                UNA HISTORIA DE COMPROMISO Y EXCELENCIA
              </h1>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-300 text-center">
              Trayectoria + Experiencia ={" "}
              <span className="text-white font-semibold">COMPROMISO</span>
            </p>
          </div>

          {/* TEXTO */}
          <div
            className="text-sm sm:text-base text-slate-300
                       leading-relaxed space-y-6 text-justify"
          >
            <p>
              Inicia sus actividades el <strong>6 de junio de 1996</strong> en
              la modalidad presencial en la ciudad de Tres Isletas, provincia
              del Chaco...
            </p>

            <p>Esta idea fue creada a partir de la iniciativa privada...</p>

            <p>
              Asimismo, mantiene convenios con institutos de nivel terciario...
            </p>

            <p>
              Además, se han establecido convenios con el <strong>IED</strong>
              ...
            </p>
          </div>

          {/* BLOQUES */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Visión Institucional
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Consolidarnos como una institución educativa...
              </p>
            </div>

            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Valores que nos definen
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Compromiso con la calidad educativa...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}