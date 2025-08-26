/**
 * MovieCard.jsx
 *
 * Componente funcional que muestra la tarjeta individual de una película.
 * Incluye imagen, título, director, precio, stock y botón de compra.
 * Navega a la vista de detalle de la película mediante React Router.
 *
 * Props:
 * - movie: objeto con la información de la película.
 *          Soporta claves en español (imagen, titulo, precio) y en inglés
 *          (posterUrl, title, price, stock) para convivir con mocks/backend.
 * - addToCart: función para añadir la película al carrito (opcional).
 *
 * Ejemplo de uso:
 * <MovieCard movie={movie} addToCart={addToCart} />
 */

import React from "react";
import { Link } from "react-router-dom";
import "../styles/MovieCard.css";

function MovieCard({ movie, addToCart }) {
  // Soporte de nombres en español e inglés (mocks ↔ backend)
  const id = movie.id;
  const imgSrc = movie.imagen || movie.posterUrl;
  const title = movie.titulo || movie.title;
  const director = movie.director; // (igual en ambos)
  const price = movie.precio ?? movie.price; // admite 0
  const hasPrice = price !== undefined && price !== null;

  // Stock (si viene del backend). Si no viene, no se muestra.
  const rawStock = Number.isFinite(movie?.stock)
    ? movie.stock
    : Number.isFinite(movie?.existencias)
    ? movie.existencias
    : undefined;

  const outOfStock = rawStock !== undefined && rawStock <= 0;

  const handleBuy = () => {
    if (!addToCart) return;
    if (outOfStock) return; // guard extra
    addToCart(movie);
  };

  return (
    <div className="movieCard">
      {/* Imagen de la película, envuelta en un Link para navegar a la vista de detalle */}
      <Link to={`/detalle/${id}`}>
        <img src={imgSrc} alt={title} className="movieCard__image" />
      </Link>

      <div className="movieCard__info">
        {/* Título de la película */}
        <h3 className="movieCard__title">{title}</h3>

        {/* Director de la película */}
        {director && <p className="movieCard__director">{director}</p>}

        {/* Mostrar precio solo si existe */}
        {hasPrice && <p className="movieCard__price">${price}</p>}

        {/* Badge de stock (solo si viene desde backend) */}
        {rawStock !== undefined && (
          <p
            className={
              "movieCard__stock " +
              (outOfStock ? "movieCard__stock--zero" : "movieCard__stock--ok")
            }
            title={
              outOfStock ? "Sin stock disponible" : `Hay ${rawStock} unidades`
            }
          >
            {outOfStock ? "Sin stock" : `Stock: ${rawStock}`}
          </p>
        )}

        {/* Botón de compra: solo si hay precio y la función addToCart está disponible */}
        {hasPrice && addToCart && (
          <button
            className={
              "movieCard__buyButton" +
              (outOfStock ? " movieCard__buyButton--disabled" : "")
            }
            onClick={handleBuy}
            disabled={outOfStock}
            title={outOfStock ? "Agotada" : "Añadir al carrito"}
          >
            {outOfStock ? "Agotada" : "Comprar"}
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
