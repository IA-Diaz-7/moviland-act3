/**
 * SearchBar.jsx
 *
 * Componente funcional que renderiza un input de búsqueda para filtrar películas en Moviland.
 *
 * Props:
 * - onSearch: función que se ejecuta al cambiar el valor del input, recibe el texto ingresado como argumento.
 *
 * Estilos:
 * - Utiliza clases con metodología BEM definidas en SearchBar.css.
 *
 * Ejemplo de uso:
 * <SearchBar onSearch={handleSearch} />
 */

// Importación de React
import React from "react";
// Importación de estilos específicos del SearchBar con metodología BEM
import "../styles/SearchBar.css";

/**
 * Componente SearchBar
 * Renderiza un input de búsqueda para filtrar películas en Moviland.
 *
 * @param {function} onSearch - Función que se llama cuando el input cambia.
 */
function SearchBar({ onSearch }) {
  return (
    <div className="searchBar">
      <input
        type="text"
        className="searchBar__input"
        placeholder="Buscar película..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

// Exportación del componente SearchBar para su uso global
export default SearchBar;
