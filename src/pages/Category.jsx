/**
 * Category.jsx
 *
 * Página que muestra las películas agrupadas por categoría (género) en la aplicación Moviland.
 *
 * Características:
 * - Obtiene las categorías únicas de las películas.
 * - Filtra y renderiza las películas correspondientes a cada categoría.
 * - Utiliza MovieCard para mostrar cada película.
 *
 * Estilos:
 * - Utiliza clases con metodología BEM definidas en Category.css.
 *
 * Ejemplo de uso:
 * <Route path="/categoria" element={<Category />} />
 */

import React from "react";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";
import "../styles/Category.css";

/**
 * Página Category
 * Muestra las películas agrupadas por categoría (género).
 */
function Category() {
  // Obtener categorías únicas a partir de la lista de películas
  const categorias = [...new Set(movies.map((movie) => movie.genero))];

  return (
    <div className="category">
      <h2 className="category__title">Categorías</h2>

      {categorias.map((cat) => {
        // Filtrar películas por categoría actual
        const peliculasPorCategoria = movies.filter(
          (movie) => movie.genero === cat
        );

        return (
          <div key={cat} className="category__section">
            <h3 className="category__sectionTitle">{cat}</h3>

            <div className="category__grid">
              {peliculasPorCategoria.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Category;
