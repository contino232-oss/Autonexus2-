import { HashRouter, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useCart } from './context/CartContext.jsx'
import { useAuth } from './context/AuthContext.jsx'
import { piezasData } from './data.js'
import { useState, useEffect } from 'react'
import './App.css'

// --- CUPONES COMPARTIDOS ---
const getCuponesGuardados = () => {
  const porDefecto = [
    { codigo: 'DESCUENTO10', descuento: 10 },
    { codigo: 'AUTONEXUS20', descuento: 20 },
    { codigo: 'ENVIOGRATIS', descuento: 5 },
  ]
  try {
    const g = localStorage.getItem('autonexus2_cupones')
    if (!g) return porDefecto
    const lista = JSON.parse(g)
    const normalizados = lista.map(c => {
      if (typeof c === 'string') {
        if (c === 'DESCUENTO10') return { codigo: 'DESCUENTO10', descuento: 10 }
        if (c === 'AUTONEXUS20') return { codigo: 'AUTONEXUS20', descuento: 20 }
        if (c === 'ENVIOGRATIS') return { codigo: 'ENVIOGRATIS', descuento: 5 }
        return { codigo: c, descuento: 10 }
      }
      return c
    })
    return normalizados.length > 0 ? normalizados : porDefecto
  } catch { return porDefecto }
}
const guardarCupones = (lista) => localStorage.setItem('autonexus2_cupones', JSON.stringify(lista))

function Navbar() {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()
  const [clima, setClima] = useState('Cargando clima...')
  const [dark, setDark] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const fetchClima = async (lat, lon) => {
      try {
        const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=es`)
        const geoData = await geoRes.json()
        const ciudad = geoData.city || geoData.locality || 'Wilde'
        const climaRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`)
        const climaData = await climaRes.json()
        const temp = Math.round(climaData.current.temperature_2m)
        setClima(`${ciudad} | ${temp}°C`)
      } catch {
        setClima('Wilde | 22°C')
      }
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => fetchClima(pos.coords.latitude, pos.coords.longitude),
        () => fetchClima(-34.7033, -58.3221)
      )
    } else {
      fetchClima(-34.7033, -58.3221)
    }
  }, [])

  return (
    <nav className="navbar">
      <Link to="/" className="logo">AUTONEXUS2</Link>
      <div className="weather-box">{clima} ☀️</div>
      <ul>
        <li>
          <Link to="/" className={`testigo ${location.pathname === '/' ? 'active' : ''}`}>
            <span className="luz"></span> 🟠 Check Engine
          </Link>
        </li>
        <li>
          <Link to="/nosotros" className={`testigo ${location.pathname === '/nosotros' ? 'active' : ''}`}>
            <span className="luz"></span> 👥 Nosotros
          </Link>
        </li>
        <li>
          <Link to="/contacto" className={`testigo ${location.pathname === '/contacto' ? 'active' : ''}`}>
            <span className="luz"></span> 🛟 Airbag
          </Link>
        </li>
        {user?.rol === 'admin' && (
          <li>
            <Link to="/admin" className={`testigo ${location.pathname === '/admin' ? 'active' : ''}`}>
              <span className="luz"></span> ⚙️ Gestión
            </Link>
          </li>
        )}
        <li>
          <Link to="/login" className={`testigo ${location.pathname === '/login' ? 'active' : ''}`}>
            <span className="luz"></span> 🔑 {user ? user.nombre : 'Llave'}
          </Link>
        </li>
        <li>
          <Link to="/carrito" className={`testigo ${location.pathname === '/carrito' ? 'active' : ''}`}>
            <span className="luz"></span> ⛽ Nafta <span id="cart-counter">{cartCount}</span>
          </Link>
        </li>
        <li>
          <button className="btn-luces" onClick={() => setDark(!dark)}>
            {dark ? '🔆 Luces ON' : '🔦 Luces OFF'}
          </button>
        </li>
      </ul>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h4>AUTONEXUS2</h4>
          <p style={{ fontSize: '13px', color: '#aaa' }}>Repuestos originales y alternativos. Más de 10 años en Wilde, Avellaneda.</p>
          <div className="medios-pago" style={{ marginTop: '12px' }}>
            <img src="https://logotipoz.com/wp-content/uploads/2021/10/logo-visa.png" alt="visa" />
            <img src="https://logotipoz.com/wp-content/uploads/2021/10/logo-mastercard.png" alt="master" />
          </div>
        </div>
        <div>
          <h4>CONTACTO</h4>
          <p style={{ fontSize: '13px' }}>📍 Av. Mitre 1234, Wilde<br />📱 11 2345-6789<br />✉️ ventas@autonexus2.com</p>
        </div>
        <div>
          <h4>REDES SOCIALES</h4>
          <div className="redes">
            <a href="https://wa.me/5491123456789" target="_blank">💬</a>
            <a href="https://instagram.com" target="_blank">📷</a>
            <a href="https://facebook.com" target="_blank">📘</a>
            <a href="mailto:ventas@autonexus2.com">✉️</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Autonexus2 - Todos los derechos reservados</div>
    </footer>
  )
}

function Home() {
  const { addToCart } = useCart()
  const [filtro, setFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')
  const categorias = ['todos', ...new Set(piezasData.map(p => p.categoria))]
  const filtrados = piezasData.filter(p => {
    const matchCat = filtro === 'todos' || p.categoria === filtro
    const matchBusq = p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    return matchCat && matchBusq
  })
  return (
    <main>
      <div className="filtros">
        <input className="input-busqueda" placeholder="Buscar repuesto... ej: Bomba de Agua" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <div className="categorias">
          {categorias.map(cat => (
            <button key={cat} onClick={() => setFiltro(cat)} className={filtro === cat ? 'active' : ''}>{cat}</button>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {filtrados.map(p => (
          <div key={p.id} className="pieza-card">
            <img src={p.imagen} alt={p.nombre} />
            <h3>{p.nombre}</h3>
            <p className="price">${p.precio.toLocaleString('es-AR')}</p>
            <div className="comp-box">
              Compatible: {p.compatibilidad[0]?.marca} {p.compatibilidad[0]?.modelo} - {p.compatibilidad[0]?.motivo}
            </div>
            <p style={{ fontSize: '11px', color: '#888' }}>Stock: {p.stock} | {p.categoria}</p>
            <button onClick={() => addToCart(p)}>Agregar al carrito</button>
          </div>
        ))}
      </div>
    </main>
  )
}

function Carrito() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [codigo, setCodigo] = useState('')
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [mensaje, setMensaje] = useState('')

  const aplicarCupon = () => {
    const cupones = getCuponesGuardados()
    const encontrado = cupones.find(c => c.codigo === codigo.trim().toUpperCase())
    if (!encontrado) { setMensaje('Cupón no válido'); setCuponAplicado(null); return }
    setCuponAplicado(encontrado)
    setMensaje(`Cupón ${encontrado.codigo} aplicado: ${encontrado.descuento}% OFF`)
  }

  const totalFinal = cuponAplicado ? cartTotal - (cartTotal * cuponAplicado.descuento / 100) : cartTotal

  if (cart.length === 0) {
    return (
      <>
        <main style={{ textAlign: 'center' }}>
          <h2>Carrito vacío</h2>
          <br />
          <Link to="/" style={{ color: '#c62828', fontWeight: 'bold' }}>Volver a productos</Link>
        </main>
        <Footer />
      </>
    )
  }
  return (
    <>
      <main>
        <div className="auth-container">
          <h2>Tu Carrito</h2>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div><b>{item.nombre}</b><br /><small>Cant: {item.quantity}</small></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="price">${(item.precio * item.quantity).toLocaleString('es-AR')}</span>
                <button className="btn-eliminar" onClick={() => removeFromCart(item.id)}>X</button>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px', width: '100%' }}>
            <input
              placeholder="Cupón Ej: DESCUENTO10"
              value={codigo}
              onChange={e => setCodigo(e.target.value)}
              style={{ flex: 1, padding: '14px 12px', fontSize: '16px', border: '2px solid #111', borderRadius: '8px', background: '#fff', color: '#000', minWidth: 0, outline: 'none' }}
            />
            <button onClick={aplicarCupon} style={{ padding: '14px 18px', fontSize: '15px', fontWeight: '700', whiteSpace: 'nowrap', cursor: 'pointer' }}>Aplicar Cupón</button>
          </div>
          {mensaje && <p style={{ marginTop: '8px', fontWeight: 'bold', color: cuponAplicado ? 'green' : 'red' }}>{mensaje}</p>}
          <p style={{ fontSize: '12px', color: '#666' }}>Cupones activos: DESCUENTO10 (10%) - AUTONEXUS20 (20%) - ENVIOGRATIS (5%)</p>
          <h3 style={{ marginTop: '15px' }}>Total: ${cartTotal.toLocaleString('es-AR')}</h3>
          {cuponAplicado && <h3 style={{ color: 'green' }}>Total con cupón {cuponAplicado.codigo}: ${totalFinal.toLocaleString('es-AR')}</h3>}
          <button className="btn-pagar" style={{ width: '100%', padding: '12px', background: '#009ee3', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', marginTop: '10px' }} onClick={() => { clearCart(); alert('¡Compra realizada!'); navigate('/') }}>PAGAR CON MERCADO PAGO</button>
          <button className="btn-seguir" style={{ width: '100%', padding: '12px', background: '#666', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', marginTop: '10px' }} onClick={() => navigate('/')}>Seguir comprando</button>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Login() {
  const { login, register, user, logout } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [esRegistro, setEsRegistro] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  if (user) {
    return (
      <>
        <main>
          <div className="auth-container">
            <h2>Hola, {user.nombre}</h2>
            <p>{user.email} - Rol: {user.rol}</p>
            {user.rol === 'admin' && <Link to="/admin" style={{ color: '#c62828', fontWeight: 'bold' }}>Ir a Gestión de Productos</Link>}
            <br /><br />
            <button onClick={() => { logout(); navigate('/') }}>Cerrar Sesión</button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const handleSubmit = () => {
    setError('')
    const res = esRegistro ? register(email, password) : login(email, password)
    if (res.ok) navigate('/')
    else setError(res.error)
  }

  return (
    <>
      <main>
        <div className="auth-container">
          <h2>{esRegistro ? 'Registrarse' : 'Iniciar Sesión'}</h2>
          <p style={{ fontSize: '12px', color: '#666' }}>Admin para probar: admin@autonexus.com / admin123</p>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button onClick={handleSubmit}>{esRegistro ? 'Crear cuenta' : 'Ingresar'}</button>
          <p style={{ marginTop: '10px', cursor: 'pointer', color: '#009ee3' }} onClick={() => setEsRegistro(!esRegistro)}>
            {esRegistro ? '¿Ya tenés cuenta? Iniciar sesión' : '¿No tenés cuenta? Registrate'}
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}

function RutaProtegida({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" />
  if (user.rol !== 'admin') return <Navigate to="/" />
  return children
}

function Admin() {
  const [productos, setProductos] = useState(piezasData)
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [categoria, setCategoria] = useState('Motor')
  const [cupon, setCupon] = useState('')
  const [descuentoCupon, setDescuentoCupon] = useState('10')
  const [cupones, setCupones] = useState(getCuponesGuardados())

  const agregarProducto = () => {
    if (!nombre || !precio || Number(precio) <= 0) { alert('Nombre obligatorio y precio > 0'); return }
    const nuevo = { id: Date.now(), nombre, precio: Number(precio), stock: Number(stock) || 0, categoria, imagen: 'https://via.placeholder.com/300', compatibilidad: [{ marca: 'General', modelo: 'Todos', motivo: 'Repuesto' }] }
    setProductos([...productos, nuevo])
    setNombre(''); setPrecio(''); setStock('')
  }

  const eliminarProducto = (id) => {
    if (confirm('¿Eliminar este producto?')) setProductos(productos.filter(p => p.id !== id))
  }

  const crearCupon = () => {
    if (!cupon) return
    const nuevo = { codigo: cupon.toUpperCase(), descuento: Number(descuentoCupon) || 10 }
    const lista = [...cupones, nuevo]
    setCupones(lista); guardarCupones(lista); setCupon(''); setDescuentoCupon('10')
  }

  const eliminarCupon = (codigo) => {
    const lista = cupones.filter(c => c.codigo !== codigo)
    setCupones(lista); guardarCupones(lista)
  }

  return (
    <>
      <main>
        <div className="auth-container" style={{ maxWidth: '800px' }}>
          <h2>⚙️ Gestión de Productos y Cupones</h2>

          <h3 style={{ marginTop: '20px' }}>Agregar Producto</h3>
          <input placeholder="Nombre del producto *" value={nombre} onChange={e => setNombre(e.target.value)} />
          <input placeholder="Precio *" type="number" value={precio} onChange={e => setPrecio(e.target.value)} />
          <input placeholder="Stock" type="number" value={stock} onChange={e => setStock(e.target.value)} />
          <input placeholder="Categoría" value={categoria} onChange={e => setCategoria(e.target.value)} />
          <button onClick={agregarProducto}>Agregar Producto</button>

          <h3 style={{ marginTop: '25px' }}>Lista de Productos ({productos.length})</h3>
          {productos.map(p => (
            <div key={p.id} className="cart-item">
              <div><b>{p.nombre}</b><br /><small>${p.precio} | Stock: {p.stock} | {p.categoria}</small></div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => alert('Editar: próximamente con Firebase')}>Editar</button>
                <button className="btn-eliminar" onClick={() => eliminarProducto(p.id)}>Eliminar</button>
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: '25px' }}>Cupones</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input placeholder="Nuevo cupón ej: OFERTA20" value={cupon} onChange={e => setCupon(e.target.value)} style={{ flex: 1 }} />
            <input placeholder="Descuento %" type="number" value={descuentoCupon} onChange={e => setDescuentoCupon(e.target.value)} style={{ width: '110px' }} />
            <button onClick={crearCupon}>Crear</button>
          </div>
          {cupones.map(c => (
            <div key={c.codigo} className="cart-item">
              <b>{c.codigo} - {c.descuento}% OFF</b>
              <button className="btn-eliminar" onClick={() => eliminarCupon(c.codigo)}>Eliminar</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

function Nosotros() {
  const equipo = [
    { nombre: 'Jonathan Contino', rol: 'Fundador / Desarrollo', desc: 'Encargado del proyecto y la tienda.' },
    { nombre: 'Equipo Autonexus2', rol: 'Ventas y Atención', desc: 'Atención en Wilde, Avellaneda.' },
    { nombre: 'Taller Asociado', rol: 'Mecánica', desc: 'Instalación y asesoramiento.' },
  ]
  return (
    <>
      <main>
        <div className="auth-container" style={{ maxWidth: '800px' }}>
          <h2>Nosotros - Equipo Autonexus2</h2>
          <p style={{ marginTop: '10px', color: '#666' }}>Somos una tienda de repuestos en Wilde, Avellaneda. Más de 10 años ayudando a que tu auto siga andando.</p>
          <div className="product-grid" style={{ marginTop: '20px' }}>
            {equipo.map(m => (
              <div key={m.nombre} className="pieza-card">
                <h3>{m.nombre}</h3>
                <p style={{ color: '#c62828', fontWeight: 'bold' }}>{m.rol}</p>
                <p style={{ fontSize: '13px', color: '#666' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Contacto() {
  return (
    <>
      <main>
        <div className="auth-container">
          <h2>Contacto</h2>
          <input placeholder="Tu nombre" />
          <input placeholder="Tu email" />
          <textarea placeholder="Tu mensaje..." rows="4"></textarea>
          <button>Enviar Mensaje</button>
        </div>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<><Home /><Footer /></>} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/admin" element={<RutaProtegida><Admin /></RutaProtegida>} />
      </Routes>
    </HashRouter>
  )
}

export default App
