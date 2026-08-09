import { useEffect, useState } from "react";
import Logo from "./Logo";
import Btn from "./Btn";

const LINKS = [
  ["#inicio", "Início"],
  ["#modelos", "Modelos"],
  ["#beneficios", "Benefícios"],
  ["#como-comprar", "Como Comprar"],
  ["#duvidas", "Dúvidas"],
] as const;

const WHATSAPP_MSG =
  "Olá, vim pelo site da Kratz Club e tenho interesse em uma camisa. Pode me ajudar?";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 border-b bg-ink/95 text-white backdrop-blur-xl transition-all ${
        scrolled
          ? "border-white/10 shadow-[0_12px_36px_rgba(0,0,0,.22)]"
          : "border-white/5"
      }`}
    >
      <div className="mx-auto flex h-20 w-[min(1160px,100%-2.5rem)] items-center justify-between gap-4">
        <Logo light compact />

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="relative text-[0.9rem] font-semibold text-white/70 transition-colors hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-crimson after:transition-all hover:after:w-full"
            >
              {label}
            </a>
          ))}
          <Btn size="sm" icon msg={WHATSAPP_MSG}>
            Comprar pelo WhatsApp
          </Btn>
        </nav>

        <button
          type="button"
          className="flex cursor-pointer flex-col gap-[5px] p-2 md:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span className={`h-[3px] w-6.5 rounded bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-[3px] w-6.5 rounded bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-[3px] w-6.5 rounded bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <nav
        className={`absolute inset-x-0 top-full -z-10 flex flex-col border-b border-white/10 bg-[#090909] px-5 pt-2 pb-5 shadow-float transition-transform duration-300 md:hidden ${
          open ? "translate-y-0" : "-translate-y-[130%]"
        }`}
      >
        {LINKS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="border-b border-white/10 py-3.5 text-[1.05rem] font-semibold text-white/85"
          >
            {label}
          </a>
        ))}
        <div className="mt-4" onClick={() => setOpen(false)}>
          <Btn icon full msg={WHATSAPP_MSG}>
            Comprar pelo WhatsApp
          </Btn>
        </div>
      </nav>
    </header>
  );
}
