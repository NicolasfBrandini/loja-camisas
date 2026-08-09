import SectionHead from "./SectionHead";

interface Review {
  stars: number;
  text: string;
  name: string;
  city: string;
}

const REVIEWS: Review[] = [
  { stars: 5, text: "A camisa chegou conforme as fotos. Atendimento rápido e fácil.", name: "Lucas M.", city: "São Paulo, SP" },
  { stars: 5, text: "Gostei da qualidade e do caimento. Comprei para usar nos jogos.", name: "Rafael S.", city: "Curitiba, PR" },
  { stars: 4, text: "Consegui escolher o tamanho pelo WhatsApp e recebi tudo certo.", name: "André C.", city: "Rio de Janeiro, RJ" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="text-gold text-lg tracking-[0.15em]" aria-label={`${n} de 5 estrelas`}>
      {"★".repeat(n)}<span className="text-line">{"★".repeat(5 - n)}</span>
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)]">
        <SectionHead kicker="Quem já comprou" title="O que os clientes dizem" />
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map(({ stars, text, name, city }, i) => (
            <blockquote key={name} className={`reveal ${i > 0 ? `d-${i}` : ""} flex flex-col gap-3.5 bg-white border border-line rounded-2xl px-6 py-7 shadow-card`}>
              <Stars n={stars} />
              <p>“{text}”</p>
              <footer className="flex items-center gap-2.5 text-sm text-inksoft mt-auto">
                <span className="grid place-items-center w-8.5 h-8.5 rounded-full bg-ink text-white font-display italic font-bold">{name[0]}</span>
                {name} · {city}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
