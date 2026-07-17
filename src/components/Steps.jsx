import SectionHead from "./SectionHead.jsx";

const STEPS = [
  ["Escolha seu modelo", "Veja as fotos e selecione a camisa que mais combina com você."],
  ["Consulte tamanho e disponibilidade", "Clique no botão de WhatsApp e informe o modelo desejado."],
  ["Finalize o pedido", "Receba as informações de pagamento e entrega diretamente no atendimento."],
  ["Receba sua camisa", "Acompanhe o envio e receba sua peça no endereço combinado."],
];

export default function Steps() {
  return (
    <section id="como-comprar" className="bg-[#efede8] py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)]">
        <SectionHead
          kicker="Passo a passo"
          title="Como comprar"
          sub="Sem cadastro, sem complicação. Todo o pedido acontece no WhatsApp."
        />
        <ol className="grid gap-8 sm:gap-x-6 sm:grid-cols-2 lg:grid-cols-4 list-none">
          {STEPS.map(([title, text], i) => (
            <li
              key={title}
              className={`reveal ${i > 0 ? `d-${i}` : ""} relative bg-white border border-line rounded-2xl pt-8 px-6 pb-6 shadow-card`}
            >
              <span className="absolute -top-4.5 left-5 grid place-items-center w-11 h-11 bg-crimson text-white font-display italic font-extrabold text-2xl rounded-xl -skew-x-6 -rotate-3 shadow-[0_6px_16px_rgba(217,4,41,.35)]">
                {i + 1}
              </span>
              <h3 className="font-display italic font-bold uppercase text-[1.3rem] mb-2">{title}</h3>
              <p className="text-inksoft text-[0.92rem]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
