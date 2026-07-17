/* ============================================================
   MANTOSTORE · script.js
   ============================================================ */

/* CONFIGURAÇÃO — edite apenas aqui.
   Número no formato internacional, só dígitos: 55 + DDD + número.
   Exemplo: "5511999998888" */
const WHATSAPP_NUMBER = "55SEUNUMEROAQUI";

/* ---------- Links de WhatsApp ----------
   Todo elemento com a classe .js-whats vira um link do WhatsApp.
   A mensagem vem do atributo data-msg de cada botão (permite
   mensagem personalizada por produto). */
document.querySelectorAll(".js-whats").forEach((el) => {
  const msg = el.dataset.msg || "Olá, tenho interesse em uma camisa de futebol. Pode me ajudar?";
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  el.target = "_blank";
  el.rel = "noopener";
});

/* ---------- Menu mobile ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Sombra do cabeçalho ao rolar ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Animações de entrada (scroll reveal) ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Ano no rodapé ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
