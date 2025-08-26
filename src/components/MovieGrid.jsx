/**
 * MovieGrid.jsx
 *
 * Componente funcional que renderiza un grid de tarjetas de películas (MovieCard).
 * Utiliza el contexto CartContext para obtener la función addToCart y pasarla como prop.
 *
 * Props:
 * - movies: Array de objetos película a renderizar.
 *
 * Context:
 * - CartContext: proporciona la función addToCart para añadir películas al carrito.
 *
 * Estilos:
 * - Utiliza clases con metodología BEM definidas en MovieGrid.css.
 *
 * Ejemplo de uso:
 * <MovieGrid movies={movies} />
 */

import React, { useContext } from "react";
import MovieCard from "./MovieCard";
import { CartContext } from "../context/CartContext";
import "../styles/MovieGrid.css";

/**
 * Componente MovieGrid
 * Renderiza un grid de MovieCard y pasa la función addToCart como prop.
 *
 * @param {Array} movies - Lista de películas a renderizar
 */
function MovieGrid({ movies }) {
  // Usar useContext para obtener la función addToCart del contexto global
  const { addToCart } = useContext(CartContext);

  return (
    <div className="movieGrid">
      {movies.map((movie) => (
        // Renderiza cada MovieCard y le pasa la función addToCart como prop
        <MovieCard key={movie.id} movie={movie} addToCart={addToCart} />
      ))}
    </div>
  );
}

export default MovieGrid;
