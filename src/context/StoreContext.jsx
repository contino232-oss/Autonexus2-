import { createContext, useContext, useState, useEffect } from "react";
import { getProductos, guardarProductos, getCupones, guardarCupones } from "../firebase/firebase";
const StoreContext = createContext();
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cupones, setCupones] = useState([]);
  const [carrito, setCarrito] = useState(() => JSON.parse(localStorage.getItem("autonexus_carrito") || "[]"));
  const [cuponAplicado, setCuponAplicado] = useState(null);

  useEffect(() => { setProductos(getProductos()); setCupones(getCupones()); }, []);
  useEffect(() => { localStorage.setItem("autonexus_carrito", JSON.stringify(carrito)); }, [carrito]);

  const agregarProducto = (p) => { const n = [...productos, { ...p, id: Date.now().toString() }]; setProductos(n); guardarProductos(n); };
  const editarProducto = (id, datos) => { const n = productos.map(p => p.id === id ? { ...p, ...datos } : p); setProductos(n); guardarProductos(n); };
  const eliminarProducto = (id) => { const n = productos.filter(p => p.id !== id); setProductos(n); guardarProductos(n); };

  const agregarCupon = (c) => { const n = [...cupones, { ...c, id: Date.now().toString(), activo: true }]; setCupones(n); guardarCupones(n); };
  const eliminarCupon = (id) => { const n = cupones.filter(c => c.id !== id); setCupones(n); guardarCupones(n); };
  const aplicarCupon = (codigo) => {
    const c = cupones.find(x => x.codigo.toUpperCase() === codigo.toUpperCase() && x.activo);
    if (!c) return { ok: false, error: "Cupón inválido" };
    setCuponAplicado(c); return { ok: true, cupon: c };
  };

  const agregarAlCarrito = (p) => setCarrito([...carrito, p]);
  const quitarDelCarrito = (i) => setCarrito(carrito.filter((_, idx) => idx !== i));
  const vaciarCarrito = () => { setCarrito([]); setCuponAplicado(null); };

  const total = carrito.reduce((a, p) => a + Number(p.precio), 0);
  const totalFinal = cuponAplicado ? total * (1 - cuponAplicado.descuento / 100) : total;

  return <StoreContext.Provider value={{ productos, cupones, carrito, cuponAplicado, total, totalFinal, agregarProducto, editarProducto, eliminarProducto, agregarCupon, eliminarCupon, aplicarCupon, agregarAlCarrito, quitarDelCarrito, vaciarCarrito, setCuponAplicado }}>{children}</StoreContext.Provider>;
}
