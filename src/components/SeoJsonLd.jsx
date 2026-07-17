import { PRODUCTS } from "../data/products.js";

/* Dados estruturados (JSON-LD) gerados da mesma fonte de dados da página.
   Sem preço, marca, avaliação, estoque ou condição comercial — essas
   informações não foram fornecidas. */
export default function SeoJsonLd() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Catálogo de Camisas de Futebol",
    description:
      "Camisas de Club Athletico Paranaense, Sport Club Corinthians Paulista, Clube de Regatas do Flamengo e Sociedade Esportiva Palmeiras com fotos reais.",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.nome,
        description: `${p.nome} — ${p.nomeCompletoTime}. Fotos reais do produto. Tamanhos e disponibilidade sob consulta.`,
        image: origin + p.imagemPrincipal.src,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
