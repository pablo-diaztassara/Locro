"use client";

import { useEffect, useId, useState } from "react";
import {
  buildWhatsAppHref,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/whatsapp";

export interface FloatingContactWidgetProps {
  /** Habilita el menú expandible con la opción de demo del chatbot con IA. */
  showAiDemo?: boolean;
  /** Mensaje inicial precargado al abrir WhatsApp. */
  whatsappMessage?: string;
  /** Callback opcional al seleccionar la demo de IA cuando `showAiDemo` está activo. */
  onOpenAiDemo?: () => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42Zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FloatingContactWidget({
  showAiDemo = false,
  whatsappMessage = DEFAULT_WHATSAPP_MESSAGE,
  onOpenAiDemo,
}: FloatingContactWidgetProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const whatsappHref = buildWhatsAppHref(whatsappMessage);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Modo actual: acceso directo a WhatsApp sin pasos intermedios
  if (!showAiDemo) {
    return (
      <div className="fixed right-5 bottom-5 z-40">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribinos por WhatsApp"
          className="group inline-flex items-center gap-2.5 rounded-full border border-locro-sand/25 bg-locro-surface-dark py-2.5 pr-4 pl-2.5 text-locro-ink-on-dark shadow-[0_10px_28px_-8px_rgba(58,34,18,0.45)] transition-transform duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent focus-visible:ring-offset-2 focus-visible:ring-offset-locro-bg"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-locro-accent text-white transition-colors group-hover:bg-locro-accent-hover">
            <WhatsAppIcon />
          </span>
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[13.5px] font-semibold tracking-[-0.01em]">
              WhatsApp
            </span>
            <span className="hidden font-mono text-[11px] text-locro-maize sm:inline">
              charla directa
            </span>
          </span>
        </a>
      </div>
    );
  }

  // Modo futuro: selector con WhatsApp + demo de asistente IA
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Opciones de contacto { locro. }"
          className="w-[290px] rounded-[18px] border border-locro-sand/20 bg-locro-surface-dark p-4 text-locro-ink-on-dark shadow-[0_16px_36px_-10px_rgba(58,34,18,0.5)]"
        >
          <div className="flex items-center justify-between border-b border-locro-sand/15 pb-3">
            <span className="font-mono text-[12px] text-locro-maize">
              {`{ locro. }`} · contacto
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar panel de contacto"
              className="rounded-md p-1 text-locro-sand/80 transition-colors hover:text-locro-ink-on-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 3L11 11M11 3L3 11"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-[12px] border border-locro-sand/15 bg-locro-bg/10 px-3.5 py-3 text-left transition-colors hover:bg-locro-bg/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-locro-accent text-white">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              <span className="flex flex-col">
                <span className="text-[13.5px] font-semibold">
                  Escribinos por WhatsApp
                </span>
                <span className="font-mono text-[11px] text-locro-sand/80">
                  respuesta en menos de 24h
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenAiDemo?.();
              }}
              className="flex w-full items-center gap-3 rounded-[12px] border border-locro-maize/35 bg-locro-maize/15 px-3.5 py-3 text-left transition-colors hover:bg-locro-maize/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-maize"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-locro-maize text-locro-ink">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L14.2 8.8L20 11L14.2 13.2L12 19L9.8 13.2L4 11L9.8 8.8L12 3Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-[13.5px] font-semibold">
                  Probar asistente IA
                </span>
                <span className="font-mono text-[11px] text-locro-maize">
                  demo interactiva
                </span>
              </span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2.5 rounded-full border border-locro-sand/25 bg-locro-surface-dark py-2.5 pr-4 pl-2.5 text-locro-ink-on-dark shadow-[0_10px_28px_-8px_rgba(58,34,18,0.45)] transition-transform duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent focus-visible:ring-offset-2 focus-visible:ring-offset-locro-bg"
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-locro-accent text-white transition-colors group-hover:bg-locro-accent-hover">
          <WhatsAppIcon />
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[13.5px] font-semibold tracking-[-0.01em]">
            Hablemos
          </span>
          <span className="hidden font-mono text-[11px] text-locro-maize sm:inline">
            WhatsApp · IA
          </span>
        </span>
      </button>
    </div>
  );
}
