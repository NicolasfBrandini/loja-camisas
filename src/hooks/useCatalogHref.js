import { useEffect, useState } from "react";
import { CATALOG_PDF } from "../config.js";

/* Em produção o PDF (gerado por `npm run pdf`) fica em /catalogo-camisas.pdf.
   Em desenvolvimento, se o arquivo ainda não existir, oferecemos a versão
   para impressão em /catalogo. */
export default function useCatalogHref() {
  const [state, setState] = useState({ href: CATALOG_PDF, isPdf: true });

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    let alive = true;
    fetch(CATALOG_PDF, { method: "HEAD" })
      .then((r) => {
        const ok = r.ok && (r.headers.get("content-type") || "").includes("pdf");
        if (alive && !ok) setState({ href: "/catalogo", isPdf: false });
      })
      .catch(() => {
        if (alive) setState({ href: "/catalogo", isPdf: false });
      });
    return () => {
      alive = false;
    };
  }, []);

  return state;
}
