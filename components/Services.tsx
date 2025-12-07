"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const services = [
  {
    title: "Pantalla y vidrio frontal",
    description: "Reemplazo de pantalla rota, vidrio astillado, fallas de brillo o táctil que no responde. Trabajamos con repuestos originales y alternativos premium, siempre aclarando las diferencias para que elijas con información real.",
    image: "/images/servicios/pantalla.jpg",
    alt: "Reparación de pantalla y vidrio frontal de celulares",
  },
  {
    title: "Batería y problemas de carga",
    description: "Cambio de batería cuando dura muy poco, el equipo se apaga solo o no reconoce bien el cargador. También revisamos el conector de carga y te explicamos si conviene reparar o reemplazar.",
    image: "/images/servicios/bateria.jpg",
    alt: "Reparación de batería y problemas de carga",
  },
  {
    title: "Equipos que no encienden",
    description: "Si tu celular no prende, se queda en el logo o se reinicia solo, hacemos una revisión completa para detectar si el problema es de placa, batería, software o algún daño previo mal reparado.",
    image: "/images/servicios/no-enciende.jpg",
    alt: "Diagnóstico y reparación de equipos que no encienden",
  },
  {
    title: "Cámaras, audio y micrófono",
    description: "Solucionamos problemas de cámara (manchas, desenfoque, falla de sensor), parlante bajo, auricular que casi no se escucha o micrófono que no toma bien la voz en llamadas y notas de audio.",
    image: "/images/servicios/camara-audio.jpg",
    alt: "Reparación de cámaras, audio y micrófono",
  },
  {
    title: "Daño por líquido",
    description: "Atendemos casos de equipos mojados por agua, lluvia, pileta, bebidas, etc. Realizamos limpieza interna y evaluación de placa y componentes, siempre siendo claros con las probabilidades de éxito y el riesgo que implica cada intervención.",
    image: "/images/servicios/dano-liquido.jpg",
    alt: "Reparación de equipos con daño por líquido",
  },
  {
    title: "Software, sistema y puesta a punto",
    description: "Restauración del sistema, actualización de software, limpieza de apps que traban el equipo y ayuda con cuentas y configuraciones. Ideal para equipos que están muy lentos, se cuelgan o tienen problemas de espacio.",
    image: "/images/servicios/software.jpg",
    alt: "Reparación de software y puesta a punto del sistema",
  },
];

export default function Services() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener("resize", checkScrollability);
    return () => window.removeEventListener("resize", checkScrollability);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.querySelector(".carousel-card")?.clientWidth || 0;
      const gap = 32; // gap-8 = 2rem = 32px
      const scrollAmount = cardWidth + gap;
      
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="servicios" className="py-10 md:py-20 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-white">
            Servicios
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-2">
            Reparamos tu celular.
          </p>
          <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto">
            Te aconsejamos siempre qué conviene hacer según el estado del equipo, el costo del repuesto y el uso que le das.
          </p>
        </div>

        {/* Desktop: Grid tradicional */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-primary-500/50 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-primary-500/10 overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                  sizes="33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile/Tablet: Carrusel */}
        <div className="lg:hidden relative">
          <div
            ref={scrollContainerRef}
            onScroll={checkScrollability}
            className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {services.map((service, index) => (
              <div
                key={index}
                className="carousel-card flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[45vw] snap-start"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-primary-500/50 transition-all duration-300 overflow-hidden flex flex-col h-full">
                  <div className="relative w-full h-48 md:h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-110"
                      sizes="(max-width: 640px) 85vw, (max-width: 768px) 70vw, 45vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg md:text-xl font-semibold mb-3 text-white">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed flex-1 text-sm md:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controles de navegación */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-900 text-white p-3 rounded-full shadow-lg z-10 transition-all"
              aria-label="Anterior"
            >
              <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-900 text-white p-3 rounded-full shadow-lg z-10 transition-all"
              aria-label="Siguiente"
            >
              <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
