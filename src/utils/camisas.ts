import catalogoJson from "../data/camisas.json";
import type { Camisa } from "../types/camisa";

function validarCamisa(valor: unknown, indice: number): Camisa {
  if (!valor || typeof valor !== "object") {
    throw new Error(`Item ${indice + 1} de camisas.json não é um objeto válido.`);
  }

  const camisa = valor as Partial<Camisa>;
  const camposTexto: Array<keyof Pick<Camisa, "id" | "nome" | "alt">> = [
    "id",
    "nome",
    "alt",
  ];

  for (const campo of camposTexto) {
    if (typeof camisa[campo] !== "string" || !camisa[campo]?.trim()) {
      throw new Error(
        `Campo obrigatório "${campo}" ausente ou inválido no item ${indice + 1} de camisas.json.`,
      );
    }
  }

  if (typeof camisa.disponivel !== "boolean") {
    throw new Error(
      `Campo obrigatório "disponivel" deve ser true ou false no item ${indice + 1} de camisas.json.`,
    );
  }

  if (
    !Array.isArray(camisa.imagens) ||
    camisa.imagens.length === 0 ||
    camisa.imagens.some((imagem) => typeof imagem !== "string" || !imagem.trim())
  ) {
    throw new Error(
      `O item ${indice + 1} de camisas.json precisa ter pelo menos uma imagem válida em "imagens".`,
    );
  }

  if (
    camisa.detalhes !== undefined &&
    (!Array.isArray(camisa.detalhes) ||
      camisa.detalhes.some(
        (detalhe) => typeof detalhe !== "string" || !detalhe.trim(),
      ))
  ) {
    throw new Error(
      `Campo opcional "detalhes" deve ser uma lista de textos válidos no item ${indice + 1} de camisas.json.`,
    );
  }

  return camisa as Camisa;
}

const camisasValidadas = (catalogoJson as unknown[]).map(validarCamisa);
const ids = new Set<string>();

for (const camisa of camisasValidadas) {
  if (ids.has(camisa.id)) {
    throw new Error(`O id "${camisa.id}" está duplicado em camisas.json.`);
  }
  ids.add(camisa.id);
}

export const CAMISAS: Camisa[] = camisasValidadas;
export const CAMISAS_DISPONIVEIS = CAMISAS.filter((camisa) => camisa.disponivel);
export const CAMISAS_DESTAQUE = CAMISAS_DISPONIVEIS.filter(
  (camisa) => camisa.destaque,
).slice(0, 3);
