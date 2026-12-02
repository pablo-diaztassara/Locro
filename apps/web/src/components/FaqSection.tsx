"use client";

import { useEffect, useId, useRef, useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    question: "¿Tengo que cambiar mi sistema actual o planillas para empezar?",
    answer:
      "No. Trabajamos sobre lo que ya usás hoy —planillas, WhatsApp, mail, tienda o sistema de gestión— y conectamos lo que hace falta sin frenar tu operación.",
  },
  {
    question: "¿Esto reemplaza a mi equipo?",
    answer:
      "No. La idea es sacarle de encima la carga repetitiva —copiar datos, responder siempre lo mismo o armar reportes a mano— para que tu gente dedique ese tiempo a vender, atender mejor y resolver lo que importa.",
  },
  {
    question:
      "¿Si usamos IA para responder o cotizar, no va a inventar cosas o confundir a mis clientes?",
    answer:
      "Diseñamos la IA con reglas claras, información real de tu negocio y límites bien definidos. Si una consulta requiere criterio humano o no está clara, deriva a tu equipo en vez de adivinar.",
  },
  {
    question: "¿Cuánto tiempo le va a demandar a mi equipo durante el armado?",
    answer:
      "Pedimos lo justo y necesario al principio para entender cómo trabajás hoy. Después avanzamos nosotros y coordinamos validaciones cortas para no sacarle horas clave a tu operación.",
  },
  {
    question:
      "¿Cómo podemos empezar de a poco sin comprometer un presupuesto grande de entrada?",
    answer:
      "Arrancamos con una charla inicial sin cargo y definimos juntos una primera etapa acotada, con alcance claro y foco en resolver un cuello de botella concreto. Recién cuando ves resultados decidís cómo seguir.",
  },
  {
    question:
      "¿Qué costos externos pueden existir y qué pasa si quiero sumar cambios después?",
    answer:
      "Antes de arrancar te detallamos si hace falta algún servicio de terceros —como mensajería, hosting o modelos de IA— y estimamos ese costo mensual sin sorpresas. Después podés sumar mejoras, nuevos procesos o acompañamiento continuo a medida que crece tu negocio.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionHeadingId = useId();
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    panelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const handleBeforeMatch = () => {
        setOpenIndex(index);
      };
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch)
      );
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="preguntas"
      aria-labelledby={sectionHeadingId}
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[13px] font-medium text-locro-accent">
            {"// 05 preguntas frecuentes"}
          </p>
          <h2
            id={sectionHeadingId}
            className="mt-3 font-display text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-locro-ink sm:text-[36px]"
          >
            Lo que más nos preguntan antes de empezar
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-locro-ink-muted">
            Respuestas directas sobre cómo trabajamos, modalidades y alcance. Si
            te queda alguna duda puntual, la vemos en la charla inicial.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="bento-card overflow-hidden">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                    className="flex w-full cursor-pointer items-center gap-3.5 px-6 py-5 text-left transition-colors hover:bg-locro-bg/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-locro-accent sm:px-7"
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-locro-border bg-locro-bg text-locro-accent motion-safe:transition-transform motion-safe:duration-200 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="font-display text-[17px] leading-[1.35] font-semibold tracking-[-0.01em] text-locro-ink sm:text-[18px]">
                      {item.question}
                    </span>
                  </button>
                </h3>

                <div
                  ref={(el) => {
                    panelRefs.current[index] = el;
                  }}
                  hidden={
                    isOpen ? undefined : ("until-found" as unknown as boolean)
                  }
                >
                  <div className="border-t border-locro-border/70 px-6 pt-4 pb-5 pl-[62px] sm:px-7 sm:pl-[66px]">
                    <p className="text-[15px] leading-[1.65] text-locro-ink-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
