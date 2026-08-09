import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, TouchEvent } from "react";
import ShirtImg from "./ShirtImg";

interface ImageCarouselProps {
  imagens: string[];
  alt: string;
  nome: string;
  onOpen?: (indice: number) => void;
}

export default function ImageCarousel({
  imagens,
  alt,
  nome,
  onOpen,
}: ImageCarouselProps) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const toqueInicial = useRef<number | null>(null);
  const ignorarProximoClique = useRef(false);
  const total = imagens.length;

  function irPara(indice: number): void {
    setIndiceAtual((indice + total) % total);
  }

  function anterior(): void {
    irPara(indiceAtual - 1);
  }

  function proxima(): void {
    irPara(indiceAtual + 1);
  }

  function aoPressionarTecla(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      anterior();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      proxima();
    }

    if ((event.key === "Enter" || event.key === " ") && onOpen) {
      event.preventDefault();
      onOpen(indiceAtual);
    }
  }

  function aoIniciarToque(event: TouchEvent<HTMLDivElement>): void {
    toqueInicial.current = event.touches[0]?.clientX ?? null;
  }

  function aoFinalizarToque(event: TouchEvent<HTMLDivElement>): void {
    if (toqueInicial.current === null) return;

    const toqueFinal = event.changedTouches[0]?.clientX;
    if (toqueFinal === undefined) return;

    const deslocamento = toqueInicial.current - toqueFinal;
    toqueInicial.current = null;

    if (Math.abs(deslocamento) < 45) return;

    ignorarProximoClique.current = true;
    deslocamento > 0 ? proxima() : anterior();

    window.setTimeout(() => {
      ignorarProximoClique.current = false;
    }, 250);
  }

  function pararPropagacao(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation();
  }

  return (
    <div
      className="relative cursor-zoom-in outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
      tabIndex={0}
      role="region"
      aria-label={`Fotos da ${nome}. Clique para ampliar.`}
      onKeyDown={aoPressionarTecla}
      onTouchStart={aoIniciarToque}
      onTouchEnd={aoFinalizarToque}
      onClick={() => {
        if (ignorarProximoClique.current) return;
        onOpen?.(indiceAtual);
      }}
    >
      <ShirtImg
        key={imagens[indiceAtual]}
        src={imagens[indiceAtual]}
        alt={`${alt}. Foto ${indiceAtual + 1} de ${total}. Clique para ampliar.`}
        className="carousel-image w-full aspect-[1/1.05] object-cover transition-transform duration-500 group-hover:scale-[1.025]"
      />

      <span className="absolute bottom-3 left-3 z-3 rounded-full bg-black/65 px-2.5 py-1 text-[0.68rem] font-bold tracking-wide text-white uppercase opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 sm:opacity-100">
        Ampliar foto
      </span>

      {total > 1 && (
        <>
          <span className="absolute top-3 right-3 z-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
            {indiceAtual + 1}/{total}
          </span>

          <button
            type="button"
            onClick={(event) => {
              pararPropagacao(event);
              anterior();
            }}
            aria-label={`Foto anterior da ${nome}`}
            className="absolute left-3 top-1/2 z-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/92 text-2xl leading-none text-ink shadow-card backdrop-blur transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(event) => {
              pararPropagacao(event);
              proxima();
            }}
            aria-label={`Próxima foto da ${nome}`}
            className="absolute right-3 top-1/2 z-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/92 text-2xl leading-none text-ink shadow-card backdrop-blur transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
          >
            ›
          </button>

          <div
            className="absolute inset-x-3 bottom-3 z-3 flex justify-center gap-1.5"
            aria-label="Selecionar foto"
          >
            {imagens.map((imagem, indice) => (
              <button
                key={imagem}
                type="button"
                onClick={(event) => {
                  pararPropagacao(event);
                  irPara(indice);
                }}
                aria-label={`Ver foto ${indice + 1} da ${nome}`}
                aria-current={indice === indiceAtual ? "true" : undefined}
                className={`cursor-pointer h-2 rounded-full shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  indice === indiceAtual
                    ? "w-6 bg-crimson"
                    : "w-2 bg-white/90 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
