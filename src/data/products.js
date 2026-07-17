/* ============================================================
   FONTE ÚNICA DOS PRODUTOS
   Consumida pela landing page E pelo catálogo em PDF.

   As imagens são geradas por scripts/process-images.mjs em
   public/img/produtos/{slug}/ e as dimensões ficam em
   gallery.gen.json (não edite o .gen.json manualmente).
   ============================================================ */

import gallery from "./gallery.gen.json";

const META = [
  {
    id: 1,
    slug: "athletico-paranaense-branca",
    nome: "Camisa Athletico Paranaense Branca",
    time: "Athletico Paranaense",
    nomeCompletoTime: "Club Athletico Paranaense",
    ano: null,
    cor: "Branca",
    destaque: false,
  },
  {
    id: 2,
    slug: "athletico-paranaense-rubro-negra-2025",
    nome: "Camisa Athletico Paranaense Rubro-Negra 2025",
    time: "Athletico Paranaense",
    nomeCompletoTime: "Club Athletico Paranaense",
    ano: 2025,
    cor: "Rubro-Negra",
    destaque: false,
  },
  {
    id: 3,
    slug: "athletico-paranaense-rubro-negra-2026",
    nome: "Camisa Athletico Paranaense Rubro-Negra 2026",
    time: "Athletico Paranaense",
    nomeCompletoTime: "Club Athletico Paranaense",
    ano: 2026,
    cor: "Rubro-Negra",
    destaque: true,
  },
  {
    id: 4,
    slug: "corinthians-branca-2026",
    nome: "Camisa Corinthians Branca 2026",
    time: "Corinthians",
    nomeCompletoTime: "Sport Club Corinthians Paulista",
    ano: 2026,
    cor: "Branca",
    destaque: true,
  },
  {
    id: 5,
    slug: "corinthians-preta-listrada-2026",
    nome: "Camisa Corinthians Preta Listrada 2026",
    time: "Corinthians",
    nomeCompletoTime: "Sport Club Corinthians Paulista",
    ano: 2026,
    cor: "Preta Listrada",
    destaque: false,
  },
  {
    id: 6,
    slug: "flamengo-branca-2026",
    nome: "Camisa Flamengo Branca 2026",
    time: "Flamengo",
    nomeCompletoTime: "Clube de Regatas do Flamengo",
    ano: 2026,
    cor: "Branca",
    destaque: false,
  },
  {
    id: 7,
    slug: "flamengo-rubro-negra-2026",
    nome: "Camisa Flamengo Rubro-Negra 2026",
    time: "Flamengo",
    nomeCompletoTime: "Clube de Regatas do Flamengo",
    ano: 2026,
    cor: "Rubro-Negra",
    destaque: true,
  },
  {
    id: 8,
    slug: "palmeiras-branca-2026",
    nome: "Camisa Palmeiras Branca 2026",
    time: "Palmeiras",
    nomeCompletoTime: "Sociedade Esportiva Palmeiras",
    ano: 2026,
    cor: "Branca",
    destaque: false,
  },
  {
    id: 9,
    slug: "palmeiras-verde-2026",
    nome: "Camisa Palmeiras Verde 2026",
    time: "Palmeiras",
    nomeCompletoTime: "Sociedade Esportiva Palmeiras",
    ano: 2026,
    cor: "Verde",
    destaque: true,
  },
];

/* URL de uma imagem do produto.
   variant: "card" (~800px WebP), "lg" (~1600px WebP),
   "cat" (~800px JPEG p/ catálogo) ou "thumb" (~400px JPEG p/ catálogo) */
export function imgUrl(slug, name, variant = "card") {
  const suffix = { card: ".webp", lg: "-lg.webp", cat: "-cat.jpg", thumb: "-thumb.jpg" };
  return `/img/produtos/${slug}/${name}${suffix[variant]}`;
}

/* Texto alternativo de uma foto da galeria */
export function galleryAlt(produto, index) {
  if (index === 0) return `Vista frontal da ${produto.nome} pendurada em cabide`;
  return `Foto ${index + 1} da ${produto.nome} — detalhes de tecido, escudo e acabamento`;
}

export const PRODUCTS = META.map((p) => {
  const fotos = gallery[p.slug];
  const [principal] = fotos;
  return {
    ...p,
    imagemPrincipal: {
      src: imgUrl(p.slug, "principal"),
      srcLg: imgUrl(p.slug, "principal", "lg"),
      srcCat: imgUrl(p.slug, "principal", "cat"),
      w: principal.w,
      h: principal.h,
      lgW: principal.lgW,
      lgH: principal.lgH,
    },
    galeria: fotos.map((f) => ({
      src: imgUrl(p.slug, f.name),
      srcLg: imgUrl(p.slug, f.name, "lg"),
      srcThumb: imgUrl(p.slug, f.name, "thumb"),
      w: f.w,
      h: f.h,
      lgW: f.lgW,
      lgH: f.lgH,
      tW: f.tW,
      tH: f.tH,
    })),
    textoAlternativo: `Vista frontal da ${p.nome}`,
    mensagemWhatsApp: `Olá! Tenho interesse na ${p.nome}. Gostaria de consultar tamanhos e disponibilidade.`,
  };
});

export const TEAMS = [...new Set(PRODUCTS.map((p) => p.time))];

export const FEATURED = PRODUCTS.filter((p) => p.destaque);
