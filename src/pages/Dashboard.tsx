// src/pages/Dashboard.tsx
import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const navigate = useNavigate(); //vai usar as credenciais previamente salvas do react router

  function handleLogout() {
    // Limpa a autenticação e volta para o login
    localStorage.removeItem("@imobiliaria:auth");
    navigate("/");
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar / Menu Lateral */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold text-center border-b border-gray-700">
          Imobiliária
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition">
            📊 Visão Geral
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition">
            👥 Clientes
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition">
            🏠 Imóveis
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition">
            📝 Locações
          </button>
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded font-bold transition"
          >
            Sair
          </button>
        </div>
      </aside>

      {/* Área Principal de Conteúdo */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Bem-vindo ao Sistema
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600">
            Selecione uma opção no menu ao lado para começar a gerenciar os
            dados da imobiliária.
          </p>
        </div>
      </main>
    </div>
  );
}
