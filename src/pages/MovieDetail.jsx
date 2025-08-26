/**
 * MovieDetail.jsx (datos reales + botón Comprar + control de stock)
 *
 * - Carga detalle de /movies/:id (Gateway → buscador-service).
 * - Muestra info (título, imagen, género/categoría, director, año, sinopsis, precio).
 * - Muestra badge de stock (si viene del backend).
 * - Botón "Comprar" crea una operación en /operations (Gateway → operador-service)
 *   y luego refresca el detalle para ver el stock actualizado.
 */

import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import "../styles/MovieDetails.css";
import { getMovie, createOperation } from "../api";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  /**
   * Carga/recarga el detalle desde el backend.
   * Usa nombres en inglés o español indistintamente (mocks vs API real).
   */
  const fetchMovie = useCallback(async () => {
    setLoading(true);
    setMsg("");
    try {
      const data = await getMovie(id); // Gateway → buscador-service
      setMovie(data);
    } catch (e) {
      setMsg(e?.message || "Película no encontrada.");
      setMovie(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Cargar al montar/cambiar id
  useEffect(() => {
    fetchMovie();
  }, [fetchMovie]);

  // Mapear claves (soporta español e inglés)
  const title = movie?.titulo ?? movie?.title ?? "";
  const image = movie?.imagen ?? movie?.posterUrl ?? "";
  const director = movie?.director ?? "";
  const genre = movie?.genero ?? movie?.category ?? "";
  const year = movie?.año ?? movie?.releaseYear ?? "";
  const synopsis = movie?.sinopsis ?? movie?.synopsis ?? "";
  const price = movie?.precio ?? movie?.price ?? 0;

  // Stock: si no viene, no se muestra ni se deshabilita
  const hasStockField =
    Number.isFinite(movie?.stock) || Number.isFinite(movie?.existencias);
  const stock = Number.isFinite(movie?.stock)
    ? movie.stock
    : Number.isFinite(movie?.existencias)
    ? movie.existencias
    : undefined;
  const outOfStock = hasStockField && stock <= 0;

  // Acción de compra (1 unidad)
  const onBuy = async () => {
    try {
      if (outOfStock) return; // guard extra
      setMsg("Procesando compra…");
      const op = await createOperation({
        movieId: Number(id),
        type: "BUY",
        quantity: 1,
        amount: price, // usa el precio real mostrado
      }); // Gateway → operador-service
      setMsg(`¡Compra OK! Operación #${op?.id ?? "?"}`);
      // Refrescar detalle para ver el nuevo stock
      await fetchMovie();
    } catch (e) {
      setMsg(`Error: ${e?.message ?? "No se pudo completar la compra"}`);
    }
  };

  if (loading) return <p>Cargando…</p>;
  if (!movie) return <p>{msg || "Película no encontrada."}</p>;

  return (
    <div className="movieDetail">
      <h2 className="movieDetail__title">{title}</h2>

      {!!image && (
        <img src={image} alt={title} className="movieDetail__image" />
      )}

      {director && (
        <p>
          <strong>Director:</strong> {director}
        </p>
      )}

      {genre && (
        <p>
          <strong>Género:</strong> {genre}
        </p>
      )}

      {year && (
        <p>
          <strong>Año:</strong> {year}
        </p>
      )}

      {synopsis && (
        <p>
          <strong>Sinopsis:</strong> {synopsis}
        </p>
      )}

      {/* Badge de stock si el backend lo envía */}
      {hasStockField && (
        <p
          className={
            "stockBadge " + (outOfStock ? "stockBadge--zero" : "stockBadge--ok")
          }
          title={outOfStock ? "Sin stock disponible" : `Hay ${stock} unidades`}
        >
          {outOfStock ? "Sin stock" : `Stock: ${stock}`}
        </p>
      )}

      <div className="movieDetail__cta">
        <button
          onClick={onBuy}
          disabled={outOfStock}
          className={"buyNowBtn" + (outOfStock ? " buyNowBtn--disabled" : "")}
          title={outOfStock ? "Agotada" : "Comprar ahora"}
        >
          {outOfStock ? "Agotada" : "Comprar"}
        </button>

        {price != null && price !== "" && (
          <span className="priceBadge">${price}</span>
        )}
      </div>

      {msg && <p style={{ marginTop: 8 }}>{msg}</p>}
    </div>
  );
}

export default MovieDetail;
