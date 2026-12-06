// src/pages/Imoveis.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import { ImovelService } from "../api/imovelService";
import type { ImovelRequest, ImovelResponse } from "../types/imovel";

export function Imoveis() {
  const [imoveis, setImoveis] = useState<ImovelResponse[]>([]);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [modalAberto, setModalAberto] = useState(false);
  const [erro, setErro] = useState("");

  // Formulário
  const [formData, setFormData] = useState<ImovelRequest>({
    tipoImovel: "Casa",
    endereco: "",
    cep: "",
    cidade: "",
    dormitorios: 1,
    banheiros: 1,
    suites: 0,
    metragem: 0,
    valorAluguel: 0,
    observacao: "",
  });

  async function carregarImoveis() {
    try {
      // Busca 5 itens por página (você pode mudar para 10)
      const dados = await ImovelService.listarPaginado(paginaAtual, 5);
      setImoveis(dados.content); // O array de imóveis fica dentro de 'content'
      setTotalPaginas(dados.totalPages);
    } catch (error) {
      console.error("Erro ao buscar imóveis", error);
    }
  }

  // O array [paginaAtual] significa: "toda vez que a página mudar, busque de novo"
  useEffect(() => {
    carregarImoveis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paginaAtual]);

  async function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      // Como os inputs de HTML retornam string, a gente converte os números com Number()
      const dadosFormatados = {
        ...formData,
        dormitorios: Number(formData.dormitorios),
        banheiros: Number(formData.banheiros),
        suites: Number(formData.suites),
        metragem: Number(formData.metragem),
        valorAluguel: Number(formData.valorAluguel),
      };

      await ImovelService.criar(dadosFormatados);
      setModalAberto(false);
      setPaginaAtual(0); // Volta para a primeira página para ver o novo
      carregarImoveis();
    } catch (error) {
      // Mostra o erro exato do back-end (Bean Validation ou Regra de Negócio)
      if (axios.isAxiosError(error)) {
        // Se for erro de validação (400), pega a lista de erros
        if (error.response?.data?.erros) {
          setErro(error.response.data.erros[0].mensagem);
        }
        // Se for erro de regra de negócio (409), pega a mensagem simples
        else if (error.response?.data?.mensagem) {
          setErro(error.response.data.mensagem);
        }
        // Se for outro erro (500), mostra o status
        else {
          setErro(`Erro inesperado: ${error.response?.status}`);
        }
      } else {
        setErro("Erro de conexão com o servidor.");
      }
      console.error("Erro completo:", error); // Isso vai mostrar no F12 Console
    }
  }

  async function handleDeletar(id: number) {
    if (window.confirm("Tem certeza que deseja deletar este imóvel?")) {
      try {
        await ImovelService.deletar(id);
        carregarImoveis();
      } catch (error) {
        // Aqui o back-end barra se tiver locação ativa (Regra do Lab 02)
        if (axios.isAxiosError(error) && error.response?.data?.mensagem) {
          alert(error.response.data.mensagem);
        } else {
          alert("Erro ao deletar imóvel.");
        }
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Imóveis</h1>
        <button
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold transition"
        >
          + Novo Imóvel
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4">Tipo</th>
              <th className="p-4">Cidade</th>
              <th className="p-4">Endereço</th>
              <th className="p-4">Quartos</th>
              <th className="p-4">Valor Diária</th>
              <th className="p-4">Ações</th>
            </tr>
          </thead>
          <tbody>
            {imoveis.map((imovel) => (
              <tr key={imovel.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{imovel.tipoImovel}</td>
                <td className="p-4">{imovel.cidade}</td>
                <td className="p-4">{imovel.endereco}</td>
                <td className="p-4">{imovel.dormitorios}</td>
                <td className="p-4">R$ {imovel.valorAluguel.toFixed(2)}</td>
                <td className="p-4">
                  <button
                    onClick={() => handleDeletar(imovel.id)}
                    className="text-red-500 hover:underline"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {imoveis.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  Nenhum imóvel cadastrado nesta página.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Controles de Paginação */}
      <div className="flex justify-between items-center mt-4 bg-white p-4 rounded shadow">
        <button
          disabled={paginaAtual === 0}
          onClick={() => setPaginaAtual(paginaAtual - 1)}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded disabled:opacity-50"
        >
          Anterior
        </button>
        <span className="text-gray-700 font-bold">
          Página {paginaAtual + 1} de {totalPaginas === 0 ? 1 : totalPaginas}
        </span>
        <button
          disabled={paginaAtual === totalPaginas - 1 || totalPaginas === 0}
          onClick={() => setPaginaAtual(paginaAtual + 1)}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded disabled:opacity-50"
        >
          Próxima
        </button>
      </div>

      {/* Modal de Cadastro */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center overflow-y-auto">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl my-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Cadastrar Imóvel
            </h2>

            {erro && (
              <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
                {erro}
              </div>
            )}

            <form onSubmit={handleSalvar} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col col-span-2">
                <label className="text-sm text-gray-600 mb-1">
                  Tipo de Imóvel
                </label>
                <select
                  value={formData.tipoImovel}
                  onChange={(e) =>
                    setFormData({ ...formData, tipoImovel: e.target.value })
                  }
                  className="border p-2 rounded"
                >
                  <option value="Casa">Casa</option>
                  <option value="Apartamento">Apartamento</option>
                  <option value="Kitnet">Kitnet</option>
                  <option value="Comercial">Comercial</option>
                </select>
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm text-gray-600 mb-1">
                  Endereço Completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.endereco}
                  onChange={(e) =>
                    setFormData({ ...formData, endereco: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">CEP</label>
                <input
                  type="text"
                  required
                  value={formData.cep}
                  onChange={(e) =>
                    setFormData({ ...formData, cep: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Cidade</label>
                <input
                  type="text"
                  required
                  value={formData.cidade}
                  onChange={(e) =>
                    setFormData({ ...formData, cidade: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Dormitórios
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.dormitorios}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      dormitorios: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Banheiros</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.banheiros}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      banheiros: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Suítes</label>
                <input
                  type="number"
                  min="0"
                  value={formData.suites}
                  onChange={(e) =>
                    setFormData({ ...formData, suites: Number(e.target.value) })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Metragem (m²)
                </label>
                <input
                  type="number"
                  required
                  value={formData.metragem}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      metragem: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm text-gray-600 mb-1">
                  Valor da Diária (R$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.valorAluguel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      valorAluguel: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm text-gray-600 mb-1">
                  Observações
                </label>
                <textarea
                  value={formData.observacao}
                  onChange={(e) =>
                    setFormData({ ...formData, observacao: e.target.value })
                  }
                  className="border p-2 rounded"
                  rows={2}
                />
              </div>

              <div className="flex justify-end gap-2 mt-4 col-span-2">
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
