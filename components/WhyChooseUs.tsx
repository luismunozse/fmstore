"use client";

import { useRef, useState, useEffect } from "react";

const features = [
  {
    title: "Diagnóstico gratuito y transparente",
    description: "Te mostramos el problema en tu celular antes de reparar. Sin vueltas, sin chamuyo. Te explicamos qué está fallando y por qué, para que sepas exactamente qué se va a hacer.",
  },
  {
    title: "Técnicos certificados y laboratorio equipado",
    description: "Nuestros técnicos tienen certificaciones en las principales marcas. El laboratorio cuenta con todas las herramientas necesarias para reparaciones complejas, desde iPhone hasta equipos Android de alta gama.",
  },
  {
    title: "Presupuesto fijo: el precio que te decimos es el que pagás",
    description: "Sin sorpresas. Te damos un presupuesto claro y ese es el precio final. Si aparece algo nuevo durante la reparación, te avisamos antes de seguir. Transparencia total.",
  },
  {
    title: "Garantía real, no solo palabras",
    description: "Todos los trabajos tienen garantía. Si algo falla dentro del período acordado, lo reparamos gratis. Sin vueltas, sin excusas. Tu tranquilidad es nuestra prioridad.",
  },
  {
    title: "Repuestos originales con factura y garantía de origen",
    description: "Sabés exactamente qué se cambió en tu equipo. Trabajamos con repuestos originales y alternativos premium, siempre con factura y garantía de origen. Te explicamos las diferencias para que elijas con información real.",
  },
  {
    title: "Especialistas en iPhone y equipos complejos",
    description: "Más de 10 años reparando lo que otros rechazan. Especialización en iPhone y equipos complejos que requieren herramientas específicas y experiencia de taller. Si otros te dijeron que no se puede, consultanos.",
  },
];

export default function WhyChooseUs() {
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
    <section id="por-que" className="py-10 md:py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-white">
            Por qué elegir FM Store
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            No queremos ser "uno más" cambiando pantallas.
          </p>
          <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto mt-2">
            Nuestro objetivo es que te vayas sabiendo qué se hizo, por qué se hizo y qué podés esperar de la reparación.
          </p>
        </div>

        {/* Desktop: Grid tradicional */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/30 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-all duration-500 ease-out group overflow-hidden"
            >
              <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-primary-400">
                {feature.title}
              </h3>
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                <div className="overflow-hidden">
                  <p className="text-gray-400 leading-relaxed mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-2 group-hover:translate-y-0 text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>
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
            {features.map((feature, index) => (
              <div
                key={index}
                className="carousel-card flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[45vw] snap-start"
              >
                <div className="bg-slate-800/30 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-slate-700 transition-all duration-300">
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    {feature.description}
                  </p>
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
