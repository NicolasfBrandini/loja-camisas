/* ============================================================
   Gera o catálogo em PDF a partir da rota /catalogo.

   Fluxo:
     1. Build de produção (vite build)
     2. Garante o navegador do Playwright
     3. Sobe um servidor temporário (vite preview)
     4. Abre /catalogo, espera fontes e imagens
     5. Salva dist/catalogo-camisas.pdf (A4 vertical)
        e copia para public/ (para o botão da landing)
     6. Encerra o servidor

   Uso: npm run pdf
   ============================================================ */

import { execSync } from "node:child_process";
import { copyFile, stat } from "node:fs/promises";
import path from "node:path";
import { preview } from "vite";
import { chromium } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "..");
const PDF_DIST = path.join(ROOT, "dist", "catalogo-camisas.pdf");
const PDF_PUBLIC = path.join(ROOT, "public", "catalogo-camisas.pdf");

console.log("[1/5] Gerando build de produção...");
execSync("npm run build", { cwd: ROOT, stdio: "inherit" });

console.log("[2/5] Verificando navegador do Playwright...");
execSync("npx playwright install chromium", { cwd: ROOT, stdio: "inherit" });

console.log("[3/5] Iniciando servidor temporário...");
const server = await preview({
  root: ROOT,
  preview: { port: 4973, strictPort: false },
  logLevel: "silent",
});
const base = server.resolvedUrls.local[0];
const url = new URL("/catalogo", base).href;

console.log(`[4/5] Renderizando ${url} ...`);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });

  /* Aguarda todas as fontes e imagens antes de imprimir */
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() =>
    Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0)
  );

  console.log("[5/5] Gerando PDF...");
  await page.pdf({
    path: PDF_DIST,
    format: "A4",
    landscape: false,
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
} finally {
  await browser.close();
  await server.close();
}

/* Copia para public/ para que o botão "Baixar catálogo em PDF"
   funcione no dev server e em builds futuras. */
await copyFile(PDF_DIST, PDF_PUBLIC);

const { size } = await stat(PDF_DIST);
console.log(`\nPDF gerado: ${path.relative(ROOT, PDF_DIST)} (${(size / 1024 / 1024).toFixed(1)} MB)`);
console.log(`Cópia:      ${path.relative(ROOT, PDF_PUBLIC)}`);
