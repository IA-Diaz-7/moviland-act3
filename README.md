# Moviland — Act. 2 (Microservicios + Gateway + Front)

## Servicios

- Eureka: `http://localhost:8761`
- API Gateway: `http://localhost:8080`
- Buscador: `http://localhost:8081`
- Operador: `http://localhost:8082`
- Front (Vite): `http://localhost:5173`

## Endpoints

**Gateway**

- GET `/movies` — lista/busca (`?q=texto`)
- GET `/movies/{id}` — detalle
- POST `/movies` — crear (dev)
- PUT `/movies/{id}` — actualizar (dev)
- DELETE `/movies/{id}` — borrar (dev)
- GET `/operations` — lista de compras
- POST `/operations` — crear compra `{ movieId, type: "BUY", quantity, amount }`

**Buscador (directo, para debug):**

- `http://localhost:8081/movies` …

**Operador (directo, para debug):**

- `http://localhost:8082/operations` …

## Arranque rápido

1. `eureka-server`: run → `http://localhost:8761`
2. `buscador-service`: run → registra en Eureka
3. `operador-service`: run → registra en Eureka
4. `api-gateway`: run → `http://localhost:8080`
5. Front:
   ```bash
   cd PRACTICA-REACT
   npm i
   npm run dev
   ```
