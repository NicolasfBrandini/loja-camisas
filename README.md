# Kratz Club — React + TypeScript + catálogo JSON

Site da **Kratz Club** para catálogo de camisas de futebol, construído com **React, TypeScript, Vite e Tailwind CSS**.

O projeto mantém o catálogo em JSON, carrossel de fotos em cada camisa e modal ampliado com galeria e detalhes.

## Identidade visual

A identidade foi adaptada para a Kratz Club:

- nome da marca: **Kratz Club**;
- logo oficial em `public/brand/`;
- favicon com a logo;
- header preto;
- paleta preto, branco, vermelho e tons metálicos;
- hero com marca d'água da logo;
- textos e mensagens de WhatsApp atualizados;
- metadados/SEO atualizados para Kratz Club.

Arquivos da marca:

```text
public/brand/kratz-club-logo.png
public/brand/kratz-club-logo-original.png
public/brand/kratz-club-icon-192.png
public/brand/kratz-club-favicon.png
```

## Como rodar

```bash
npm install
npm run dev
```

Validações:

```bash
npm run typecheck
npm run build
```

## Configuração da loja

Edite:

```text
src/config.ts
```

Lá você pode alterar:

- número do WhatsApp;
- URL do Instagram;
- nome e tagline da marca;
- mensagem padrão de atendimento;
- caminhos dos arquivos da logo.

## Catálogo

As camisas continuam em:

```text
src/data/camisas.json
```

Cada objeto cria automaticamente um card no catálogo. O campo `imagens` recebe todas as fotos usadas no carrossel e no modal:

```json
{
  "id": "camisa-azul-2026",
  "nome": "Camisa Azul 2026",
  "imagens": [
    "/img/camisa-azul-2026/01.webp",
    "/img/camisa-azul-2026/02.webp",
    "/img/camisa-azul-2026/03.webp"
  ],
  "alt": "Camisa azul de futebol modelo 2026",
  "selo": "Novidade",
  "descricao": "Modelo disponível em tamanhos selecionados.",
  "tamanhos": ["P", "M", "G", "GG"],
  "detalhes": [
    "Acabamento visível nas fotos reais",
    "Consulte personalização e disponibilidade pelo WhatsApp"
  ],
  "disponivel": true,
  "destaque": false
}
```

## Carrossel + modal

Cada camisa possui:

- navegação por setas;
- swipe no celular;
- contador;
- clique/toque para ampliar;
- modal com foto grande;
- miniaturas;
- navegação por teclado;
- `ESC` para fechar;
- detalhes e tamanhos vindos do JSON;
- botão de consulta pelo WhatsApp.

O painel lateral do modal mantém o efeito inspirado no **Spotlight Card do React Bits**.

## Estrutura principal

```text
src/
  config.ts
  data/camisas.json
  types/camisa.ts
  utils/camisas.ts
  components/
    Logo.tsx
    Header.tsx
    Hero.tsx
    ImageCarousel.tsx
    ProductImageModal.tsx
    SpotlightCard.tsx
    Products.tsx
public/
  brand/
  img/
```
