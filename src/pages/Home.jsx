/**
 * Home.jsx (con datos reales desde el Gateway)
 *
 * - Carga la lista de películas desde /movies (vía Gateway → buscador-service).
 * - Mantiene tu SearchBar y el hook useFiltrarPeliculas para filtrar en cliente.
 * - Adapta las claves del backend al formato que espera tu UI.
 */

import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import useFiltrarPeliculas from "../hooks/useFiltrarPeliculas";
import { getMovies } from "../api";
import "../styles/Home.css";

function Home() {
  // término a filtrar (SearchBar)
  const [searchTerm, setSearchTerm] = useState("");
  // lista real de películas cargadas desde la API
  const [movies, setMovies] = useState([]);
  // estado de carga/errores
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Cargar catálogo al montar
  useEffect(() => {
    (async () => {
      try {
        const data = await getMovies(); // Gateway → buscador-service
        setMovies(data);
      } catch (e) {
        setError(e.message || "No se pudieron cargar las películas");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Reutiliza tu hook para filtrar en frontend
  const filteredMovies = useFiltrarPeliculas(movies, searchTerm);

  if (loading) return <p className="home">Cargando…</p>;
  if (error)
    return (
      <p className="home" style={{ color: "crimson" }}>
        {error}
      </p>
    );

  return (
    <div className="home">
      <h1 className="home__title">Catálogo de Películas</h1>
      <SearchBar onSearch={setSearchTerm} />
      <MovieGrid movies={filteredMovies} />
    </div>
  );
}

export default Home;
