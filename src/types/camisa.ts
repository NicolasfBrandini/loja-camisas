export interface Camisa {
  id: string;
  nome: string;
  imagens: string[];
  alt: string;
  selo?: string;
  descricao?: string;
  tamanhos?: string[];
  detalhes?: string[];
  disponivel: boolean;
  destaque?: boolean;
  legendaDestaque?: string;
}
