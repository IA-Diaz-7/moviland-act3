/**
 * App.jsx
 *
 * Componente principal que configura el enrutamiento y la estructura general de la aplicación Moviland.
 *
 * Características:
 * - Envuelve la aplicación con CartProvider para gestionar el estado global del carrito.
 * - Usa BrowserRouter para manejar la navegación SPA.
 * - Renderiza Navbar en la parte superior y Footer en la parte inferior.
 * - Define rutas para Home, Categorías, Detalle de película, Carrito y un fallback 404.
 *
 * Estilos:
 * - Se recomienda importar estilos globales si los hubiera en index.js.
 *
 * Ejemplo de uso:
 * ReactDOM.render(<App />, document.getElementById('root'));
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Category from "./pages/Category";
import MovieDetail from "./pages/MovieDetail";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import Orders from "./pages/Orders";

/**
 * Componente App
 * Configura el enrutador y renderiza las páginas principales junto con Navbar y Footer.
 */
function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria" element={<Category />} />
          <Route path="/detalle/:id" element={<MovieDetail />} />
          <Route path="/carrito" element={<Cart />} />
          {/* Página 404 Not Found para rutas inexistentes */}
          <Route path="*" element={<h1>404 Not Found</h1>} />
          <Route path="/ordenes" element={<Orders />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
