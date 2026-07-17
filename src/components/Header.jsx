import { useEffect, useState } from "react";
import { DEFAULT_MSG } from "../config.js";
import Logo from "./Logo.jsx";
import Btn from "./Btn.jsx";

const LINKS = [
  ["#inicio", "Início"],
  ["#modelos", "Modelos"],
  ["#beneficios", "Benefícios"],
  ["#como-comprar", "Como Comprar"],
  ["#duvidas", "Dúvidas"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 bg-paper/90 backdrop-blur-md transition-shadow print:hidden ${
        scrolled ? "shadow-card border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto w-[min(1160px,100%-2.5rem)] flex items-center justify-between gap-4 h-18">
        <Logo />

        {/* Navegação desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-inksoft font-semibold text-[0.95rem] hover:text-ink transition-colors relative after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:bg-crimson after:transition-all hover:after:w-full"
            >
              {label}
            </a>
          ))}
          <Btn size="sm" icon msg={DEFAULT_MSG}>
            Consultar no WhatsApp
          </Btn>
        </nav>

        {/* Hambúrguer */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`w-6.5 h-[3px] bg-ink rounded transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`w-6.5 h-[3px] bg-ink rounded transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`w-6.5 h-[3px] bg-ink rounded transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Menu mobile */}
      <nav
        className={`md:hidden absolute inset-x-0 top-full -z-10 flex flex-col bg-white border-b border-line shadow-float px-5 pb-5 pt-2 transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-[130%]"
        }`}
      >
        {LINKS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="py-3.5 border-b border-line text-ink font-semibold text-[1.05rem]"
          >
            {label}
          </a>
        ))}
        <div className="mt-4" onClick={() => setOpen(false)}>
          <Btn icon full msg={DEFAULT_MSG}>
            Consultar no WhatsApp
          </Btn>
        </div>
      </nav>
    </header>
  );
}
