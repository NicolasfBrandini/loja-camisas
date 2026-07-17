import { DEFAULT_MSG } from "../config.js";
import useCatalogHref from "../hooks/useCatalogHref.js";
import Btn from "./Btn.jsx";

export default function CtaFinal() {
  const catalogo = useCatalogHref();

  return (
    <section className="cta-bg text-white text-center py-[clamp(4rem,8vw,6rem)]">
      <div className="reveal mx-auto w-[min(720px,100%-2.5rem)]">
        <h2 className="font-display italic font-bold uppercase leading-[1.02] text-[clamp(2.2rem,5vw,3.4rem)]">
          Pronto para garantir sua{" "}
          <mark className="bg-white text-crimsondark px-[0.35em] rounded box-decoration-clone">
            próxima camisa
          </mark>
          ?
        </h2>
        <p className="mx-auto max-w-[34rem] mt-4 mb-8 text-[1.08rem] opacity-95">
          Fale agora pelo WhatsApp e consulte os modelos disponíveis. O atendimento é direto,
          rápido e personalizado.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Btn
            size="xl"
            icon
            className="max-sm:w-full max-sm:text-xl shadow-[0_14px_36px_rgba(0,0,0,.3)]"
            msg={DEFAULT_MSG}
          >
            Comprar pelo WhatsApp
          </Btn>
          <Btn
            variant="outline"
            href={catalogo.href}
            className="max-sm:w-full"
            {...(catalogo.isPdf ? { download: "catalogo-camisas.pdf" } : {})}
          >
            {catalogo.isPdf ? "Baixar catálogo em PDF" : "Abrir versão para impressão"}
          </Btn>
        </div>
        <p className="text-sm opacity-80 mt-4">Resposta rápida em horário comercial</p>
      </div>
    </section>
  );
}
