# Backend - Spring Boot CRUD API

Spring Boot REST API with JWT authentication and MySQL.

## Prerequisites

- Java 17+
- Maven
- MySQL 8 (or use Docker: `docker-compose up -d` from project root)

## Configuration

Edit `src/main/resources/application.yml` if needed:

- Database: `crud_db` on localhost:3306 (user: root, password: root)
- JWT secret and expiration
- Server port: 8080

## Run

```bash
# From backend directory
mvn spring-boot:run
```

API base: http://localhost:8080

## Endpoints

- **POST** `/api/auth/signup` - Register
- **POST** `/api/auth/login` - Login (returns JWT)
- **GET** `/api/watchlist` - List watchlist (requires Bearer token)
- **POST** `/api/watchlist` - Add symbol (requires Bearer token)
- **GET** `/api/watchlist/{id}` - Get one (requires Bearer token)
- **DELETE** `/api/watchlist/{id}` - Delete (requires Bearer token)
