/* ============================================================
   Processa as fotos originais de source-assets/ e gera as
   versões WebP otimizadas em public/img/produtos/{slug}/:

     principal.webp     — card, ~800px de largura
     principal-lg.webp  — ampliada, máx ~1600px de largura
     01.webp / 01-lg.webp, 02.webp / 02-lg.webp, ...

   Também emite src/data/gallery.gen.json com as dimensões de
   cada imagem (usadas nos atributos width/height).

   Uso: node scripts/process-images.mjs
   ============================================================ */

import { readdir, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "source-assets");
const OUT = path.join(ROOT, "public", "img", "produtos");
const GEN = path.join(ROOT, "src", "data", "gallery.gen.json");

const CARD_WIDTH = 800;
const LARGE_WIDTH = 1600;
const QUALITY = 82;

/* Variantes JPEG para o catálogo impresso/PDF: o Chromium embute
   JPEG sem re-encodar, o que mantém o PDF leve. */
const CAT_WIDTH = 800;
const CAT_QUALITY = 72;
const THUMB_WIDTH = 400;
const THUMB_QUALITY = 70;

/* slug do produto → pasta de origem + imagem principal */
const PRODUCTS = [
  { slug: "athletico-paranaense-branca",          dir: "athletico-branca",        principal: "athletico-branca-9.png" },
  { slug: "athletico-paranaense-rubro-negra-2025", dir: "athletico-vermelha-2025", principal: "athletico-vermelha-2025-2.png" },
  { slug: "athletico-paranaense-rubro-negra-2026", dir: "athletico-vermelha-2026", principal: "athletico-vermelha-2026-9.jpg" },
  { slug: "corinthians-branca-2026",              dir: "Corinthians-branca-2026", principal: "Corinthians-branca-2026-10.jpg" },
  { slug: "corinthians-preta-listrada-2026",      dir: "Corinthians-preta-2026",  principal: "Corinthians-preta-2026-9.png" },
  { slug: "flamengo-branca-2026",                 dir: "flamengo--branca-2026",   principal: "flamengo--branca-2026-11.jpg" },
  { slug: "flamengo-rubro-negra-2026",            dir: "flamengo--vermelha-2026", principal: "flamengo--vermelha-2026-1.jpg" },
  { slug: "palmeiras-branca-2026",                dir: "palmeiras-branca-2026",   principal: "palmeiras-branca-2026-1.jpg" },
  { slug: "palmeiras-verde-2026",                 dir: "palmeiras-verde-2026",    principal: "palmeiras-verde-2026-1.jpg" },
];

/* Normaliza nomes vindos dos ZIPs (ex.: "...-9].jpg" → "...-9.jpg") */
const normalize = (name) => name.replace(/[\[\]]/g, "");

/* Índice numérico do arquivo original, para ordenação estável */
const numOf = (name) => {
  const m = normalize(name).match(/-(\d+)\.\w+$/);
  return m ? parseInt(m[1], 10) : 0;
};

async function convert(srcPath, destPath, width, jpeg = false) {
  const pipeline = sharp(srcPath)
    .rotate() // respeita EXIF, sem alterar cores
    .resize({ width, withoutEnlargement: true });
  const out = await (jpeg
    ? pipeline.jpeg({ quality: destPath.includes("-thumb") ? THUMB_QUALITY : CAT_QUALITY, mozjpeg: true })
    : pipeline.webp({ quality: QUALITY })
  ).toFile(destPath);
  return { w: out.width, h: out.height };
}

const manifest = {};

await rm(OUT, { recursive: true, force: true });

for (const { slug, dir, principal } of PRODUCTS) {
  const srcDir = path.join(SOURCE, dir);
  const destDir = path.join(OUT, slug);
  await mkdir(destDir, { recursive: true });

  const files = (await readdir(srcDir))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort((a, b) => numOf(a) - numOf(b));

  const principalFile = files.find((f) => normalize(f) === normalize(principal));
  if (!principalFile) throw new Error(`Imagem principal não encontrada: ${dir}/${principal}`);

  const rest = files.filter((f) => f !== principalFile);
  const entries = [{ src: principalFile, name: "principal" }].concat(
    rest.map((src, i) => ({ src, name: String(i + 1).padStart(2, "0") }))
  );

  manifest[slug] = [];
  for (const { src, name } of entries) {
    const srcPath = path.join(srcDir, src);
    const card = await convert(srcPath, path.join(destDir, `${name}.webp`), CARD_WIDTH);
    const large = await convert(srcPath, path.join(destDir, `${name}-lg.webp`), LARGE_WIDTH);
    await convert(srcPath, path.join(destDir, `${name}-cat.jpg`), CAT_WIDTH, true);
    const thumb = await convert(srcPath, path.join(destDir, `${name}-thumb.jpg`), THUMB_WIDTH, true);
    manifest[slug].push({
      name,
      w: card.w, h: card.h,
      lgW: large.w, lgH: large.h,
      tW: thumb.w, tH: thumb.h,
    });
    console.log(`${slug}/${name}.webp  ${card.w}x${card.h}  (lg ${large.w}x${large.h})  <- ${src}`);
  }
}

await mkdir(path.dirname(GEN), { recursive: true });
await writeFile(GEN, JSON.stringify(manifest, null, 2));
console.log(`\nManifesto gravado em ${path.relative(ROOT, GEN)}`);
