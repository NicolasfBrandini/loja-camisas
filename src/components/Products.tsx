import { useState } from "react";
import { CAMISAS_DISPONIVEIS } from "../utils/camisas";
import type { Camisa } from "../types/camisa";
import Btn from "./Btn";
import ImageCarousel from "./ImageCarousel";
import ProductImageModal from "./ProductImageModal";
import SectionHead from "./SectionHead";

interface ProductCardProps {
  camisa: Camisa;
  delay: string;
}

function ProductCard({ camisa, delay }: ProductCardProps) {
  const [indiceModal, setIndiceModal] = useState<number | null>(null);
  const { nome, imagens, alt, selo, descricao, tamanhos } = camisa;
  const tamanhosTexto = tamanhos?.length ? tamanhos.join(", ") : "sob consulta";

  return (
    <article
      className={`reveal ${delay} group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-float`}
    >
      <div className="relative overflow-hidden bg-[#efeeea]">
        {selo && (
          <span className="badge-clip absolute top-3.5 -left-1.5 z-4 bg-crimson py-1.5 pr-3.5 pl-4 font-display text-sm font-bold tracking-wider text-white uppercase italic shadow-card">
            {selo}
          </span>
        )}

        <ImageCarousel
          imagens={imagens}
          alt={alt}
          nome={nome}
          onOpen={setIndiceModal}
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#fdeaea] px-2.5 py-0.5 text-[0.72rem] font-bold tracking-wider text-crimsondark uppercase">
            Fotos reais
          </span>
          <span className="rounded-full bg-[#e5f4ea] px-2.5 py-0.5 text-[0.72rem] font-bold tracking-wider text-[#0e7a3f] uppercase">
            {imagens.length} fotos
          </span>
        </div>

        <h3 className="font-display text-2xl leading-tight font-bold uppercase italic">
          {nome}
        </h3>
        <p className="flex-1 text-[0.93rem] text-inksoft">
          {descricao ?? "Consulte estoque e detalhes pelo WhatsApp."}
        </p>
        <p className="text-sm font-semibold text-inksoft">Tamanhos: {tamanhosTexto}</p>

        <Btn
          full
          className="mt-2"
          msg={`Olá, vim pelo site da Kratz Club e quero consultar tamanho e disponibilidade da ${nome}.`}
        >
          Consultar tamanho
        </Btn>
      </div>

      {indiceModal !== null && (
        <ProductImageModal
          camisa={camisa}
          indiceInicial={indiceModal}
          onClose={() => setIndiceModal(null)}
        />
      )}
    </article>
  );
}

export default function Products() {
  const delays = ["", "d-1", "d-2"];

  return (
    <section id="modelos" className="py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)]">
        <SectionHead
          kicker="Coleção Kratz Club"
          title="Escolha o seu manto"
          sub="Navegue pelas fotos reais, abra a galeria em tela grande e consulte tamanho e disponibilidade direto com a Kratz Club."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAMISAS_DISPONIVEIS.map((camisa, index) => (
            <ProductCard
              key={camisa.id}
              camisa={camisa}
              delay={delays[index % delays.length]}
            />
          ))}

          <article className="reveal d-2 more-card-bg flex flex-col justify-center overflow-hidden rounded-2xl text-white">
            <div className="flex flex-col gap-3.5 px-7 py-9">
              <p className="font-display text-[1.7rem] leading-[1.05] font-bold uppercase italic">
                Procurando outro modelo?
              </p>
              <p className="text-[0.93rem] text-[#cfcdc8]">
                Fale com a Kratz Club para consultar outros clubes, temporadas e tamanhos disponíveis.
              </p>
              <Btn
                variant="light"
                full
                msg="Olá, vim pelo site da Kratz Club e quero consultar outros modelos de camisas."
              >
                Consultar outros modelos
              </Btn>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
