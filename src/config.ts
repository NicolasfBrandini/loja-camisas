/* ============================================================
   CONFIGURAÇÃO GERAL DA KRATZ CLUB
   As camisas ficam em src/data/camisas.json.
   ============================================================ */

/** Número internacional contendo apenas dígitos: 55 + DDD + número. */
export const WHATSAPP_NUMBER = "55SEUNUMEROAQUI";

export const STORE_NAME = "Kratz Club";
export const STORE_NAME_PRIMARY = "Kratz";
export const STORE_NAME_ACCENT = "Club";
export const STORE_TAGLINE = "Futebol, identidade e coleção";
export const BRAND_LOGO = "/brand/kratz-club-logo.png";
export const BRAND_ICON = "/brand/kratz-club-icon-192.png";
export const INSTAGRAM_URL = "https://www.instagram.com/kratzclub/";

export const DEFAULT_MSG =
  "Olá, vim pelo site da Kratz Club e tenho interesse em uma camisa. Pode me ajudar?";

export function waLink(msg: string = DEFAULT_MSG): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
