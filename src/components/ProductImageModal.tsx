import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, TouchEvent } from "react";
import { createPortal } from "react-dom";
import type { Camisa } from "../types/camisa";
import Btn from "./Btn";
import ShirtImg from "./ShirtImg";
import SpotlightCard from "./SpotlightCard";

interface ProductImageModalProps {
  camisa: Camisa;
  indiceInicial: number;
  onClose: () => void;
}

export default function ProductImageModal({
  camisa,
  indiceInicial,
  onClose,
}: ProductImageModalProps) {
  const [indiceAtual, setIndiceAtual] = useState(indiceInicial);
  const toqueInicial = useRef<number | null>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);
  const total = camisa.imagens.length;
  const tamanhosTexto = camisa.tamanhos?.length
    ? camisa.tamanhos.join(", ")
    : "Sob consulta";

  function irPara(indice: number): void {
    setIndiceAtual((indice + total) % total);
  }

  function anterior(): void {
    irPara(indiceAtual - 1);
  }

  function proxima(): void {
    irPara(indiceAtual + 1);
  }

  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botaoFecharRef.current?.focus();

    function aoPressionarTeclaGlobal(event: globalThis.KeyboardEvent): void {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") anterior();
      if (event.key === "ArrowRight") proxima();
    }

    window.addEventListener("keydown", aoPressionarTeclaGlobal);

    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", aoPressionarTeclaGlobal);
    };
  }, [indiceAtual, onClose]);

  function fecharAoClicarFundo(event: MouseEvent<HTMLDivElement>): void {
    if (event.currentTarget === event.target) onClose();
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

    if (Math.abs(deslocamento) < 50) return;
    deslocamento > 0 ? proxima() : anterior();
  }

  function impedirAtalhosInternos(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.stopPropagation();
    }
  }

  const conteudo = (
    <div
      className="product-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${camisa.id}`}
      onMouseDown={fecharAoClicarFundo}
    >
      <div className="product-modal-panel relative grid max-h-[94dvh] w-full max-w-[1180px] overflow-hidden rounded-3xl bg-[#111] shadow-[0_30px_100px_rgba(0,0,0,.45)] lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,.75fr)]">
        <button
          ref={botaoFecharRef}
          type="button"
          onClick={onClose}
          aria-label={`Fechar detalhes da ${camisa.nome}`}
          className="absolute top-3 right-3 z-30 grid size-11 place-items-center rounded-full bg-black/65 text-2xl text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
        >
          ×
        </button>

        <section className="min-h-0 bg-[#090909]">
          <div
            className="relative flex min-h-[48dvh] items-center justify-center overflow-hidden lg:min-h-[72dvh]"
            onTouchStart={aoIniciarToque}
            onTouchEnd={aoFinalizarToque}
          >
            <ShirtImg
              key={camisa.imagens[indiceAtual]}
              src={camisa.imagens[indiceAtual]}
              alt={`${camisa.alt}. Foto ampliada ${indiceAtual + 1} de ${total}.`}
              eager
              className="modal-main-image max-h-[72dvh] w-full object-contain"
            />

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={anterior}
                  onKeyDown={impedirAtalhosInternos}
                  aria-label={`Foto anterior da ${camisa.nome}`}
                  className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/92 text-3xl leading-none text-ink shadow-lg transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/40 sm:left-5 sm:size-12"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={proxima}
                  onKeyDown={impedirAtalhosInternos}
                  aria-label={`Próxima foto da ${camisa.nome}`}
                  className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/92 text-3xl leading-none text-ink shadow-lg transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/40 sm:right-5 sm:size-12"
                >
                  ›
                </button>
              </>
            )}

            <div className="absolute right-4 bottom-4 rounded-full bg-black/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
              {indiceAtual + 1} / {total}
            </div>
          </div>

          {total > 1 && (
            <div className="modal-thumbnails flex gap-2 overflow-x-auto border-t border-white/10 bg-black/45 p-3 sm:p-4">
              {camisa.imagens.map((imagem, indice) => (
                <button
                  key={imagem}
                  type="button"
                  onClick={() => irPara(indice)}
                  aria-label={`Abrir foto ${indice + 1} da ${camisa.nome}`}
                  aria-current={indice === indiceAtual ? "true" : undefined}
                  className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition sm:size-20 ${
                    indice === indiceAtual
                      ? "border-crimson opacity-100"
                      : "border-transparent opacity-55 hover:opacity-100"
                  }`}
                >
                  <ShirtImg
                    src={imagem}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        <SpotlightCard
          className="modal-details min-h-0 overflow-y-auto bg-[#f7f6f2]"
          spotlightColor="rgba(245, 27, 43, 0.14)"
        >
          <div className="flex min-h-full flex-col p-6 pt-16 sm:p-8 sm:pt-16 lg:p-9 lg:pt-16">
            <div className="mb-4 flex flex-wrap gap-2">
              {camisa.selo && (
                <span className="rounded-full bg-crimson px-3 py-1 text-[0.7rem] font-bold tracking-wider text-white uppercase">
                  {camisa.selo}
                </span>
              )}
              <span className="rounded-full bg-white px-3 py-1 text-[0.7rem] font-bold tracking-wider text-ink shadow-sm uppercase">
                Fotos reais
              </span>
            </div>

            <h2
              id={`modal-title-${camisa.id}`}
              className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-[.95] font-bold uppercase italic"
            >
              {camisa.nome}
            </h2>

            <p className="mt-4 text-[0.98rem] leading-relaxed text-inksoft">
              {camisa.descricao ??
                "Consulte estoque, tamanhos e outros detalhes pelo WhatsApp."}
            </p>

            {camisa.detalhes?.length ? (
              <div className="mt-5 rounded-2xl border border-line bg-white p-4 shadow-sm">
                <p className="text-[0.7rem] font-bold tracking-[0.15em] text-inksoft uppercase">
                  Detalhes do modelo
                </p>
                <ul className="mt-3 space-y-2 text-sm text-inksoft">
                  {camisa.detalhes.map((detalhe) => (
                    <li key={detalhe} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-crimson" />
                      <span>{detalhe}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
                <p className="text-[0.7rem] font-bold tracking-[0.15em] text-inksoft uppercase">
                  Tamanhos
                </p>
                <p className="mt-1 font-display text-xl font-bold uppercase italic">
                  {tamanhosTexto}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
                <p className="text-[0.7rem] font-bold tracking-[0.15em] text-inksoft uppercase">
                  Galeria
                </p>
                <p className="mt-1 font-display text-xl font-bold uppercase italic">
                  {total} {total === 1 ? "foto" : "fotos"}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-ink p-4 text-white">
              <p className="font-display text-lg font-bold uppercase italic">
                Gostou deste modelo?
              </p>
              <p className="mt-1 text-sm text-white/70">
                Consulte disponibilidade e tamanho diretamente com a Kratz Club pelo WhatsApp.
              </p>
            </div>

            <Btn
              full
              className="mt-4"
              msg={`Olá, vim pelo site da Kratz Club e quero mais detalhes, tamanho e disponibilidade da ${camisa.nome}.`}
            >
              Consultar no WhatsApp
            </Btn>

            <p className="mt-5 text-center text-xs text-inksoft">
              Dica: use ← → para trocar as fotos e ESC para fechar.
            </p>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );

  return createPortal(conteudo, document.body);
}
