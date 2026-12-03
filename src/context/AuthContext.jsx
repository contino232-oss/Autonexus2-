import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('autonexus_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem('autonexus_user', JSON.stringify(user))
    else localStorage.removeItem('autonexus_user')
  }, [user])

  // LOGIN FALSO POR AHORA - después lo cambiamos por Firebase
  // Admin para la entrega: admin@autonexus.com / admin123
  const login = (email, password) => {
    if (email === 'admin@autonexus.com' && password === 'admin123') {
      const adminUser = { email, rol: 'admin', nombre: 'Admin Autonexus' }
      setUser(adminUser)
      return { ok: true, user: adminUser }
    }
    // Cualquier otro usuario entra como cliente
    if (email && password.length >= 4) {
      const cliente = { email, rol: 'cliente', nombre: email.split('@')[0] }
      setUser(cliente)
      return { ok: true, user: cliente }
    }
    return { ok: false, error: 'Email o contraseña incorrectos' }
  }

  const register = (email, password) => {
    if (!email || password.length < 4) return { ok: false, error: 'Completá email y clave de 4 caracteres mínimo' }
    const nuevo = { email, rol: 'cliente', nombre: email.split('@')[0] }
    setUser(nuevo)
    return { ok: true, user: nuevo }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin: user?.rol === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
