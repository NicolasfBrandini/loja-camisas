import { galleryAlt } from "../data/products.js";
import { waDisplay, INSTAGRAM_HANDLE } from "../config.js";

/* Bloco de produto do catálogo impresso: foto principal +
   até três fotos de detalhe, nome completo e contato. */
export default function CatalogProduct({ produto }) {
  const meta = [produto.time, produto.ano, produto.cor].filter(Boolean).join(" · ");
  const detalhes = produto.galeria.slice(1, 4);

  return (
    <article className="cat-product">
      <img
        className="cat-product-main"
        src={produto.imagemPrincipal.srcCat}
        width={produto.imagemPrincipal.w}
        height={produto.imagemPrincipal.h}
        alt={produto.textoAlternativo}
      />
      <div className="cat-product-info">
        <h3>{produto.nome}</h3>
        <div>
          <span className="cat-meta">{meta}</span>
          <span className="cat-real">Fotos reais</span>
        </div>
        {detalhes.length > 0 && (
          <div className="cat-thumbs">
            {detalhes.map((g, i) => (
              <img
                key={g.src}
                src={g.srcThumb}
                width={g.tW}
                height={g.tH}
                alt={galleryAlt(produto, i + 1)}
              />
            ))}
          </div>
        )}
        <p className="cat-consulta">Tamanhos e disponibilidade sob consulta.</p>
        <p className="cat-contato">
          WhatsApp: {waDisplay()} · Instagram: {INSTAGRAM_HANDLE}
        </p>
      </div>
    </article>
  );
}
