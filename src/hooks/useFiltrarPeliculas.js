/**
 * useFiltrarPeliculas.js
 *
 * Custom hook que filtra un array de películas según el término de búsqueda.
 * Devuelve un nuevo array con las películas cuyo título coincida parcial o totalmente con el término ingresado.
 *
 * Parámetros:
 * - movies: Array de objetos película a filtrar.
 * - searchTerm: String con el término de búsqueda.
 *
 * Retorna:
 * - filteredMovies: Array de películas filtradas.
 *
 * Ejemplo de uso:
 * const filtered = useFiltrarPeliculas(movies, searchTerm);
 */

import { useState, useEffect } from "react";

/**
 * Hook useFiltrarPeliculas
 * Filtra un array de películas según el término de búsqueda.
 *
 * @param {Array} movies - Lista de películas.
 * @param {string} searchTerm - Término de búsqueda.
 * @returns {Array} filteredMovies - Películas filtradas.
 */
function useFiltrarPeliculas(movies, searchTerm) {
  const [filteredMovies, setFilteredMovies] = useState(movies); // custom hook Estado para almacenar las películas filtradas
  useEffect(() => {
    // Actualiza las películas filtradas cada vez que cambian las películas o el término de búsqueda
    const resultados = movies.filter((movie) =>
      movie.titulo.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMovies(resultados);
  }, [movies, searchTerm]);

  return filteredMovies;
}

export default useFiltrarPeliculas;
