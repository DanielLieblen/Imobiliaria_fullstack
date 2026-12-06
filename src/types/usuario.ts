

export interface UsuarioRequest {
  nomeUsuario: string;
  senha: string;
  perfis: string[]; // Ex: ["ADMIN"] ou ["CLIENTE"]
}

export interface UsuarioResponse {
  id: number;
  nomeUsuario: string;
  ativo: boolean;
  perfis: string[]; // O Java devolve como um array de strings
}