import Btn from "./Btn.jsx";
import ShirtImg from "./ShirtImg.jsx";

export default function ProductCard({ produto, onOpen }) {
  const meta = [produto.time, produto.ano, produto.cor].filter(Boolean).join(" · ");
  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-line shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-float">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ver detalhes e fotos da ${produto.nome}`}
        className="relative bg-[#efeeea] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crimson"
      >
        {produto.destaque && (
          <span className="badge-clip absolute top-3.5 -left-1.5 z-2 font-display italic font-bold uppercase tracking-wider text-sm text-white bg-crimson py-1.5 pl-4 pr-3.5 shadow-card">
            Destaque
          </span>
        )}
        <ShirtImg
          img={produto.imagemPrincipal}
          alt={produto.textoAlternativo}
          className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
        />
        <span className="absolute bottom-3 right-3 text-[0.72rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-ink/80 text-white backdrop-blur-sm">
          {produto.galeria.length} fotos
        </span>
      </button>

      <div className="flex flex-col flex-1 gap-2 p-5">
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[0.72rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#fdeaea] text-crimsondark">
            Fotos reais
          </span>
          <span className="text-[0.72rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-paper text-inksoft border border-line">
            {meta}
          </span>
        </div>
        <h3 className="font-display italic font-bold uppercase text-2xl leading-tight">{produto.nome}</h3>
        <p className="text-inksoft text-[0.93rem] flex-1">Tamanhos e disponibilidade sob consulta.</p>
        <div className="flex flex-col gap-2 mt-2">
          <Btn variant="dark" full onClick={onOpen} as="button" aria-label={`Ver detalhes da ${produto.nome}`}>
            Ver detalhes
          </Btn>
          <Btn full icon msg={produto.mensagemWhatsApp}>
            Consultar no WhatsApp
          </Btn>
        </div>
      </div>
    </article>
  );
}
