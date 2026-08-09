import { BRAND_LOGO, STORE_NAME, STORE_TAGLINE } from "../config";
import { CAMISAS_DESTAQUE, CAMISAS_DISPONIVEIS } from "../utils/camisas";
import Btn from "./Btn";
import ShirtImg from "./ShirtImg";

const CARD_CLASSES = [
  "top-[2%] left-0 -rotate-5 z-3 d-2",
  "top-[12%] right-0 rotate-4 z-2 d-3",
  "bottom-0 left-[22%] -rotate-1 z-4 d-4",
];

export default function Hero() {
  const meta = [
    [String(CAMISAS_DISPONIVEIS.length), "modelos disponíveis"],
    ["P–GG", "tamanhos sob consulta"],
    ["BR", "envio para todo o país"],
  ];

  return (
    <section
      id="inicio"
      className="hero-brand-bg relative overflow-hidden bg-ink pt-[calc(5rem+clamp(3rem,7vw,5.5rem))] pb-[clamp(4rem,8vw,6.5rem)] text-white"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <img
        src={BRAND_LOGO}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] top-[4%] w-[min(52vw,680px)] opacity-[0.055] grayscale"
      />

      <div className="relative mx-auto grid w-[min(1160px,100%-2.5rem)] items-center gap-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="reveal mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pr-4 pl-2 backdrop-blur-sm">
            <img src={BRAND_LOGO} alt="" className="size-9 object-contain" />
            <span className="font-display text-sm font-bold tracking-[0.16em] text-white/80 uppercase italic">
              {STORE_NAME} · {STORE_TAGLINE}
            </span>
          </div>

          <p className="reveal font-display text-[0.95rem] font-semibold tracking-[0.18em] text-[#ff4554] uppercase italic">
            Fotos reais · Atendimento direto
          </p>

          <h1 className="reveal d-1 mt-3 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[.98] font-extrabold uppercase italic">
            O seu manto. A sua paixão.{" "}
            <mark className="bg-gradient-to-br from-crimson to-crimsondark px-[0.3em] text-white box-decoration-clone">
              Kratz Club
            </mark>
          </h1>

          <p className="reveal d-2 mt-5 max-w-[35rem] text-lg leading-relaxed text-white/70">
            Camisas selecionadas para quem carrega o futebol no estilo. Veja fotos reais,
            escolha seu modelo e consulte tamanhos e disponibilidade diretamente pelo WhatsApp.
          </p>

          <div className="reveal d-3 mt-7 flex flex-wrap gap-3.5 max-sm:[&>a]:w-full">
            <Btn variant="light" href="#modelos">
              Explorar coleção
            </Btn>
            <Btn
              icon
              msg="Olá, vim pelo site da Kratz Club e tenho interesse em uma camisa. Pode me ajudar?"
            >
              Chamar no WhatsApp
            </Btn>
          </div>

          <div className="reveal d-4 mt-10 flex gap-9 border-t border-white/10 pt-6 max-sm:gap-6">
            {meta.map(([numero, rotulo]) => (
              <div key={rotulo} className="flex flex-col">
                <strong className="font-display text-3xl leading-none font-extrabold italic">
                  {numero}
                </strong>
                <span className="mt-1 text-[0.82rem] text-white/60">{rotulo}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative h-[clamp(380px,42vw,520px)] max-md:mx-auto max-md:h-[clamp(340px,60vw,460px)] max-md:w-full max-md:max-w-[560px]"
          aria-hidden="true"
        >
          {CAMISAS_DESTAQUE.map((camisa, index) => (
            <figure
              key={camisa.id}
              className={`reveal absolute w-[58%] rounded-2xl border border-white/10 bg-[#f7f7f5] p-2.5 pb-0 text-ink shadow-[0_28px_70px_rgba(0,0,0,.42)] transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-105 ${CARD_CLASSES[index]}`}
            >
              <ShirtImg
                src={camisa.imagens[0]}
                alt={camisa.alt}
                eager
                className="aspect-[4/4.6] w-full rounded-xl object-cover"
              />
              <figcaption className="py-2.5 text-center font-display text-[0.95rem] font-bold tracking-wide uppercase italic">
                {camisa.legendaDestaque ?? camisa.nome}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
