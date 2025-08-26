/**
 * Orders.jsx — Lista de compras realizadas (operaciones).
 * Lee GET /operations y las muestra en una tabla simple.
 */

import React, { useEffect, useState } from "react";
import { getOperations } from "../api";

function Orders() {
  const [ops, setOps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getOperations();
        // Orden descendente por fecha
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setOps(data);
      } catch (e) {
        setMsg(e.message || "No se pudieron cargar las compras");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando…</p>;
  if (msg) return <p>{msg}</p>;

  if (!ops.length) return <p>No hay compras todavía.</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Mis compras</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>#</th>
            <th style={th}>Pelicula (ID)</th>
            <th style={th}>Tipo</th>
            <th style={th}>Cantidad</th>
            <th style={th}>Monto</th>
            <th style={th}>Estatus</th>
            <th style={th}>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {ops.map((op) => (
            <tr key={op.id}>
              <td style={td}>{op.id}</td>
              <td style={td}>{op.movieId}</td>
              <td style={td}>{op.type}</td>
              <td style={td}>{op.quantity}</td>
              <td style={td}>${op.amount}</td>
              <td style={td}>{op.status}</td>
              <td style={td}>
                {op.createdAt ? new Date(op.createdAt).toLocaleString() : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// estilos inline sencillos para no tocar otros CSS
const th = {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "8px",
};
const td = { borderBottom: "1px solid #eee", padding: "8px" };

export default Orders;
