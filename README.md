# MantoStore — Catálogo de Camisas de Futebol

Landing page de conversão + catálogo para impressão/PDF com os 9 modelos de
**Athletico Paranaense, Corinthians, Flamengo e Palmeiras**, usando fotos reais
de cada peça. Construída com **React 19 + Vite 7 + Tailwind CSS 4**.

## Como rodar

```
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # build de produção em dist/
npm run preview  # serve a build localmente
npm run images   # (re)gera as imagens WebP/JPEG a partir de source-assets/
npm run pdf      # build + gera dist/catalogo-camisas.pdf via Playwright
```

## Configuração obrigatória

Em [src/config.js](src/config.js):

```js
export const WHATSAPP_NUMBER = "55SEUNUMEROAQUI"; // ex.: "5511999998888"
export const INSTAGRAM_URL = "https://instagram.com/";
export const INSTAGRAM_HANDLE = "@mantostore";
```

Todos os CTAs (menu, hero, cards, modal, CTA final, rodapé e botão flutuante)
usam esse número, cada um com mensagem personalizada por produto.
Depois de configurar, rode `npm run pdf` de novo para o catálogo sair com o
número correto.

## Produtos e imagens

- **Fonte única de dados:** [src/data/products.js](src/data/products.js) — os 9
  produtos com slug, nome, time, nome institucional, ano, cor, galeria, alt e
  mensagem de WhatsApp. Landing e catálogo PDF consomem a mesma estrutura.
- **Originais:** `source-assets/{pasta-do-zip}/` (não são publicados).
- **Otimizadas:** `public/img/produtos/{slug}/` geradas por
  [scripts/process-images.mjs](scripts/process-images.mjs):
  - `principal.webp`, `01.webp`, `02.webp`… — cards, ~800px
  - `*-lg.webp` — galeria ampliada, ~1600px
  - `*-cat.jpg` / `*-thumb.jpg` — variantes JPEG do catálogo impresso
    (JPEG é embutido no PDF sem re-encode, mantendo o arquivo leve)
- As dimensões de cada imagem ficam em `src/data/gallery.gen.json`
  (gerado — não edite à mão).

Para adicionar um produto: coloque a pasta de fotos em `source-assets/`,
registre-a em `PRODUCTS` no `scripts/process-images.mjs` e em
`src/data/products.js`, e rode `npm run images`.

## Catálogo em PDF

- Visualização para impressão: **/catalogo** (A4 vertical, capa + produtos
  agrupados por time, 2 por página, rodapé com paginação).
- `npm run pdf` gera `dist/catalogo-camisas.pdf` e copia para
  `public/catalogo-camisas.pdf` — é esse arquivo que o botão
  “Baixar catálogo em PDF” da landing baixa.
- Em desenvolvimento, se o PDF ainda não existir, o botão abre a versão
  para impressão (/catalogo).

## Estrutura

```
index.html                        — casca HTML, SEO, preload do hero
scripts/
  process-images.mjs              — pipeline de imagens (sharp)
  generate-catalog-pdf.mjs        — geração do PDF (Playwright)
  verify.mjs                      — verificação automatizada (screenshots, filtros, modal)
src/
  config.js                       — WhatsApp, nome da loja, Instagram (EDITE AQUI)
  data/products.js                — fonte única dos 9 produtos
  data/gallery.gen.json           — dimensões das imagens (gerado)
  components/
    Hero, TrustBar, Products, TeamFilter, ProductCard,
    ProductGalleryModal (lazy), Benefits, Steps, CtaFinal, Faq,
    Header, Footer, WhatsFloat, SeoJsonLd,
    CatalogPage (lazy) + CatalogProduct + catalog.css
source-assets/                    — fotos originais dos ZIPs (não publicadas)
public/img/produtos/{slug}/       — imagens otimizadas
versao-html-estatica/             — versão antiga em HTML puro (pode apagar)
```

## Publicação

`npm run build && npm run pdf` e hospede a pasta `dist/` (Vercel, Netlify,
Cloudflare Pages etc.). O PDF já sai dentro de `dist/`.

## Aviso de conteúdo

As marcas, escudos e nomes de clubes pertencem aos seus respectivos
proprietários. A página não exibe preços, estoque, tamanhos ou alegações de
licenciamento — tudo é tratado como “sob consulta” no atendimento.
