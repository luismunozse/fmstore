"use client";

import { useState, useEffect } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    deviceType: "",
    problem: "",
    model: "",
    description: "",
    name: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const deviceTypes = [
    { value: "iphone", label: "iPhone" },
    { value: "samsung", label: "Samsung" },
    { value: "motorola", label: "Motorola" },
    { value: "xiaomi", label: "Xiaomi" },
    { value: "otro", label: "Otro" },
  ];

  const problems = [
    { value: "pantalla", label: "Pantalla rota o vidrio astillado" },
    { value: "bateria", label: "Batería (no carga, dura poco)" },
    { value: "no-enciende", label: "No enciende o se reinicia" },
    { value: "camara", label: "Cámara o audio" },
    { value: "liquido", label: "Daño por líquido" },
    { value: "software", label: "Software o sistema lento" },
    { value: "otro", label: "Otro problema" },
  ];

  // Calcular progreso del formulario
  useEffect(() => {
    const requiredFields = ["deviceType", "problem"];
    const filledRequired = requiredFields.filter((field) => formData[field as keyof typeof formData]).length;
    const optionalFields = ["model", "description", "name", "phone"];
    const filledOptional = optionalFields.filter((field) => formData[field as keyof typeof formData]).length;
    
    const totalProgress = (filledRequired / requiredFields.length) * 70 + (filledOptional / optionalFields.length) * 30;
    setProgress(Math.min(100, totalProgress));
  }, [formData]);

  // Validación en tiempo real
  const validateField = (name: string, value: string) => {
    const newErrors: Record<string, string> = { ...errors };
    
    if (name === "phone" && value) {
      const phoneRegex = /^[0-9\s\-\(\)]+$/;
      if (!phoneRegex.test(value)) {
        newErrors.phone = "Formato de teléfono inválido";
      } else {
        delete newErrors.phone;
      }
    }
    
    if (name === "name" && value) {
      if (value.length < 2) {
        newErrors.name = "El nombre debe tener al menos 2 caracteres";
      } else {
        delete newErrors.name;
      }
    }
    
    setErrors(newErrors);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Validar en tiempo real
    validateField(name, value);
  };

  const generateWhatsAppMessage = () => {
    let message = "Hola, vi la web de FM Store y quiero consultar por una reparación.\n\n";
    
    if (formData.name) {
      message += `Mi nombre: ${formData.name}\n`;
    }
    
    if (formData.deviceType) {
      const deviceLabel = deviceTypes.find((d) => d.value === formData.deviceType)?.label || formData.deviceType;
      message += `Dispositivo: ${deviceLabel}`;
      if (formData.model) {
        message += ` ${formData.model}`;
      }
      message += "\n";
    }
    
    if (formData.problem) {
      const problemLabel = problems.find((p) => p.value === formData.problem)?.label || formData.problem;
      message += `Problema: ${problemLabel}\n`;
    }
    
    if (formData.description) {
      message += `\nDescripción adicional:\n${formData.description}\n`;
    }
    
    if (formData.phone) {
      message += `\nMi teléfono: ${formData.phone}`;
    }
    
    message += "\n\n¿Podrían darme un presupuesto aproximado?";
    
    return encodeURIComponent(message);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid || Object.keys(errors).length > 0) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simular pequeño delay para mejor UX
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const whatsappUrl = `https://wa.me/5493512181280?text=${generateWhatsAppMessage()}`;
    window.open(whatsappUrl, "_blank");
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Resetear formulario después de 3 segundos
    setTimeout(() => {
      setFormData({
        deviceType: "",
        problem: "",
        model: "",
        description: "",
        name: "",
        phone: "",
      });
      setShowSuccess(false);
      setProgress(0);
    }, 3000);
  };

  const isFormValid = formData.deviceType && formData.problem;

  const mapAddress = encodeURIComponent("José María Bedoya 546, Córdoba, Argentina");
  const mapApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  return (
    <section id="contacto" className="py-10 md:py-20 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-white">
            Cotiza tu reparación
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
            Completá el formulario y te enviamos un presupuesto aproximado por WhatsApp.
          </p>
          <p className="text-sm md:text-base lg:text-lg text-gray-500 max-w-2xl mx-auto mt-2">
            El presupuesto final se confirma después de revisar tu equipo en el local.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Cotizador */}
          <div>
            <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-slate-700 h-full">
            {/* Indicador de progreso */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Progreso del formulario</span>
                <span className="text-sm font-semibold text-primary-400">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Mensaje de éxito */}
            {showSuccess && (
              <div className="mb-6 p-4 bg-primary-500/20 border border-primary-500/50 rounded-lg flex items-center gap-3 animate-fade-in">
                <svg className="w-6 h-6 text-primary-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-primary-300">
                  ¡Formulario enviado! Se abrió WhatsApp con tu consulta.
                </p>
              </div>
            )}

            <div className="space-y-6">
              {/* Tipo de dispositivo */}
              <div>
                <label htmlFor="deviceType" className="block text-sm font-medium text-gray-300 mb-2">
                  Tipo de dispositivo <span className="text-primary-400">*</span>
                </label>
                <select
                  id="deviceType"
                  name="deviceType"
                  value={formData.deviceType}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    formData.deviceType ? "border-primary-500/50" : "border-slate-700"
                  }`}
                >
                  <option value="">Seleccioná una opción</option>
                  {deviceTypes.map((device) => (
                    <option key={device.value} value={device.value}>
                      {device.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Modelo */}
              <div>
                <label htmlFor="model" className="block text-sm font-medium text-gray-300 mb-2">
                  Modelo (opcional)
                </label>
                <input
                  type="text"
                  id="model"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Ej: iPhone 13, Galaxy S21, Moto G60..."
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Problema */}
              <div>
                <label htmlFor="problem" className="block text-sm font-medium text-gray-300 mb-2">
                  ¿Qué problema tiene tu equipo? <span className="text-primary-400">*</span>
                </label>
                <select
                  id="problem"
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    formData.problem ? "border-primary-500/50" : "border-slate-700"
                  }`}
                >
                  <option value="">Seleccioná una opción</option>
                  {problems.map((problem) => (
                    <option key={problem.value} value={problem.value}>
                      {problem.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Descripción adicional */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                  Descripción adicional (opcional)
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Contanos más detalles sobre el problema, cuándo empezó, si ya intentaste algo, etc..."
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Nombre y teléfono */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Tu nombre (opcional)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.name ? "border-red-500/50" : formData.name ? "border-primary-500/50" : "border-slate-700"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Tu teléfono (opcional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="351 123-4567"
                    inputMode="tel"
                    className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                      errors.phone ? "border-red-500/50" : formData.phone ? "border-primary-500/50" : "border-slate-700"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Botón de envío */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting || Object.keys(errors).length > 0}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 transform ${
                    isFormValid && !isSubmitting && Object.keys(errors).length === 0
                      ? "bg-primary-600 hover:bg-primary-700 hover:scale-105 shadow-lg hover:shadow-primary-500/50 cursor-pointer"
                      : "bg-slate-700 text-gray-500 cursor-not-allowed"
                  } flex items-center justify-center gap-2`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      Enviar cotización por WhatsApp
                    </>
                  )}
                </button>
              </div>

              {/* Nota informativa */}
              <div className="bg-primary-500/10 border border-primary-500/20 rounded-lg p-4">
                <p className="text-sm text-gray-300">
                  <span className="text-primary-400 font-semibold">Importante:</span> Este es un presupuesto aproximado. 
                  El precio final se confirma después de revisar tu equipo en el local. 
                  Podés traer tu celular a <span className="text-primary-400 font-semibold">José María Bedoya 546, Córdoba</span> o consultarnos antes por WhatsApp.
                </p>
              </div>
            </div>
          </form>
          </div>

          {/* Mapa de Google Maps */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden h-full min-h-[500px] md:min-h-[600px]">
            {mapApiKey ? (
              <iframe
                width="100%"
                height="100%"
                className="w-full h-full min-h-[500px] md:min-h-[600px]"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=${mapApiKey}&q=${mapAddress}&zoom=15`}
              ></iframe>
            ) : (
              <iframe
                width="100%"
                height="100%"
                className="w-full h-full min-h-[500px] md:min-h-[600px]"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${mapAddress}&output=embed`}
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
