import { lazy, Suspense, useState } from "react";
import { PRODUCTS, TEAMS } from "../data/products.js";
import SectionHead from "./SectionHead.jsx";
import TeamFilter from "./TeamFilter.jsx";
import ProductCard from "./ProductCard.jsx";

/* O modal só é baixado quando o usuário abre uma galeria */
const ProductGalleryModal = lazy(() => import("./ProductGalleryModal.jsx"));

export default function Products() {
  const [team, setTeam] = useState("Todos");
  const [selected, setSelected] = useState(null);

  const visible = team === "Todos" ? PRODUCTS : PRODUCTS.filter((p) => p.time === team);

  return (
    <section id="modelos" className="py-[clamp(4rem,8vw,6.5rem)]">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)]">
        <SectionHead
          kicker="Catálogo"
          title="Os 9 modelos disponíveis"
          sub="Todas as fotos são das peças reais. Abra a galeria de cada camisa para ver frente, costas, tecido e acabamento."
        />

        <TeamFilter teams={TEAMS} value={team} onChange={setTeam} />

        <div className="grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((p) => (
            <ProductCard key={p.slug} produto={p} onOpen={() => setSelected(p)} />
          ))}
        </div>

        <p className="text-inksoft text-sm mt-6">
          Mostrando {visible.length} de {PRODUCTS.length} modelos
          {team !== "Todos" ? ` · ${team}` : ""}.
        </p>
      </div>

      {selected && (
        <Suspense fallback={null}>
          <ProductGalleryModal produto={selected} onClose={() => setSelected(null)} />
        </Suspense>
      )}
    </section>
  );
}
