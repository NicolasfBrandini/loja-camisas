import { useEffect } from "react";
import { PRODUCTS, TEAMS } from "../data/products.js";
import { STORE_NAME, waDisplay, INSTAGRAM_HANDLE } from "../config.js";
import CatalogProduct from "./CatalogProduct.jsx";
import "./catalog.css";

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

/* Fotos da capa: um produto de cada time */
const COVER_SLUGS = [
  "athletico-paranaense-rubro-negra-2026",
  "corinthians-branca-2026",
  "flamengo-rubro-negra-2026",
  "palmeiras-verde-2026",
];

export default function CatalogPage() {
  useEffect(() => {
    document.title = `Catálogo de Camisas de Futebol — ${STORE_NAME}`;
  }, []);

  /* Produtos agrupados por time, dois por página */
  const pages = [];
  TEAMS.forEach((team) => {
    const doTime = PRODUCTS.filter((p) => p.time === team);
    chunk(doTime, 2).forEach((group, i) => {
      pages.push({ team, group, cont: i > 0 });
    });
  });

  const totalPages = pages.length + 1;
  const coverProducts = COVER_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug));

  return (
    <div className="catalog">
      {/* Barra de ações — some na impressão */}
      <div className="catalog-toolbar no-print">
        <a href="/" className="font-display italic font-bold uppercase text-lg no-underline text-ink">
          ← Voltar para a loja
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="cursor-pointer bg-ink text-white font-display italic font-bold uppercase tracking-wider text-base px-5 py-2.5 rounded-xl hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
        >
          Imprimir / salvar em PDF
        </button>
      </div>

      {/* ---------- Capa ---------- */}
      <section className="sheet cover" aria-label="Capa do catálogo">
        <div className="cover-top">
          <p className="cover-kicker">{STORE_NAME}</p>
          <h1 className="cover-title">Catálogo de Camisas de Futebol</h1>
          <p className="cover-sub">
            Athletico Paranaense · Corinthians · Flamengo · Palmeiras.
            {" "}{PRODUCTS.length} modelos com fotos reais de cada peça.
          </p>
        </div>

        <div className="cover-grid">
          {coverProducts.map((p) => (
            <img
              key={p.slug}
              src={p.imagemPrincipal.srcCat}
              width={p.imagemPrincipal.w}
              height={p.imagemPrincipal.h}
              alt={p.textoAlternativo}
            />
          ))}
        </div>

        <div className="cover-contact">
          <div>
            <strong>Consulte tamanhos e disponibilidade</strong>
            <br />
            WhatsApp: {waDisplay()}
            <br />
            Instagram: {INSTAGRAM_HANDLE}
          </div>
          <div>{new Date().getFullYear()}</div>
        </div>
      </section>

      {/* ---------- Páginas de produtos ---------- */}
      {pages.map((pg, i) => (
        <section className="sheet" key={i} aria-label={`Página ${i + 2} — ${pg.team}`}>
          <h2 className="sheet-team">
            {pg.team}
            {pg.cont ? " (continuação)" : ""}
          </h2>
          {pg.group.map((p) => (
            <CatalogProduct key={p.slug} produto={p} />
          ))}
          <footer className="sheet-footer">
            <span>{STORE_NAME} — Catálogo de Camisas de Futebol</span>
            <span>
              Página {i + 2} de {totalPages}
            </span>
          </footer>
        </section>
      ))}
    </div>
  );
}
