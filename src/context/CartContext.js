/**
 * CartContext.jsx
 *
 * Define el contexto global CartContext y su proveedor CartProvider.
 * Permite gestionar el estado del carrito de compras en la aplicación Moviland.
 *
 * Context:
 * - CartContext: proporciona acceso al estado global del carrito y a la función addToCart.
 *
 * Ejemplo de uso:
 * import { CartProvider } from "./context/CartContext";
 * <CartProvider>
 *   <App />
 * </CartProvider>
 */

import React, { createContext, useState } from "react";

// Creación del contexto CartContext
export const CartContext = createContext();

/**
 * Componente proveedor CartProvider
 * Provee el contexto CartContext a todos los componentes hijos.
 *
 * @param {ReactNode} children - Componentes hijos envueltos por el proveedor.
 */
export function CartProvider({ children }) {
  // Estado del carrito (array de películas agregadas)
  const [cart, setCart] = useState([]);

  /**
   * addToCart
   * Añade una película al carrito actualizando el estado global.
   *
   * @param {Object} movie - Objeto de la película a añadir.
   */
  const addToCart = (movie) => {
    setCart((prevCart) => [...prevCart, movie]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}
