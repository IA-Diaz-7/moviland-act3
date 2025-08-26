/**
 * Footer.jsx
 *
 * Componente funcional que renderiza el pie de página de la aplicación Moviland.
 * Incluye texto de derechos reservados con año dinámico.
 *
 * Estilos:
 * - Utiliza clases con metodología BEM definidas en Footer.css
 *
 * Ejemplo de uso:
 * <Footer />
 */

// Importación de React
import React from "react";
// Importación de estilos específicos del Footer con metodología BEM
import "../styles/Footer.css";

/**
 * Componente Footer
 * Renderiza el pie de página de la aplicación Moviland.
 */
function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">
        © 2025 Moviland. Todos los derechos reservados.
      </p>
    </footer>
  );
}

// Exportación del componente Footer para su uso global
export default Footer;
