import SectionHead from "./SectionHead";

const FAQS = [
  ["As fotos são reais dos produtos?", "Sim. Todas as fotos publicadas na página são das peças reais, tiradas em nossa estrutura. O que você vê é o que você recebe."],
  ["Quais tamanhos estão disponíveis?", "Trabalhamos com tamanhos do P ao GG na maioria dos modelos. Como o estoque muda com frequência, confirme a disponibilidade do seu tamanho pelo WhatsApp antes de fechar o pedido."],
  ["Vocês enviam para todo o Brasil?", "Sim, enviamos para todas as regiões do Brasil. O prazo e o valor do frete são informados no atendimento, de acordo com o seu CEP."],
  ["Como faço para comprar?", "É simples: escolha o modelo na página, clique em “Consultar tamanho” e envie sua mensagem pelo WhatsApp. A Kratz Club confirma disponibilidade, valores e forma de entrega, e você finaliza o pedido na própria conversa."],
  ["Posso pedir mais fotos antes de comprar?", "Claro! Se quiser ver detalhes como tecido, gola, escudo ou etiqueta, é só pedir no WhatsApp que enviamos fotos e vídeos adicionais da peça."],
  ["Quais formas de pagamento são aceitas?", "Aceitamos Pix, transferência e cartão. Todas as condições são confirmadas no atendimento antes de você concluir a compra."],
] as const;

export default function Faq() {
  return (
    <section id="duvidas" className="py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(780px,100%-2.5rem)]">
        <SectionHead kicker="Dúvidas frequentes" title="Perguntas e respostas" />
        {FAQS.map(([question, answer]) => (
          <details key={question} className="reveal group bg-white border border-line rounded-[14px] mb-3 overflow-hidden open:shadow-card transition-shadow">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5.5 py-4.5 font-bold text-[1.02rem]">
              {question}
              <span className="faq-icon relative w-5.5 h-5.5 shrink-0" />
            </summary>
            <p className="px-5.5 pb-5 text-inksoft text-[0.95rem]">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
