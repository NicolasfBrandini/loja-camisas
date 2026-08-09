# Kratz Club — como adicionar uma nova camisa com várias fotos

## 1. Crie uma pasta para o modelo

Use de preferência o mesmo texto do `id`, sem espaços ou acentos:

```text
public/img/camisa-azul-2026/
```

## 2. Coloque todas as fotos na pasta

Exemplo:

```text
public/img/camisa-azul-2026/01.webp
public/img/camisa-azul-2026/02.webp
public/img/camisa-azul-2026/03.webp
```

## 3. Adicione o item ao JSON

Abra `src/data/camisas.json` e inclua:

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
    "Informação adicional 1",
    "Informação adicional 2"
  ],
  "disponivel": true,
  "destaque": false
}
```

A ordem das imagens no array é a ordem exibida no carrossel e nas miniaturas do modal. A primeira também será usada no banner quando `destaque` estiver como `true`.

## Modal de detalhes

Não é necessário cadastrar o modal separadamente. Toda camisa do JSON recebe automaticamente:

- imagem ampliada ao clicar em qualquer foto;
- navegação entre todas as imagens;
- miniaturas clicáveis;
- descrição;
- tamanhos;
- conteúdo opcional de `detalhes`;
- botão de consulta no WhatsApp.

Se você não quiser informações extras, simplesmente remova o campo `detalhes`.

## Controles úteis

- `"disponivel": true`: mostra a camisa.
- `"disponivel": false`: mantém o cadastro, mas oculta a camisa.
- `"destaque": true`: usa a primeira foto no banner; no máximo três itens.
- Remova `selo` caso não queira a faixa de novidade.

## Atenção ao JSON

- Cada item precisa ser separado por vírgula.
- O último item não pode terminar com vírgula.
- Os textos precisam estar entre aspas duplas.
- O `id` não pode se repetir.
- `imagens` precisa ter pelo menos um caminho válido.
- `detalhes`, quando usado, deve ser uma lista de textos.
