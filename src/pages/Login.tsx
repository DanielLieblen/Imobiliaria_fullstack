// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useAuth } from "../hooks/useAuth";

export function Login() {
  const [nomeUsuario, setNomeUsuario] = useState(""); //forma do react de lembrar o que o usuario digita
  //se a variavel nomeUsuario mudar a tela atualiza sozinha
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate(); // Usado para redirecionar para o Dashboard
  const { login } = useAuth();

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    //faz um evento de formulario a partir do forms do HTML
    e.preventDefault(); // Evita que a página recarregue
    setErro("");

    // Transforma "admin:admin123" em uma string Base64
    const credenciaisBase64 = btoa(`${nomeUsuario}:${senha}`);

    try {
      // Tenta acessar uma rota protegida
      // 1. Testa a senha
      await api.get("/imoveis/todos", {
        headers: { Authorization: `Basic ${credenciaisBase64}` },
      });

      // 2. Pega os dados do usuário (perfis)
      const response = await api.get("/auth/me", {
        headers: { Authorization: `Basic ${credenciaisBase64}` },
      });

      // 3. Salva no contexto
      login(response.data, credenciaisBase64);
      // Se funcionou, salva no navegador
      // localStorage.setItem("@imobiliaria:auth", credenciaisBase64);

      // Manda o usuário para o dashboard
      navigate("/dashboard");
    } catch {
      //senao manda esse erro
      setErro("Usuário ou senha incorretos!");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form
        onSubmit={handleLogin}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Imobiliária Login
        </h1>

        {erro && <p className="text-red-400 mb-4 text-center">{erro}</p>}

        <div className="mb-4">
          <label className="block text-sm mb-2">Usuário</label>
          <input
            type="text"
            value={nomeUsuario}
            onChange={(e) => setNomeUsuario(e.target.value)}
            className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm mb-2">Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-bold transition"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
