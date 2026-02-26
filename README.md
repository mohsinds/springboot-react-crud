# Spring Boot + React CRUD

Full-stack CRUD app with JWT authentication. Backend: Spring Boot + MySQL. Frontend: React (Vite) + Tailwind CSS. Authenticated users can manage a cryptocurrency watchlist.

## Quick start

### 1. Start MySQL

```bash
docker-compose up -d
```

### 2. Backend

```bash
cd backend
mvn spring-boot:run
```

API: http://localhost:8080

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

## Project structure

- **backend/** – Spring Boot REST API, JWT auth, watchlist CRUD
- **frontend/** – React SPA with auth context and protected routes
- **docker-compose.yml** – MySQL 8 for local development

## API

- `POST /api/auth/signup` – Register
- `POST /api/auth/login` – Login (returns JWT)
- `GET /api/watchlist` – List watchlist (Bearer token)
- `POST /api/watchlist` – Add symbol (Bearer token)
- `GET /api/watchlist/{id}` – Get one (Bearer token)
- `DELETE /api/watchlist/{id}` – Delete (Bearer token)

## Notes

- Change the JWT secret in production (e.g. via env).
- Default DB: `crud_db`, user `root`, password `root`.
