/**
 * Cart.jsx — ahora crea operaciones reales y muestra feedback.
 */
import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import MovieCard from "../components/MovieCard";
import "../styles/Cart.css";

// 👉 API real (Gateway → operador-service)
import { createOperation } from "../api";

function Cart() {
  const { cart /* , clearCart */ } = useContext(CartContext);

  // Estado para feedback del pago
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");

  // Click en "Proceder al pago"
  const handleCheckout = async () => {
    if (!cart.length) return;

    setProcessing(true);
    setMessage("");

    try {
      const results = [];
      for (const m of cart) {
        if (m.precio == null) {
          results.push({ id: null, titulo: m.titulo, error: "Sin precio" });
          continue;
        }
        const op = await createOperation({
          movieId: Number(m.id),
          type: "BUY",
          quantity: 1,
          amount: m.precio,
        });
        results.push({ id: op.id, titulo: m.titulo });
      }

      const ok = results.filter((r) => r.id);
      const skipped = results.filter((r) => !r.id);
      const okText = ok.length
        ? `OK: ${ok.map((r) => `#${r.id} (${r.titulo})`).join(", ")}`
        : "Sin operaciones";
      const skipText = skipped.length
        ? ` | Omitidas (sin precio): ${skipped.map((r) => r.titulo).join(", ")}`
        : "";

      setMessage(`Compra completada. ${okText}${skipText}`);

      // Opcional: vaciar carrito si tu contexto lo expone
      // clearCart && clearCart();
    } catch (e) {
      setMessage(`Error al procesar compra: ${e.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const total = cart.reduce((sum, movie) => sum + (movie.precio || 0), 0);

  return (
    <div className="cart">
      <h2 className="cart__title">Mi Carrito</h2>

      {cart.length > 0 ? (
        <div className="cart__content">
          <div className="cart__movies">
            {cart.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <div className="cart__summary">
            <h3 className="cart__summaryTitle">Resumen de compra</h3>
            <p>
              Total: <strong>${total}</strong>
            </p>

            {/* Botón ahora funcional */}
            <button
              className="cart__payButton"
              onClick={handleCheckout}
              disabled={processing || !cart.length}
              title={processing ? "Procesando..." : "Proceder al pago"}
            >
              {processing ? "Procesando..." : "Proceder al pago"}
            </button>

            {/* Feedback visible en la UI */}
            {message && <p style={{ marginTop: 8 }}>{message}</p>}
          </div>
        </div>
      ) : (
        <p className="cart__empty">No tienes películas en tu carrito.</p>
      )}
    </div>
  );
}

export default Cart;
