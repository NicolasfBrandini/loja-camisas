import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Efeito inspirado no Spotlight Card do React Bits.
 * Mantido localmente para evitar dependências adicionais no projeto.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(245, 27, 43, 0.16)",
}: SpotlightCardProps) {
  const spotlightRef = useRef<HTMLDivElement>(null);

  function atualizarSpotlight(event: MouseEvent<HTMLDivElement>): void {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (!spotlightRef.current) return;

    spotlightRef.current.style.opacity = "1";
    spotlightRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${spotlightColor}, transparent 62%)`;
  }

  function ocultarSpotlight(): void {
    if (!spotlightRef.current) return;
    spotlightRef.current.style.opacity = "0";
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseMove={atualizarSpotlight}
      onMouseLeave={ocultarSpotlight}
    >
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-1">{children}</div>
    </div>
  );
}
