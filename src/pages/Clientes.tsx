// src/pages/Clientes.tsx
import { useEffect, useState } from "react";
import axios from "axios"; //Importando o axios para tratar o erro
import { ClienteService } from "../api/clienteService";
import type { ClienteRequest, ClienteResponse } from "../types/cliente";
//tem que colocar o type na frente porque tem que explicitar
//que estamos importando um tipo em vez de um valor

export function Clientes() {
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [modalAberto, setModalAberto] = useState(false);

  // Estado para controlar o formulário
  const [formData, setFormData] = useState<ClienteRequest>({
    nomeCliente: "",
    cpf: "",
    telefone: "",
    email: "",
    dataNascimento: "",
  });
  const [erro, setErro] = useState("");

  // Busca os clientes assim que a tela abre
  async function carregarClientes() {
    try {
      const dados = await ClienteService.listarTodos();
      setClientes(dados);
    } catch (error) {
      console.error("Erro ao buscar clientes", error);
    }
  }

  useEffect(() => {
    carregarClientes();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // O array vazio [] significa "execute apenas uma vez quando a tela carregar"
  //o comentario do carregarClientes diz aos ESLint para ignorar o aviso do setState neste caso

  async function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      await ClienteService.criar(formData);
      setModalAberto(false); // Fecha o modal
      setFormData({
        nomeCliente: "",
        cpf: "",
        telefone: "",
        email: "",
        dataNascimento: "",
      }); // Limpa o form
      carregarClientes(); // Atualiza a tabela
    } catch (error) {
      // Pega a mensagem de erro do nosso ApiExceptionHandler (Bean Validation)
      if (axios.isAxiosError(error) && error.response?.data?.erros) {
        setErro(error.response.data.erros[0].mensagem);
      } else {
        setErro("Erro ao salvar cliente. Verifique os dados");
      }
    }
  }

  async function handleDeletar(id: number) {
    if (window.confirm("Tem certeza que deseja deletar este cliente?")) {
      try {
        await ClienteService.deletar(id);
        carregarClientes();
      } catch {
        //removendo o (error) pro fresco do EsLint não frescar com minha cara
        alert("Erro ao deletar. O cliente pode ter locações vinculadas.");
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Clientes</h1>
        <button
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold transition"
        >
          + Novo Cliente
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4">Nome</th>
              <th className="p-4">CPF</th>
              <th className="p-4">Telefone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{cliente.nomeCliente}</td>
                <td className="p-4">{cliente.cpf}</td>
                <td className="p-4">{cliente.telefone}</td>
                <td className="p-4">{cliente.email}</td>
                <td className="p-4">
                  <button
                    onClick={() => handleDeletar(cliente.id)}
                    className="text-red-500 hover:underline"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Nenhum cliente cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Cadastro */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Cadastrar Cliente
            </h2>

            {erro && (
              <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
                {erro}
              </div>
            )}

            <form onSubmit={handleSalvar} className="space-y-4">
              <input
                type="text"
                placeholder="Nome Completo"
                required
                value={formData.nomeCliente}
                onChange={(e) =>
                  setFormData({ ...formData, nomeCliente: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="CPF"
                required
                value={formData.cpf}
                onChange={(e) =>
                  setFormData({ ...formData, cpf: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Telefone (99) 99999-9999"
                required
                value={formData.telefone}
                onChange={(e) =>
                  setFormData({ ...formData, telefone: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              <input
                type="date"
                required
                value={formData.dataNascimento}
                onChange={(e) =>
                  setFormData({ ...formData, dataNascimento: e.target.value })
                }
                className="w-full border p-2 rounded"
              />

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
