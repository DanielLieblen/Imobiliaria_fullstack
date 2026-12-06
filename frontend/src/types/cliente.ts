// src/types/cliente.ts
export interface ClienteResponse {
  id: number;
  nomeCliente: string;
  cpf: string;
  telefone: string;
  email: string;
  dataNascimento: string; // No JSON, o LocalDate do Java vira uma string "YYYY-MM-DD"
}

export interface ClienteRequest {
  nomeCliente: string;
  cpf: string;
  telefone: string;
  email: string;
  dataNascimento: string;
}

//os tipos sao basicamente o formato dos dados
//e nesse caso aqui estou fazendo a tradução entre a ClienteRequestDTO
//e o ClienteResponseDTO do Java para o ts e vice versa
