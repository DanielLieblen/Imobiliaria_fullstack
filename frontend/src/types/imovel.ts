// src/types/imovel.ts

export interface ImovelRequest {
  tipoImovel: string;
  endereco: string;
  cep: string;
  cidade: string;
  dormitorios: number;
  banheiros: number;
  suites: number;
  metragem: number;
  valorAluguel: number;
  observacao: string;
}

export interface ImovelResponse extends ImovelRequest {
  id: number;
}

// O Spring Data devolve essa estrutura quando usamos Page<T>
export interface PageResponse<T> {
  //pra fazer a paginação
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number; // A página atual (0-based)
}
