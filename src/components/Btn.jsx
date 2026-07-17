import { waLink } from "../config.js";
import WhatsIcon from "./WhatsIcon.jsx";

const base =
  "inline-flex items-center justify-center gap-2 font-display italic font-bold uppercase tracking-wider whitespace-nowrap rounded-xl transition duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson";

const variants = {
  whats:
    "bg-whats text-white shadow-[0_6px_18px_rgba(31,170,83,.35)] hover:bg-whatsdark hover:shadow-[0_10px_26px_rgba(31,170,83,.45)]",
  dark: "bg-ink text-white shadow-card hover:bg-black hover:shadow-float",
  light: "bg-white text-ink hover:bg-paper",
  outline: "bg-transparent text-white border-2 border-white/70 hover:border-white hover:bg-white/10",
};

const sizes = {
  sm: "text-base px-4 py-2",
  md: "text-lg px-7 py-3.5",
  xl: "text-2xl px-10 py-4.5 rounded-2xl",
};

/* Botão padrão.
   - Com `msg`: vira link de WhatsApp com a mensagem pré-preenchida.
   - Com `as="button"`: renderiza <button> (para ações na página).
   - Caso contrário: <a href>. */
export default function Btn({
  variant = "whats",
  size = "md",
  msg,
  href,
  icon = false,
  full = false,
  className = "",
  as,
  children,
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${full ? "w-full" : ""} ${className}`;

  if (as === "button") {
    return (
      <button type="button" className={cls} {...rest}>
        {icon && <WhatsIcon />}
        {children}
      </button>
    );
  }

  const isWhats = msg !== undefined;
  return (
    <a
      href={isWhats ? waLink(msg) : href}
      {...(isWhats ? { target: "_blank", rel: "noopener" } : {})}
      className={cls}
      {...rest}
    >
      {icon && <WhatsIcon />}
      {children}
    </a>
  );
}
