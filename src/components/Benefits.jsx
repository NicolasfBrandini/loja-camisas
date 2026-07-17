import SectionHead from "./SectionHead.jsx";

const ITEMS = [
  ["01", "Fotos reais", "Você vê exatamente o produto antes de comprar, com imagens claras e detalhes da peça."],
  ["02", "Variedade de modelos", "Opções para diferentes torcidas, estilos e ocasiões."],
  ["03", "Atendimento direto", "Tire dúvidas sobre tamanho, disponibilidade, entrega e pagamento pelo WhatsApp."],
  ["04", "Compra simples", "Escolha o modelo, envie sua preferência e finalize o pedido com atendimento personalizado."],
];

export default function Benefits() {
  return (
    <section id="beneficios" className="dark-section text-white py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)]">
        <SectionHead light kicker="Por que comprar aqui" title="Compra com confiança, do início ao fim" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(([num, title, text], i) => (
            <div
              key={num}
              className={`reveal ${i > 0 ? `d-${i}` : ""} bg-white/5 border border-white/10 rounded-2xl px-6 py-7 transition duration-300 hover:bg-white/10 hover:-translate-y-1`}
            >
              <span className="num-stroke block font-display italic font-extrabold text-4xl leading-none mb-3.5">
                {num}
              </span>
              <h3 className="font-display italic font-bold uppercase text-[1.35rem] mb-2">{title}</h3>
              <p className="text-[#b9b7b2] text-[0.92rem]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
