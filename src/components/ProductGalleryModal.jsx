import { useEffect, useRef, useState } from "react";
import { galleryAlt } from "../data/products.js";
import Btn from "./Btn.jsx";

/* Modal de galeria do produto.
   Acessibilidade: role=dialog, focus trap, Esc fecha, setas navegam,
   rolagem do fundo bloqueada, foco devolvido ao fechar.
   Mobile: navegação por gesto horizontal (touch). */
export default function ProductGalleryModal({ produto, onClose }) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const total = produto.galeria.length;
  const foto = produto.galeria[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  /* Bloqueio de rolagem + devolução de foco */
  useEffect(() => {
    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousActive?.focus?.();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
    } else if (e.key === "ArrowLeft") {
      prev();
    } else if (e.key === "ArrowRight") {
      next();
    } else if (e.key === "Tab") {
      /* Focus trap simples: mantém o Tab dentro do modal */
      const focusables = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href]'
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(delta) > 40) (delta > 0 ? prev : next)();
    touchX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-200 flex items-center justify-center p-3 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-ink/85 backdrop-blur-sm" aria-hidden="true" onMouseDown={onClose} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Fotos da ${produto.nome}`}
        onKeyDown={onKeyDown}
        className="relative z-10 flex flex-col w-full max-w-3xl max-h-[94dvh] bg-white rounded-2xl overflow-hidden shadow-pop"
      >
        {/* Cabeçalho */}
        <header className="flex items-start justify-between gap-3 px-4 sm:px-6 pt-4 pb-2">
          <div>
            <h3 className="font-display italic font-bold uppercase text-xl sm:text-2xl leading-tight">
              {produto.nome}
            </h3>
            <p className="text-inksoft text-sm">
              {[produto.time, produto.ano, produto.cor].filter(Boolean).join(" · ")} · Fotos reais
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-paper hover:bg-line transition-colors cursor-pointer text-2xl leading-none focus-visible:outline-2 focus-visible:outline-crimson"
          >
            ×
          </button>
        </header>

        {/* Imagem principal */}
        <div
          className="relative bg-[#efeeea] select-none"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            key={index}
            src={foto.srcLg}
            width={foto.lgW}
            height={foto.lgH}
            alt={galleryAlt(produto, index)}
            className="w-full max-h-[52dvh] sm:max-h-[56dvh] object-contain"
            decoding="async"
          />

          <button
            type="button"
            onClick={prev}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/90 shadow-card hover:bg-white cursor-pointer text-xl focus-visible:outline-2 focus-visible:outline-crimson"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próxima foto"
            className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/90 shadow-card hover:bg-white cursor-pointer text-xl focus-visible:outline-2 focus-visible:outline-crimson"
          >
            ›
          </button>

          <span
            aria-live="polite"
            className="absolute bottom-2 right-3 text-xs font-bold px-2.5 py-1 rounded-full bg-ink/80 text-white"
          >
            {index + 1} / {total}
          </span>
        </div>

        {/* Miniaturas */}
        <div className="flex gap-2 overflow-x-auto px-4 sm:px-6 py-3 bg-paper" role="group" aria-label="Miniaturas da galeria">
          {produto.galeria.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver foto ${i + 1} de ${total}`}
              aria-current={i === index}
              className={`shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-crimson ${
                i === index ? "border-crimson" : "border-transparent hover:border-line"
              }`}
            >
              <img
                src={g.src}
                width={g.w}
                height={g.h}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Rodapé com CTA */}
        <footer className="px-4 sm:px-6 py-3.5 border-t border-line bg-white">
          <Btn full icon msg={produto.mensagemWhatsApp}>
            Consultar no WhatsApp
          </Btn>
        </footer>
      </div>
    </div>
  );
}
