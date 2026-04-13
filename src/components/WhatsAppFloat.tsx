// WhatsAppFloat.tsx — Hydrated client:idle
// Rendered as a static shell by Astro at build time, hydrated only when browser is idle.
// This ensures zero penalty on FCP/LCP — the interactive JS loads after paint.

import { useState, useEffect } from "react";

interface Props {
  whatsapp: string;
  mensaje?: string;
}

const WA_SVG = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const CLOSE_SVG = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export default function WhatsAppFloat({
  whatsapp,
  mensaje = "¡Hola POINT! Me gustaría realizar un pedido para Take Away...",
}: Props) {
  const [visible, setVisible] = useState(false); // button entrance
  const [expanded, setExpanded] = useState(false); // tooltip expanded
  const [pulse, setPulse] = useState(false); // attention pulse after 4s

  const waUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;

  // Reveal button after a short delay for a polished entrance
  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 800);
    // Pulse once to attract attention
    const t2 = setTimeout(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 2000);
    }, 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3"
      style={{
        transform: visible ? "translateY(0)" : "translateY(20px)",
        opacity: visible ? 1 : 0,
        transition:
          "transform 0.4s cubic-bezier(.34,1.56,.64,1), opacity 0.4s ease",
      }}
      aria-label="Contacto por WhatsApp"
    >
      {/* Tooltip / expanded panel */}
      {expanded && (
        <div
          className="mb-1 mr-1 p-4 rounded-2xl shadow-2xl max-w-[220px] text-right"
          style={{
            background: "rgba(26,26,26,0.97)",
            border: "1px solid rgba(42,42,42,0.8)",
            backdropFilter: "blur(12px)",
            animation: "fadeUp 0.25s ease-out both",
          }}
          role="tooltip"
        >
          <p
            className="font-display font-bold text-sm"
            style={{ color: "#F0EDE6" }}
          >
            ¿Hacemos un pedido?
          </p>
          <p className="font-body text-xs mt-1" style={{ color: "#888" }}>
            Take Away · Todos los días
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl
                       text-sm font-semibold transition-all active:scale-95"
            style={{
              background: "rgba(37,211,102,0.15)",
              color: "#4ade80",
              border: "1px solid rgba(37,211,102,0.3)",
              fontFamily: "Barlow, sans-serif",
            }}
            aria-label="Abrir WhatsApp para hacer un pedido de Take Away"
          >
            {WA_SVG}
            Pedir ahora
          </a>
        </div>
      )}

      {/* Main FAB button */}
      <div className="relative">
        {/* Pulse ring */}
        {pulse && (
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background: "#25D366",
              animation: "pingOnce 1.5s ease-out both",
              opacity: 0,
            }}
            aria-hidden="true"
          />
        )}

        <button
          onClick={() => setExpanded((v) => !v)}
          className="relative w-14 h-14 rounded-full flex items-center justify-center
                     shadow-xl transition-all duration-200 active:scale-90"
          style={{
            background: expanded ? "#1a1a1a" : "#25D366",
            color: expanded ? "#4ade80" : "#fff",
            border: expanded ? "1px solid rgba(37,211,102,0.35)" : "none",
            boxShadow: "0 8px 32px rgba(37,211,102,0.35)",
            transform: expanded ? "rotate(0deg)" : "rotate(0deg)",
          }}
          aria-label={
            expanded
              ? "Cerrar menú de WhatsApp"
              : "Abrir WhatsApp para hacer un pedido"
          }
          aria-expanded={expanded}
          aria-haspopup="true"
        >
          <span
            style={{
              display: "flex",
              transition: "transform 0.2s ease, opacity 0.15s ease",
              transform: expanded
                ? "rotate(90deg) scale(0.9)"
                : "rotate(0deg) scale(1)",
            }}
          >
            {expanded ? CLOSE_SVG : WA_SVG}
          </span>
        </button>
      </div>

      {/* Keyframe styles injected inline for portability */}
      <style>{`
        @keyframes pingOnce {
          0%   { transform: scale(1);   opacity: 0.5; }
          80%  { transform: scale(1.9); opacity: 0; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
