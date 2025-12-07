"use client";

const steps = [
  {
    number: "01",
    title: "Nos escribís o venís al local",
    description: "Nos contactás por WhatsApp o te acercás a José María Bedoya 546, Córdoba. Nos contás qué equipo tenés (marca y modelo) y qué problema presenta.",
  },
  {
    number: "02",
    title: "Revisamos el equipo",
    description: "Hacemos una revisión inicial para entender bien el estado del celular: pantalla, batería, placa, conectores, humedad previa y reparaciones anteriores si las hubo.",
  },
  {
    number: "03",
    title: "Te explicamos opciones y presupuesto",
    description: "Te contamos con claridad qué se puede hacer y qué no conviene hacer, qué tipo de repuesto se puede usar (original o alternativo premium), cuánto cuesta y cuánto tiempo estimado va a demorar la reparación.",
  },
  {
    number: "04",
    title: "Hacemos la reparación",
    description: "Si aceptás el trabajo, realizamos la reparación en el menor tiempo posible, cuidando cada detalle. Si aparece algo que cambia el presupuesto o el tiempo, te avisamos antes de seguir.",
  },
  {
    number: "05",
    title: "Entrega y garantía",
    description: "Probamos el equipo con vos, te explicamos qué se hizo y cómo cuidarlo. Todos los trabajos cuentan con garantía, y antes de cerrar te recordamos qué cubre y por cuánto tiempo según el tipo de servicio.",
  },
];

export default function HowWeWork() {
  return (
    <section id="como-trabajamos" className="py-10 md:py-20 bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-white">
            Cómo trabajamos
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-2">
            Queremos que sepas qué pasa con tu equipo en cada momento.
          </p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Este es el proceso que seguimos en FM Store para cualquier reparación.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Timeline horizontal */}
          <div className="relative">
            {/* Línea horizontal del timeline - solo visible en desktop */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500"></div>

            {/* Pasos del timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative flex flex-col items-center"
                >
                  {/* Círculo con número */}
                  <div className="relative z-10 mb-4">
                    <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg lg:text-xl shadow-lg border-4 border-slate-800 ring-4 ring-primary-500/20">
                      {step.number}
                    </div>
                    {/* Línea conectora vertical en mobile/tablet */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden absolute left-1/2 top-full w-0.5 h-8 bg-gradient-to-b from-primary-500 to-primary-400 transform -translate-x-1/2"></div>
                    )}
                  </div>

                  {/* Contenido */}
                  <div className="w-full">
                    <div className="bg-slate-900/50 backdrop-blur-sm p-4 md:p-6 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10 transform hover:scale-[1.02] h-full">
                      <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-white text-center lg:text-left">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-sm md:text-base text-center lg:text-left">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
