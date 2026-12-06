// src/layouts/DashboardLayout.tsx
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function DashboardLayout() {
  const navigate = useNavigate();
  const { usuario, logout } = useAuth();

  function handleLogout() {
    logout();
    //deixa de usar localstorage e começa a usar a autenticação do react e do banco
    //localStorage.removeItem("@imobiliaria:auth");
    navigate("/");
  }

  const isAdmin = usuario?.perfis.includes("ADMIN");
  const isAdminOrAtendente =
    usuario?.perfis.includes("ADMIN") || usuario?.perfis.includes("ATENDENTE");

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* O MENU LATERAL */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold text-center border-b border-gray-700">
          Imobiliária
        </div>

        <div className="p-4 text-sm text-gray-400 border-b border-gray-700">
          Logado como: <br />
          <strong className="text-white">{usuario?.nomeUsuario}</strong>
          <span className="block text-xs text-blue-400 mt-1">
            {usuario?.perfis.join(", ")}
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/dashboard"
            className="block px-4 py-2 hover:bg-gray-700 rounded transition"
          >
            📊 Visão Geral
          </Link>

          {/* Os outros links entram aqui depois */}

          <Link
            to="/imoveis"
            className="block px-4 py-2 hover:bg-gray-700 rounded transition"
          >
            🏠 Imóveis
          </Link>

          <Link
            to="/locacoes"
            className="block px-4 py-2 hover:bg-gray-700 rounded transition"
          >
            📝 Locações
          </Link>

          {/* SÓ ADMIN E ATENDENTE */}
          {isAdminOrAtendente && (
            <Link
              to="/clientes"
              className="block px-4 py-2 hover:bg-gray-700 rounded transition"
            >
              👥 Clientes
            </Link>
          )}

          {/* SÓ ADMIN */}
          {isAdmin && (
            <Link
              to="/usuarios"
              className="block px-4 py-2 hover:bg-gray-700 rounded transition text-blue-400"
            >
              🔐 Usuários
            </Link>
          )}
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

      {/* ÁREA ONDE AS PÁGINAS APARECEM */}
      <main className="flex-1 p-8">
        {/* É AQUI que o React coloca a tela de Clientes ou a de Dashboard! */}
        <Outlet />
      </main>
    </div>
  );
}
