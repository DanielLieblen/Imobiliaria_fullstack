import { createContext, useState, useEffect, type ReactNode } from "react";

export interface UsuarioLogado {
  id: number;
  nomeUsuario: string;
  ativo: boolean;
  perfis: string[];
}

interface AuthContextData {
  usuario: UsuarioLogado | null;
  isAuthenticated: boolean;
  login: (usuario: UsuarioLogado, credenciaisBase64: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData,
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null);

  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("@imobiliaria:usuario");
    if (usuarioSalvo) setUsuario(JSON.parse(usuarioSalvo));
  }, []);

  function login(dadosUsuario: UsuarioLogado, credenciaisBase64: string) {
    localStorage.setItem("@imobiliaria:auth", credenciaisBase64);
    localStorage.setItem("@imobiliaria:usuario", JSON.stringify(dadosUsuario));
    setUsuario(dadosUsuario);
  }

  function logout() {
    localStorage.removeItem("@imobiliaria:auth");
    localStorage.removeItem("@imobiliaria:usuario");
    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{ usuario, isAuthenticated: !!usuario, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
