import { useState } from "react";
import { HashRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { StoreProvider, useStore } from "./context/StoreContext";
import { getEquipo } from "./firebase/firebase";

const btn = { padding: "10px 15px", border: "none", borderRadius: 8, background: "#111", color: "#fff", cursor: "pointer" };
const input = { padding: 10, borderRadius: 8, border: "1px solid #ccc", width: "100%", marginBottom: 10 };
const card = { border: "1px solid #ddd", borderRadius: 12, padding: 15, background: "#fff" };

function Navbar() {
  const { user, logout } = useAuth();
  const { carrito } = useStore();
  return (
    <nav style={{ display: "flex", gap: 15, padding: 15, background: "#111", color: "#fff", flexWrap: "wrap", alignItems: "center" }}>
      <Link to="/" style={{ color: "#fff", fontWeight: "bold", textDecoration: "none" }}>AUTONEXUS</Link>
      <Link to="/" style={{ color: "#fff" }}>Inicio</Link>
      <Link to="/productos" style={{ color: "#fff" }}>Productos</Link>
      <Link to="/equipo" style={{ color: "#fff" }}>Equipo</Link>
      <Link to="/carrito" style={{ color: "#fff" }}>Carrito ({carrito.length})</Link>
      {user?.rol === "admin" && <><Link to="/gestion" style={{ color: "yellow" }}>Gestión Productos</Link><Link to="/cupones" style={{ color: "yellow" }}>Gestión Cupones</Link></>}
      <span style={{ marginLeft: "auto" }}>{user ? `${user.email} (${user.rol})` : "Sin sesión"}</span>
      {user ? <button onClick={logout} style={btn}>Salir</button> : <Link to="/login" style={{ color: "#fff" }}>Login</Link>}
    </nav>
  );
}

function Inicio() {
  const { productos, agregarAlCarrito } = useStore();
  const ofertas = productos.filter(p => p.oferta);
  return <div style={{ padding: 20 }}><h1>Bienvenido a Autonexus</h1><p>Repuestos de confianza. Ofertas destacadas:</p><p><b>Cupones activos: BIENVENIDO10 (10%) - AUTONEXUS20 (20%)</b></p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 15 }}>
      {ofertas.map(p => <div key={p.id} style={card}><img src={p.imagen} style={{ width: "100%", borderRadius: 8 }} /><h3>{p.nombre}</h3><p>${p.precio} - Stock: {p.stock}</p><button style={btn} onClick={() => agregarAlCarrito(p)}>Agregar al carrito</button></div>)}
    </div></div>;
}

function Productos() {
  const { productos, agregarAlCarrito } = useStore();
  const [busqueda, setBusqueda] = useState("");
  const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(busqueda.toLowerCase()));
  return <div style={{ padding: 20 }}><h2>Todos los Productos</h2><input style={input} placeholder="Buscar..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 15 }}>
      {filtrados.map(p => <div key={p.id} style={card}><img src={p.imagen} style={{ width: "100%", borderRadius: 8 }} /><h3>{p.nombre}</h3><p>{p.categoria} - ${p.precio} - Stock: {p.stock} {p.oferta && "🔥 OFERTA"}</p><button style={btn} onClick={() => agregarAlCarrito(p)}>Agregar</button></div>)}
    </div></div>;
}

function Equipo() {
  const equipo = getEquipo();
  return <div style={{ padding: 20 }}><h2>Nuestro Equipo</h2>{equipo.map(e => <div key={e.id} style={{ ...card, marginBottom: 10 }}><b>{e.nombre}</b> - {e.rol}</div>)}</div>;
}

function Carrito() {
  const { carrito, quitarDelCarrito, vaciarCarrito, total, totalFinal, cuponAplicado, aplicarCupon } = useStore();
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const aplicar = () => { const r = aplicarCupon(codigo); setMensaje(r.ok ? `Cupón ${r.cupon.codigo} aplicado: ${r.cupon.descuento}% OFF` : r.error); };
  return <div style={{ padding: 20 }}><h2>Carrito</h2>
    {carrito.map((p, i) => <div key={i} style={{ ...card, display: "flex", justifyContent: "space-between", marginBottom: 10 }}><span>{p.nombre} - ${p.precio}</span><button onClick={() => quitarDelCarrito(i)}>X</button></div>)}
    {carrito.length === 0 && <p>Carrito vacío - agregá un producto primero</p>}
    <div style={{ ...card, marginTop: 15 }}>
      <h3>¿Tenés cupón?</h3>
      <div style={{ display: "flex", gap: 10 }}><input style={input} placeholder="Cupón Ej: BIENVENIDO10" value={codigo} onChange={e => setCodigo(e.target.value)} /><button style={btn} onClick={aplicar}>Aplicar Cupón</button></div>
      {mensaje && <p><b>{mensaje}</b></p>}
      <p>Probá: BIENVENIDO10 o AUTONEXUS20</p>
    </div>
    <h3>Total: ${total}</h3>{cuponAplicado && <h3 style={{ color: "green" }}>Total con cupón {cuponAplicado.codigo}: ${totalFinal.toFixed(0)}</h3>}
    <button style={btn} onClick={() => { alert("Compra simulada con éxito"); vaciarCarrito(); }}>Finalizar Compra</button>
  </div>;
}

function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState(""); const [email, setEmail] = useState(""); const [pass, setPass] = useState("");
  const enviar = (e) => { e.preventDefault(); const r = esRegistro ? register(nombre, email, pass) : login(email, pass); if (!r.ok) return alert(r.error); navigate("/"); };
  return <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}><h2>{esRegistro ? "Registrarse" : "Iniciar Sesión"}</h2><p style={{ background: "#eef", padding: 10 }}>Admin: <b>admin@autonexus.com / admin123</b></p>
    <form onSubmit={enviar}>{esRegistro && <input style={input} placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />}<input style={input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><input style={input} type="password" placeholder="Clave" value={pass} onChange={e => setPass(e.target.value)} /><button style={btn}>{esRegistro ? "Crear cuenta" : "Entrar"}</button></form>
    <button style={{ marginTop: 10 }} onClick={() => setEsRegistro(!esRegistro)}>{esRegistro ? "Ya tengo cuenta" : "Crear cuenta nueva"}</button></div>;
}

function GestionProductos() {
  const { user } = useAuth();
  const { productos, agregarProducto, editarProducto, eliminarProducto } = useStore();
  const [form, setForm] = useState({ nombre: "", precio: "", stock: "", categoria: "", imagen: "https://via.placeholder.com/300", oferta: false });
  const [editando, setEditando] = useState(null);
  if (user?.rol !== "admin") return <div style={{ padding: 20 }}><h2>Solo Admin</h2><p>Logueate con admin@autonexus.com</p></div>;
  const guardar = (e) => { e.preventDefault(); if (!form.nombre || !form.precio) return alert("Falta nombre y precio"); const datos = { ...form, precio: Number(form.precio), stock: Number(form.stock) }; if (editando) { editarProducto(editando, datos); setEditando(null); } else agregarProducto(datos); setForm({ nombre: "", precio: "", stock: "", categoria: "", imagen: "https://via.placeholder.com/300", oferta: false }); };
  return <div style={{ padding: 20 }}><h2>Gestión de Productos</h2>
    <form onSubmit={guardar} style={{ ...card, marginBottom: 20 }}><input style={input} placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} /><input style={input} type="number" placeholder="Precio" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} /><input style={input} type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /><input style={input} placeholder="Categoría" value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })} /><label><input type="checkbox" checked={form.oferta} onChange={e => setForm({ ...form, oferta: e.target.checked })} /> Oferta</label><br /><button style={btn}>{editando ? "Guardar cambios" : "Agregar producto"}</button></form>
    {productos.map(p => <div key={p.id} style={{ ...card, display: "flex", justifyContent: "space-between", marginBottom: 10 }}><span>{p.nombre} - ${p.precio} - Stock {p.stock}</span><span><button onClick={() => { setForm(p); setEditando(p.id); }}>Editar</button> <button onClick={() => eliminarProducto(p.id)}>Eliminar</button></span></div>)}
  </div>;
}

function GestionCupones() {
  const { user } = useAuth();
  const { cupones, agregarCupon, eliminarCupon } = useStore();
  const [codigo, setCodigo] = useState(""); const [descuento, setDescuento] = useState("");
  if (user?.rol !== "admin") return <div style={{ padding: 20 }}><h2>Solo Admin</h2></div>;
  return <div style={{ padding: 20 }}><h2>Gestión de Cupones</h2>
    <form onSubmit={(e) => { e.preventDefault(); if (!codigo || !descuento) return alert("Faltan datos"); agregarCupon({ codigo: codigo.toUpperCase(), descuento: Number(descuento) }); setCodigo(""); setDescuento(""); }} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><input style={input} placeholder="Código Ej: OFERTA15" value={codigo} onChange={e => setCodigo(e.target.value)} /><input style={input} type="number" placeholder="Descuento %" value={descuento} onChange={e => setDescuento(e.target.value)} /><button style={btn}>Crear Cupón</button></form>
    {cupones.map(c => <div key={c.id} style={{ ...card, display: "flex", justifyContent: "space-between", marginTop: 10 }}><span><b>{c.codigo}</b> - {c.descuento}% OFF</span><button onClick={() => eliminarCupon(c.id)}>Eliminar</button></div>)}
  </div>;
}

export default function App() {
  return <AuthProvider><StoreProvider><HashRouter><Navbar /><Routes><Route path="/" element={<Inicio />} /><Route path="/productos" element={<Productos />} /><Route path="/equipo" element={<Equipo />} /><Route path="/carrito" element={<Carrito />} /><Route path="/login" element={<Login />} /><Route path="/gestion" element={<GestionProductos />} /><Route path="/cupones" element={<GestionCupones />} /></Routes></HashRouter></StoreProvider></AuthProvider>;
    }


                                                                                                                                                                                                             
