// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Login } from "./pages/Login";
import { Clientes } from "./pages/Clientes";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { Imoveis } from "./pages/Imoveis";
import { Locacoes } from "./pages/Locacoes";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Usuarios } from "./pages/Usuarios";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* falando pro react, quando a url tiver '/' entao é a tela de
        login
        quando a url tiver alguma coisa entao é a tela de alguma coisa */}
        {/* Rota publica */}
        <Route path="/" element={<Login />} />

        {/* Rota do Layout: o menu lateral sempre fica visível daqui pra baixo */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* aqui começa a rota com menu lateral */}

          {/* O path="" (vazio) significa que se ele acessar localhost:5173/dashboard, cai aqui */}

          {/* rotas filhas */}
          <Route
            path="dashboard"
            element={
              <div className="text-2xl font-bold text-gray-700">
                Bem-vindo! Escolha uma aba ao lado para começar.
              </div>
            }
          />

          <Route path="locacoes" element={<Locacoes />} />

          <Route path="imoveis" element={<Imoveis />} />

          {/* Apenas ADMIN e ATENDENTE podem acessar a rota de Clientes */}
          <Route
            path="clientes"
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "ATENDENTE"]}>
                <Clientes />
              </ProtectedRoute>
            }
          />

          <Route
            path="usuarios"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <Usuarios />
              </ProtectedRoute>
            }
          />
          {/* fecha as rotas filhas */}
        </Route>

        {/* Quando for fazer Imóveis, adiciona aqui: */}
        {/* <Route path="imoveis" element={<Imoveis />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
