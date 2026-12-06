// src/api/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080", // A URL do seu Spring Boot
});

// Interceptador: Antes de qualquer requisição sair, ele passa aqui
api.interceptors.request.use((config) => {
  // Pega o que foi salvo no Login
  const usuarioSalvo = localStorage.getItem("@imobiliaria:auth");

  if (usuarioSalvo) {
    // Adiciona o Header Authorization: Basic base64(user:pass)
    config.headers.Authorization = `Basic ${usuarioSalvo}`;
  }

  return config;
});
