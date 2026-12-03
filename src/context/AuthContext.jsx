import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("autonexus_user") || "null"));

  const login = (email, password) => {
    // ADMIN FIJO
    if (email === "admin@autonexus.com" && password === "admin123") {
      const u = { email, rol: "admin", nombre: "Admin Autonexus" };
      localStorage.setItem("autonexus_user", JSON.stringify(u));
      setUser(u); return { ok: true };
    }
    // REGISTRADOS
    const usuarios = JSON.parse(localStorage.getItem("autonexus_usuarios") || "[]");
    const encontrado = usuarios.find(u => u.email === email && u.password === password);
    if (encontrado) {
      const u = { email: encontrado.email, rol: "cliente", nombre: encontrado.nombre };
      localStorage.setItem("autonexus_user", JSON.stringify(u));
      setUser(u); return { ok: true };
    }
    return { ok: false, error: "Email o clave incorrectos" };
  };

  const register = (nombre, email, password) => {
    const usuarios = JSON.parse(localStorage.getItem("autonexus_usuarios") || "[]");
    if (usuarios.find(u => u.email === email)) return { ok: false, error: "Ese email ya existe" };
    usuarios.push({ nombre, email, password });
    localStorage.setItem("autonexus_usuarios", JSON.stringify(usuarios));
    const u = { email, rol: "cliente", nombre };
    localStorage.setItem("autonexus_user", JSON.stringify(u));
    setUser(u); return { ok: true };
  };

  const logout = () => { localStorage.removeItem("autonexus_user"); setUser(null); };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
  }
