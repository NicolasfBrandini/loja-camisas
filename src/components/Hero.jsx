import { PRODUCTS } from "../data/products.js";
import Btn from "./Btn.jsx";
import ShirtImg from "./ShirtImg.jsx";

/* Três times diferentes no destaque do hero */
const HERO_CARDS = [
  { slug: "flamengo-rubro-negra-2026", caption: "Flamengo Rubro-Negra 2026", cls: "top-[2%] left-0 -rotate-5 z-3 d-2" },
  { slug: "palmeiras-verde-2026", caption: "Palmeiras Verde 2026", cls: "top-[12%] right-0 rotate-4 z-2 d-3" },
  { slug: "corinthians-branca-2026", caption: "Corinthians Branca 2026", cls: "bottom-0 left-[22%] -rotate-1 z-4 d-4" },
];

const META = [
  ["9", "modelos no catálogo"],
  ["4", "times disponíveis"],
  ["83", "fotos reais das peças"],
];

export default function Hero() {
  const cards = HERO_CARDS.map((c) => ({
    ...c,
    produto: PRODUCTS.find((p) => p.slug === c.slug),
  }));

  return (
    <section id="inicio" className="relative overflow-hidden pt-[calc(4.5rem+clamp(3rem,7vw,5.5rem))] pb-[clamp(3.5rem,7vw,5.5rem)]">
      <div className="hero-stripe absolute -top-[20%] -right-[12%] w-[58%] h-[150%] pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto w-[min(1160px,100%-2.5rem)] grid md:grid-cols-[1.05fr_.95fr] gap-[clamp(2rem,5vw,4rem)] items-center">
        <div>
          <p className="reveal font-display italic font-semibold uppercase tracking-[0.18em] text-[0.95rem] text-crimson mb-3">
            ⚽ Athletico · Corinthians · Flamengo · Palmeiras
          </p>
          <h1 className="reveal d-1 font-display italic font-extrabold uppercase leading-[1.02] text-[clamp(2.6rem,6vw,4.4rem)]">
            Camisas dos seus times com{" "}
            <mark className="bg-gradient-to-br from-crimson to-crimsondark text-white px-[0.35em] rounded box-decoration-clone">
              fotos reais
            </mark>{" "}
            de cada modelo
          </h1>
          <p className="reveal d-2 text-inksoft text-lg max-w-[34rem] mt-5 leading-relaxed">
            Conheça os modelos disponíveis, veja detalhes de frente, costas, tecido e acabamento
            e consulte tamanhos diretamente pelo WhatsApp.
          </p>

          <div className="reveal d-3 flex flex-wrap gap-3.5 mt-7 max-sm:[&>a]:w-full">
            <Btn variant="dark" href="#modelos">Ver os 9 modelos</Btn>
            <Btn icon msg="Olá! Tenho interesse nas camisas de futebol do catálogo. Pode me ajudar?">
              Chamar no WhatsApp
            </Btn>
          </div>

          <div className="reveal d-4 flex gap-9 max-sm:gap-6 mt-10 pt-6 border-t border-line">
            {META.map(([num, label]) => (
              <div key={label} className="flex flex-col">
                <strong className="font-display italic font-extrabold text-3xl leading-none">{num}</strong>
                <span className="text-[0.82rem] text-inksoft mt-1">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Galeria: cards sobrepostos com fotos reais */}
        <div className="relative h-[clamp(380px,42vw,520px)] max-md:h-[clamp(340px,60vw,460px)] max-md:max-w-[560px] max-md:mx-auto max-md:w-full">
          {cards.map(({ produto, caption, cls }, i) => (
            <figure
              key={produto.slug}
              className={`reveal absolute w-[58%] bg-white rounded-2xl p-2.5 pb-0 shadow-pop transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:z-10 ${cls}`}
            >
              <ShirtImg
                img={produto.imagemPrincipal}
                alt={produto.textoAlternativo}
                eager={i === 0}
                className="w-full aspect-square object-cover rounded-xl bg-[#efeeea]"
                sizes="(max-width: 768px) 60vw, 300px"
              />
              <figcaption className="font-display italic font-bold uppercase text-[0.95rem] tracking-wide text-center py-2.5">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
