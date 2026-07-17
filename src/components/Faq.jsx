import SectionHead from "./SectionHead.jsx";

const FAQS = [
  ["As fotos são reais dos produtos?", "Sim. Todas as fotos publicadas na página são das peças reais — cada camisa tem sua própria galeria com vistas de frente, costas, tecido e acabamento. O que você vê é o que você recebe."],
  ["Quais tamanhos estão disponíveis?", "Os tamanhos variam conforme o modelo e o estoque muda com frequência. Chame no WhatsApp informando a camisa desejada e confirmamos na hora quais tamanhos estão disponíveis."],
  ["Vocês enviam para todo o Brasil?", "Sim, enviamos para todas as regiões do Brasil. O prazo e o valor do frete são informados no atendimento, de acordo com o seu CEP."],
  ["Como faço para comprar?", "É simples: escolha o modelo na página, clique em “Consultar no WhatsApp” e envie a mensagem. Nosso atendimento confirma tamanho, disponibilidade, valores e forma de entrega, e você finaliza o pedido na própria conversa."],
  ["Posso pedir mais fotos antes de comprar?", "Claro! Além da galeria completa de cada modelo aqui na página, podemos enviar fotos e vídeos adicionais da peça pelo WhatsApp."],
  ["Quais formas de pagamento são aceitas?", "As formas e condições de pagamento são combinadas diretamente no atendimento, antes de você concluir a compra."],
];

export default function Faq() {
  return (
    <section id="duvidas" className="py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(780px,100%-2.5rem)]">
        <SectionHead kicker="Dúvidas frequentes" title="Perguntas e respostas" />
        {FAQS.map(([q, a]) => (
          <details
            key={q}
            className="reveal group bg-white border border-line rounded-[14px] mb-3 overflow-hidden open:shadow-card transition-shadow"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5.5 py-4.5 font-bold text-[1.02rem]">
              {q}
              <span className="faq-icon relative w-5.5 h-5.5 shrink-0" />
            </summary>
            <p className="px-5.5 pb-5 text-inksoft text-[0.95rem]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
