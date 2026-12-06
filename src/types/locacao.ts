// É a mesma estrutura que está no Java (ClienteResumoDTO e ImovelResumoDTO)
interface ResumoCliente {
  id: number;
  nomeCliente: string;
}

interface ResumoImovel {
  id: number;
  tipoImovel: string;
  cidade: string;
}

export interface LocacaoRequest {
  inquilinoId: number;
  imovelId: number;
  dataInicio: string;
  dataFim: string;
  diaVencimento: number;
  percMulta: number;
  valorAluguel: number;
  observacao: string;
}

export interface LocacaoResponse {
  id: number;
  inquilino: ResumoCliente;
  imovel: ResumoImovel;
  ativo: boolean;
  dataInicio: string;
  dataFim: string;
  diaVencimento: number;
  percMulta: number;
  valorAluguel: number;
  valorTotal: number;
  observacao: string;
}
