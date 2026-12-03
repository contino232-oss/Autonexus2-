export const db = { fake: true };
export const auth = { fake: true };

const get = (key, inicial) => {
  const g = localStorage.getItem(key);
  if (g) return JSON.parse(g);
  localStorage.setItem(key, JSON.stringify(inicial));
  return inicial;
};
const guardar = (key, lista) => localStorage.setItem(key, JSON.stringify(lista));

export const getProductos = () => get("autonexus_productos", [
  { id: "1", nombre: "Filtro de Aceite", precio: 8500, stock: 20, oferta: true, categoria: "Filtros", imagen: "https://via.placeholder.com/300" },
  { id: "2", nombre: "Pastillas de Freno", precio: 25000, stock: 15, oferta: true, categoria: "Frenos", imagen: "https://via.placeholder.com/300" },
  { id: "3", nombre: "Bujía Iridium", precio: 12000, stock: 30, oferta: false, categoria: "Motor", imagen: "https://via.placeholder.com/300" },
  { id: "4", nombre: "Amortiguador", precio: 45000, stock: 10, oferta: true, categoria: "Suspensión", imagen: "https://via.placeholder.com/300" },
  { id: "5", nombre: "Batería 12V", precio: 95000, stock: 8, oferta: false, categoria: "Eléctrico", imagen: "https://via.placeholder.com/300" },
  { id: "6", nombre: "Correa Distribución", precio: 18000, stock: 12, oferta: false, categoria: "Motor", imagen: "https://via.placeholder.com/300" },
  { id: "7", nombre: "Radiador", precio: 65000, stock: 5, oferta: true, categoria: "Refrigeración", imagen: "https://via.placeholder.com/300" },
  { id: "8", nombre: "Embrague Kit", precio: 120000, stock: 4, oferta: false, categoria: "Transmisión", imagen: "https://via.placeholder.com/300" },
  { id: "9", nombre: "Lámpara LED H7", precio: 15000, stock: 40, oferta: true, categoria: "Eléctrico", imagen: "https://via.placeholder.com/300" },
  { id: "10", nombre: "Aceite 10W40 4L", precio: 32000, stock: 25, oferta: true, categoria: "Lubricantes", imagen: "https://via.placeholder.com/300" },
]);
export const guardarProductos = (l) => guardar("autonexus_productos", l);

export const getCupones = () => get("autonexus_cupones", [
  { id: "1", codigo: "BIENVENIDO10", descuento: 10, activo: true },
  { id: "2", codigo: "AUTONEXUS20", descuento: 20, activo: true },
]);
export const guardarCupones = (l) => guardar("autonexus_cupones", l);

export const getEquipo = () => get("autonexus_equipo", [
  { id: "1", nombre: "Jonathan Contino", rol: "Fundador / Admin" },
  { id: "2", nombre: "Equipo Autonexus", rol: "Ventas" },
]);
