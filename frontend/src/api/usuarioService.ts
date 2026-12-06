import { api } from "./api";
import type { UsuarioRequest, UsuarioResponse } from "../types/usuario";

export const UsuarioService = {
  listarTodos: async (): Promise<UsuarioResponse[]> => {
    const response = await api.get("/usuarios");
    return response.data;
  },

  criar: async (usuario: UsuarioRequest): Promise<UsuarioResponse> => {
    const response = await api.post("/usuarios", usuario);
    return response.data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/usuarios/${id}`);
  },
};
