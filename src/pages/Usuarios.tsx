import { useEffect, useState } from "react";
import axios from "axios";
import { UsuarioService } from "../api/usuarioService";
import type { UsuarioRequest, UsuarioResponse } from "../types/usuario";

export function Usuarios() {
  const [usuarios, setUsuarios] = useState<UsuarioResponse[]>([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [erro, setErro] = useState("");

  // Estado do formulário
  const [formData, setFormData] = useState<UsuarioRequest>({
    nomeUsuario: "",
    senha: "",
    perfis: ["CLIENTE"], // Por padrão, novo usuário é CLIENTE
  });

  async function carregarUsuarios() {
    try {
      const dados = await UsuarioService.listarTodos();
      setUsuarios(dados);
    } catch (error) {
      console.error("Erro ao buscar usuários", error);
    }
  }

  useEffect(() => {
    carregarUsuarios();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      // O back-end espera um Set<String> para perfis. O nosso formData.perfis já é um array de 1 item.
      await UsuarioService.criar(formData);
      setModalAberto(false);
      setFormData({ nomeUsuario: "", senha: "", perfis: ["CLIENTE"] });
      carregarUsuarios();
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data?.mensagem) {
        setErro(error.response.data.mensagem); // Ex: "Usuário já existe"
      } else if (axios.isAxiosError(error) && error.response?.data?.erros) {
        setErro(error.response.data.erros[0].mensagem); // Erros de validação (ex: senha curta)
      } else {
        setErro("Erro ao salvar usuário.");
      }
    }
  }

  async function handleDeletar(id: number, nomeUsuario: string) {
    if (nomeUsuario === "admin") {
      alert("O administrador principal não pode ser excluído.");
      return;
    }

    if (
      window.confirm(`Tem certeza que deseja deletar o usuário ${nomeUsuario}?`)
    ) {
      try {
        await UsuarioService.deletar(id);
        carregarUsuarios();
      } catch {
        alert(
          "Erro ao deletar usuário. Ele pode estar vinculado a um cliente.",
        );
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Usuários do Sistema
        </h1>
        <button
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold transition"
        >
          + Novo Usuário
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Nome de Usuário</th>
              <th className="p-4">Perfil</th>
              <th className="p-4">Status</th>
              <th className="p-4">Ações</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{user.id}</td>
                <td className="p-4 font-bold">{user.nomeUsuario}</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {user.perfis.join(", ")}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${user.ativo ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {user.ativo ? "ATIVO" : "INATIVO"}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleDeletar(user.id, user.nomeUsuario)}
                    className={`hover:underline ${user.nomeUsuario === "admin" ? "text-gray-400 cursor-not-allowed" : "text-red-500"}`}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de Cadastro */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Cadastrar Usuário
            </h2>

            {erro && (
              <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
                {erro}
              </div>
            )}

            <form onSubmit={handleSalvar} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Nome de Usuário (Login)
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={formData.nomeUsuario}
                  onChange={(e) =>
                    setFormData({ ...formData, nomeUsuario: e.target.value })
                  }
                  className="w-full border p-2 rounded text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Senha (mínimo 6 caracteres)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={formData.senha}
                  onChange={(e) =>
                    setFormData({ ...formData, senha: e.target.value })
                  }
                  className="w-full border p-2 rounded text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Perfil de Acesso
                </label>
                <select
                  value={formData.perfis[0]}
                  onChange={(e) =>
                    setFormData({ ...formData, perfis: [e.target.value] })
                  }
                  className="w-full border p-2 rounded text-gray-800"
                >
                  <option value="ADMIN">ADMIN (Acesso Total)</option>
                  <option value="ATENDENTE">ATENDENTE (Gestão)</option>
                  <option value="CLIENTE">CLIENTE (Apenas Consultas)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
