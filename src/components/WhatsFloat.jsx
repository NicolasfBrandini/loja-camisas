import { waLink } from "../config.js";
import WhatsIcon from "./WhatsIcon.jsx";

export default function WhatsFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      className="whats-pulse print:hidden fixed right-5.5 bottom-5.5 max-sm:right-4 max-sm:bottom-4 z-90 grid place-items-center w-15 h-15 max-sm:w-13.5 max-sm:h-13.5 rounded-full bg-whats text-white transition-transform hover:scale-110"
    >
      <WhatsIcon className="w-8 h-8" />
    </a>
  );
}
