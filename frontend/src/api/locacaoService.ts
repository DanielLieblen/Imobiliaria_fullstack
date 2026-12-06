import { api } from "./api";
import type { LocacaoRequest, LocacaoResponse } from "../types/locacao";
import { ClienteService } from "./clienteService";
import { ImovelService } from "./imovelService";

export const LocacaoService = {
  listarTodas: async (): Promise<LocacaoResponse[]> => {
    const response = await api.get("/locacoes");
    return response.data;
  },

  criar: async (locacao: LocacaoRequest): Promise<LocacaoResponse> => {
    const response = await api.post("/locacoes", locacao);
    return response.data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/locacoes/${id}`);
  },

  //funcoes auxiliares para preencher os selects do formulario
  buscarClientesParaSelect: async () => {
    return await ClienteService.listarTodos();
  },

  buscarImoveisParaSelect: async () => {
    //buscando a pagina 0, com 100 imoveis, só para ter opções no select
    const page = await ImovelService.listarPaginado(0, 100);
    return page.content;
  },
};
