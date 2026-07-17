/* ============================================================
   CONFIGURAÇÃO DA LOJA — edite apenas este arquivo.
   Os produtos ficam em src/data/products.js.
   ============================================================ */

/* Número no formato internacional, só dígitos: 55 + DDD + número.
   Exemplo: "5511999998888" */
export const WHATSAPP_NUMBER = "55SEUNUMEROAQUI";

export const STORE_NAME = "MantoStore";

export const INSTAGRAM_URL = "https://instagram.com/";
export const INSTAGRAM_HANDLE = "@mantostore";

export const DEFAULT_MSG =
  "Olá! Tenho interesse nas camisas de futebol do catálogo. Pode me ajudar?";

/* Caminho do catálogo em PDF gerado por `npm run pdf` */
export const CATALOG_PDF = "/catalogo-camisas.pdf";

export function waLink(msg = DEFAULT_MSG) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* Exibição amigável do WhatsApp no catálogo impresso */
export function waDisplay() {
  return WHATSAPP_NUMBER.startsWith("55") && /^\d+$/.test(WHATSAPP_NUMBER)
    ? `+${WHATSAPP_NUMBER.slice(0, 2)} (${WHATSAPP_NUMBER.slice(2, 4)}) ${WHATSAPP_NUMBER.slice(4, 9)}-${WHATSAPP_NUMBER.slice(9)}`
    : "WhatsApp da loja";
}
