import { useEffect, useState } from "react";
import axios from "axios";
import { LocacaoService } from "../api/locacaoService";
import type { LocacaoResponse, LocacaoRequest } from "../types/locacao";
import type { ClienteResponse } from "../types/cliente";
import type { ImovelResponse } from "../types/imovel";
import { useAuth } from "../hooks/useAuth";

export function Locacoes() {
  const [locacoes, setLocacoes] = useState<LocacaoResponse[]>([]);
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [imoveis, setImoveis] = useState<ImovelResponse[]>([]);
  const { usuario } = useAuth();
  const isCliente = usuario?.perfis.includes("CLIENTE");

  const [modalAberto, setModalAberto] = useState(false);
  const [erro, setErro] = useState("");

  // Estado do formulário
  const [formData, setFormData] = useState<LocacaoRequest>({
    inquilinoId: 0,
    imovelId: 0,
    dataInicio: "",
    dataFim: "",
    diaVencimento: 5,
    percMulta: 2.0,
    valorAluguel: 0,
    observacao: "",
  });

  async function carregarDados() {
    try {
      // 1. Todo mundo pode buscar as locações (o back-end vai filtrar o que o cliente pode ver)
      const dadosLocacoes = await LocacaoService.listarTodas();
      setLocacoes(dadosLocacoes);

      // 2. SÓ busca clientes e imóveis para os selects se NÃO for cliente
      if (!isCliente) {
        //confirma se  NAO é cliente
        const [dadosClientes, dadosImoveis] = await Promise.all([
          LocacaoService.buscarClientesParaSelect(),
          LocacaoService.buscarImoveisParaSelect(),
        ]);
        setClientes(dadosClientes);
        setImoveis(dadosImoveis);
      }
    } catch (error) {
      console.error("Erro ao buscar dados", error);
    }
  }

  useEffect(() => {
    carregarDados();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); //execute apenas uma vez quando a tela carregar

  async function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    if (formData.inquilinoId === 0 || formData.imovelId === 0) {
      setErro("Por favor, selecione um inquilino e um imovel");
      return;
    }

    try {
      await LocacaoService.criar(formData);
      setModalAberto(false);
      carregarDados(); //atualiza a tabela
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data?.mensagem) {
        //pega os erros de regra de negocio do java (por exemplo conflito de datas)
        setErro(error.response.data.mensagem);
      } else {
        setErro("Erro ao criar locacao. Verifique os dados.");
      }
    }
  }

  async function handleDeletar(id: number) {
    if (window.confirm("Tem certeza que deseja deletar esta locação?")) {
      try {
        await LocacaoService.deletar(id);
        carregarDados();
      } catch {
        alert("Erro ao deletar. Pode haver aluguéis vinculados.");
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Locações</h1>

        {/* Esconde o botão de criar se for CLIENTE */}
        {!isCliente && (
          <button
            onClick={() => setModalAberto(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold transition"
          >
            + Nova Locação
          </button>
        )}
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4">Inquilino</th>
              <th className="p-4">Imóvel</th>
              <th className="p-4">Início</th>
              <th className="p-4">Fim</th>
              <th className="p-4">Valor Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Ações</th>
            </tr>
          </thead>
          <tbody>
            {locacoes.map((locacao) => (
              <tr key={locacao.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{locacao.inquilino?.nomeCliente}</td>
                <td className="p-4">
                  {locacao.imovel?.tipoImovel} - {locacao.imovel?.cidade}
                </td>
                <td className="p-4">
                  {new Date(locacao.dataInicio).toLocaleDateString("pt-BR", {
                    timeZone: "UTC",
                  })}
                </td>
                <td className="p-4">
                  {new Date(locacao.dataFim).toLocaleDateString("pt-BR", {
                    timeZone: "UTC",
                  })}
                </td>
                <td className="p-4 text-green-600 font-bold">
                  R$ {locacao.valorTotal?.toFixed(2)}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${locacao.ativo ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {locacao.ativo ? "ATIVA" : "INATIVA"}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleDeletar(locacao.id)}
                    className="text-red-500 hover:underline"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {locacoes.length === 0 && (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-500">
                  Nenhuma locação cadastrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Cadastro */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center overflow-y-auto">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl my-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Nova Locação
            </h2>

            {erro && (
              <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
                {erro}
              </div>
            )}

            <form onSubmit={handleSalvar} className="grid grid-cols-2 gap-4">
              {/* SELECT DE INQUILINO */}
              <div className="col-span-2 flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Inquilino</label>
                <select
                  required
                  value={formData.inquilinoId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      inquilinoId: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                >
                  <option value={0}>Selecione um cliente...</option>
                  {clientes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nomeCliente} (CPF: {c.cpf})
                    </option>
                  ))}
                </select>
              </div>

              {/* SELECT DE IMÓVEL */}
              <div className="col-span-2 flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Imóvel</label>
                <select
                  required
                  value={formData.imovelId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      imovelId: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                >
                  <option value={0}>Selecione um imóvel...</option>
                  {imoveis.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.tipoImovel} - {i.cidade} (R$ {i.valorAluguel}/dia)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Data de Início
                </label>
                <input
                  type="date"
                  required
                  value={formData.dataInicio}
                  onChange={(e) =>
                    setFormData({ ...formData, dataInicio: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Data de Fim
                </label>
                <input
                  type="date"
                  required
                  value={formData.dataFim}
                  onChange={(e) =>
                    setFormData({ ...formData, dataFim: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Dia do Vencimento
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="31"
                  value={formData.diaVencimento}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      diaVencimento: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">
                  Multa por Atraso (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.percMulta}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      percMulta: Number(e.target.value),
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm text-gray-600 mb-1">
                  Valor Mensal (R$)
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
                  Salvar Locação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
