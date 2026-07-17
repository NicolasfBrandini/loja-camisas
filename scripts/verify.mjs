/* Verificação automatizada da landing e do catálogo (dev/preview).
   Uso: node scripts/verify.mjs [baseUrl] [pastaScreenshots] */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] || "http://localhost:5173";
const SHOTS = process.argv[3] || "verify-shots";
await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch();
const results = { consoleErrors: [], brokenImages: [], checks: {} };

const page = await browser.newPage();
page.on("console", (m) => {
  if (m.type() === "error") results.consoleErrors.push(m.text());
});
page.on("pageerror", (e) => results.consoleErrors.push(String(e)));

/* ---------- Landing em 4 larguras ---------- */
for (const [w, h] of [[375, 812], [768, 1024], [1024, 800], [1440, 900]]) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const hscroll = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  results.checks[`hscroll_${w}`] = hscroll ? "FALHOU: tem rolagem horizontal" : "ok";
  await page.screenshot({ path: `${SHOTS}/landing-${w}.png` });
}

/* ---------- Conteúdo e imagens ---------- */
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + "/", { waitUntil: "networkidle" });

/* Força o carregamento das imagens lazy para checar quebras */
await page.evaluate(async () => {
  document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 1200));
});
results.brokenImages = await page.evaluate(() =>
  [...document.images]
    .filter((i) => i.complete && i.naturalWidth === 0 && i.src)
    .map((i) => i.src)
);

const nomes = await page.$$eval("#modelos h3", (els) => els.map((e) => e.textContent.trim()));
results.checks.produtos = nomes;
results.checks.total9 = nomes.length === 9 ? "ok" : `FALHOU: ${nomes.length} cards`;
results.checks.nomesGenericos = nomes.some((n) => /Diagonal$|Tradicional|Clássica|com Faixa/.test(n))
  ? "FALHOU: nome genérico presente"
  : "ok";

/* ---------- Filtros ---------- */
const filtros = {};
for (const time of ["Athletico Paranaense", "Corinthians", "Flamengo", "Palmeiras", "Todos"]) {
  await page.click(`button[aria-pressed]:text-is("${time}")`);
  await page.waitForTimeout(150);
  filtros[time] = await page.$$eval("#modelos article h3", (els) => els.length);
}
results.checks.filtros = filtros;

/* ---------- Links de WhatsApp por produto ---------- */
await page.click('button[aria-pressed]:text-is("Todos")');
const waLinks = await page.$$eval('#modelos a[href*="wa.me"]', (as) =>
  as.map((a) => decodeURIComponent(a.href))
);
results.checks.waComNomeProduto = waLinks.filter((l) => l.includes("Camisa")).length;

/* ---------- Modal de galeria ---------- */
await page.click('#modelos article >> nth=0 >> text=Ver detalhes');
await page.waitForSelector('[role="dialog"]');
results.checks.modalAberto = "ok";
results.checks.modalContador = await page.textContent('[role="dialog"] [aria-live="polite"]');
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(100);
results.checks.modalContadorAposSeta = await page.textContent('[role="dialog"] [aria-live="polite"]');
results.checks.scrollBloqueado = await page.evaluate(() => document.body.style.overflow === "hidden");
await page.screenshot({ path: `${SHOTS}/modal-desktop.png` });
await page.keyboard.press("Escape");
await page.waitForTimeout(200);
results.checks.modalFechaEsc = (await page.$('[role="dialog"]')) === null ? "ok" : "FALHOU";

/* Modal no mobile */
await page.setViewportSize({ width: 375, height: 812 });
await page.click('#modelos article >> nth=0 >> text=Ver detalhes');
await page.waitForSelector('[role="dialog"]');
const overflow = await page.evaluate(() => {
  const d = document.querySelector('[role="dialog"]');
  const r = d.getBoundingClientRect();
  return r.left < 0 || r.right > window.innerWidth;
});
results.checks.modalMobileDentroDaTela = overflow ? "FALHOU" : "ok";
await page.screenshot({ path: `${SHOTS}/modal-mobile.png` });
await page.keyboard.press("Escape");

/* ---------- Catálogo ---------- */
await page.setViewportSize({ width: 1024, height: 1200 });
await page.goto(BASE + "/catalogo", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
results.checks.catalogoFolhas = await page.$$eval(".sheet", (els) => els.length);
results.checks.catalogoProdutos = await page.$$eval(".cat-product", (els) => els.length);
await page.screenshot({ path: `${SHOTS}/catalogo.png`, fullPage: false });

console.log(JSON.stringify(results, null, 2));
await browser.close();
