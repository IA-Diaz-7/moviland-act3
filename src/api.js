/**
 * Cliente mínimo para hablar con el API Gateway (8080).
 * Expone funciones: getMovies, getMovie, createOperation.
 * Nota: el backend usa claves en inglés, aquí adaptamos al formato
 * que ya usa tu UI (titulo, imagen, genero, año, director, sinopsis, precio).
 */

const BASE = process.env.REACT_APP_API || "http://localhost:8080";

/** Adapta la película del backend (inglés) al modelo del front (español). */
function adaptMovie(m) {
  return {
    id: m.id,
    titulo: m.title,
    imagen: m.posterUrl,
    genero: m.category,
    año: m.releaseYear,
    director: m.director,
    sinopsis: m.synopsis,
    precio: m.price,
  };
}

/** Lista de películas desde Buscador (vía Gateway). */
export async function getMovies() {
  const res = await fetch(`${BASE}/movies`);
  if (!res.ok) throw new Error(`Error cargando películas (${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? data.map(adaptMovie) : [];
}

/** Detalle de película por id. */
export async function getMovie(id) {
  const res = await fetch(`${BASE}/movies/${id}`);
  if (!res.ok) throw new Error(`Película no encontrada (${res.status})`);
  const data = await res.json();
  return adaptMovie(data);
}

/** Crea una operación en Operador (comprar/alquilar). */
export async function createOperation({ movieId, type, quantity = 1, amount }) {
  const res = await fetch(`${BASE}/operations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ movieId, type, quantity, amount }),
  });
  // El backend devuelve 400 con texto si hay error de validación
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Base de la API (ya la debes tener). Si usas Vite, mejor por env:
// export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";
//export const API_BASE = "http://localhost:8080";
export const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:8080";

/** GET /operations (Gateway → operador-service) */
export async function getOperations() {
  const res = await fetch(`${API_BASE}/operations`);
  if (!res.ok) throw new Error("No se pudieron cargar las compras");
  return res.json();
}
