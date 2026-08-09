import { INSTAGRAM_URL, STORE_NAME, waLink } from "../config";
import Logo from "./Logo";

export default function Footer() {
  const linkCls =
    "block py-1 text-[0.92rem] text-[#cfcdc8] transition-colors hover:text-white";

  return (
    <footer className="border-t-4 border-crimson bg-[#070707] pt-14 pb-8 text-[#cfcdc8]">
      <div className="mx-auto grid w-[min(1160px,100%-2.5rem)] gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-[24rem] text-[0.92rem]">
            Kratz Club — camisas de futebol, identidade e paixão pelo jogo com fotos reais e atendimento direto.
          </p>
        </div>

        <div>
          <h4 className="mb-3.5 font-display text-lg font-bold text-white uppercase italic">
            Atendimento
          </h4>
          <a href={waLink()} target="_blank" rel="noopener" className={linkCls}>
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={linkCls}>
            Instagram
          </a>
        </div>

        <div>
          <h4 className="mb-3.5 font-display text-lg font-bold text-white uppercase italic">
            Navegação
          </h4>
          <a href="#modelos" className={linkCls}>Modelos</a>
          <a href="#beneficios" className={linkCls}>Benefícios</a>
          <a href="#como-comprar" className={linkCls}>Como Comprar</a>
          <a href="#duvidas" className={linkCls}>Dúvidas</a>
        </div>
      </div>

      <div className="mx-auto w-[min(1160px,100%-2.5rem)] space-y-2 pt-6 text-xs opacity-65">
        <p>
          As marcas, escudos e nomes de clubes pertencem aos seus respectivos proprietários.
          Utilize apenas produtos licenciados ou autorizados quando aplicável.
        </p>
        <p>© {new Date().getFullYear()} {STORE_NAME}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
