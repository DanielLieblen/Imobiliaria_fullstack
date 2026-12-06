import { api } from "./api";
import type { ClienteRequest, ClienteResponse } from "../types/cliente";
//os imports dos tipos que sao as traduções do bagulho
//tem que colocar o type na frente porque tem que explicitar
//que estamos importando um tipo em vez de um valor

//o Axios já ta configurado com o header Basic Auth lá no api.ts
export const ClienteService = {
  listarTodos: async (): Promise<ClienteResponse[]> => {
    const response = await api.get("./clientes");
    //aqui recebe um HTML GET
    return response.data;
    //fica esperando a respostas da pagina de cliente ts do type
    //e retorna com dados
  },

  criar: async (cliente: ClienteRequest): Promise<ClienteResponse[]> => {
    const response = await api.post("./clientes", cliente);
    //aqui faz o post do HTML
    return response.data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/clientes/${id}`);
    //pra fazer o delete do html precisa  apenas buscar o id e repassar ele como um parametro na url
  },
};
