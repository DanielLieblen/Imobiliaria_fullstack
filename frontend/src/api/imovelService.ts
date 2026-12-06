import { api } from "./api";
import type {
  ImovelRequest,
  ImovelResponse,
  PageResponse,
} from "../types/imovel";

export const ImovelService = {
  listarPaginado: async (
    page: number,
    size: number,
  ): Promise<PageResponse<ImovelResponse>> => {
    const response = await api.get(`/imoveis?page=${page}&size=${size}`);
    //espera a resposta do servidor onde a requisição get é  pega a partir da url e retornada pra ca
    //basicamente pega um get do servidor com a pagina e o size a partir dessas variaveis da funcao async
    return response.data;
    //retorna os dados da resposta
  },

  criar: async (imovel: ImovelRequest): Promise<ImovelRequest> => {
    const response = await api.post("./imoveis", imovel);
    return response.data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/imoveis/${id}`);
  },
};
