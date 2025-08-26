/**
 * Navbar.jsx
 *
 * Componente funcional que renderiza la barra de navegación principal de la aplicación Moviland.
 * Incluye el logo, enlaces de navegación y un ícono de carrito utilizando react-icons.
 *
 * Características:
 * - Usa react-router-dom para navegación interna con Link/NavLink (sin recargar la página).
 * - Utiliza react-icons para el ícono de carrito (FaShoppingCart).
 * - Estilizado con metodología BEM definida en Navbar.css.
 *
 * Ejemplo de uso:
 * <Navbar />
 */

import React from "react";
import "../styles/Navbar.css";
import { FaShoppingCart } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

/**
 * Componente Navbar
 * Renderiza la barra de navegación con enlaces a Home, Categorías, Compras y Carrito.
 */
function Navbar() {
  // Helper para aplicar clase activa con BEM
  const linkClass = ({ isActive }) =>
    "navbar__link" + (isActive ? " navbar__link--active" : "");

  return (
    <nav className="navbar">
      {/* Logo de la aplicación (vuelve a Home) */}
      <Link to="/" className="navbar__logo">
        Moviland
      </Link>

      {/* Menú de navegación */}
      <ul className="navbar__menu">
        <li className="navbar__item">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
        </li>

        <li className="navbar__item">
          <NavLink to="/categoria" className={linkClass}>
            Categorías
          </NavLink>
        </li>

        {/* Nuevo: enlace a la página de compras (ordenes) */}
        <li className="navbar__item">
          <NavLink to="/ordenes" className={linkClass}>
            Compras
          </NavLink>
        </li>

        {/* Carrito */}
        <li className="navbar__item">
          <Link to="/carrito" className="navbar__link" aria-label="Carrito">
            <FaShoppingCart size={20} />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
