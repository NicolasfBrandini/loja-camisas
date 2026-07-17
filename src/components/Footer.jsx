import { INSTAGRAM_URL, STORE_NAME, waLink } from "../config.js";
import useCatalogHref from "../hooks/useCatalogHref.js";
import Logo from "./Logo.jsx";

export default function Footer() {
  const catalogo = useCatalogHref();
  const linkCls = "block text-[#cfcdc8] text-[0.92rem] py-1 hover:text-white transition-colors";
  return (
    <footer className="bg-ink text-[#cfcdc8] pt-14 pb-8 border-t-4 border-crimson print:hidden">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)] grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] pb-10 border-b border-white/10">
        <div>
          <Logo light />
          <p className="mt-4 text-[0.92rem] max-w-[22rem]">
            Camisas de Athletico Paranaense, Corinthians, Flamengo e Palmeiras com fotos reais
            e atendimento direto pelo WhatsApp.
          </p>
        </div>
        <div>
          <h4 className="font-display italic font-bold uppercase text-white text-lg mb-3.5">Atendimento</h4>
          <a href={waLink()} target="_blank" rel="noopener" className={linkCls}>WhatsApp</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={linkCls}>Instagram</a>
          <p className="text-sm mt-2.5 opacity-80">Seg a Sáb · 9h às 19h</p>
        </div>
        <div>
          <h4 className="font-display italic font-bold uppercase text-white text-lg mb-3.5">Navegação</h4>
          <a href="#modelos" className={linkCls}>Modelos</a>
          <a href="#beneficios" className={linkCls}>Benefícios</a>
          <a href="#como-comprar" className={linkCls}>Como Comprar</a>
          <a href="#duvidas" className={linkCls}>Dúvidas</a>
          <a href={catalogo.href} className={linkCls} {...(catalogo.isPdf ? { download: "catalogo-camisas.pdf" } : {})}>
            {catalogo.isPdf ? "Baixar catálogo em PDF" : "Catálogo para impressão"}
          </a>
        </div>
      </div>
      <div className="mx-auto w-[min(1160px,100%-2.5rem)] pt-6 text-xs opacity-65 space-y-2">
        <p>
          As marcas, escudos e nomes de clubes pertencem aos seus respectivos proprietários.
          Utilize apenas produtos licenciados ou autorizados quando aplicável.
        </p>
        <p>© {new Date().getFullYear()} {STORE_NAME}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
