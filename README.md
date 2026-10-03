# VANNA Full-Stack E-commerce

Sportswear store scaffold branded as **VANNA**, with:

- `user-frontend` — Next.js + Tailwind shop (port **3000**)
- `admin-frontend` — Next.js + Tailwind admin (port **3001**)
- `backend` — Spring Boot REST API (port **8080**)
- PostgreSQL via Docker Compose (host port **5433** → container 5432)

The existing PUMA static clone (`us/`, `assets/`, etc.) is left untouched as reference only.

## Prerequisites

- Node.js 20+
- Java 21+ (JDK 23 works)
- Docker Desktop running

## 1. Start PostgreSQL

```bash
docker compose up -d
```

Database: `vanna` / user: `vanna` / password: `vanna`  
Host JDBC URL: `jdbc:postgresql://localhost:5433/vanna`

## 2. Start backend

```bash
cd backend
./mvnw spring-boot:run
```

Windows:

```bat
cd backend
mvnw.cmd spring-boot:run
```

Seeded admin:

- Email: `admin@vanna.com`
- Password: `Admin123!`

## 3. Start user shop

```bash
cd user-frontend
npm install
npm run dev
```

Open http://localhost:3000

## 4. Start admin dashboard

```bash
cd admin-frontend
npm install
npm run dev
```

Open http://localhost:3001

## API overview

| Area | Endpoints |
|------|-----------|
| Auth | `POST /api/auth/register`, `POST /api/auth/login` |
| Catalog | `GET /api/categories`, `GET /api/products`, `GET /api/products/{idOrSlug}` |
| Cart | `GET/POST/PATCH/DELETE /api/cart...` (JWT) |
| Orders | `POST /api/orders`, `GET /api/orders/me` (JWT) |
| Admin | `/api/admin/products`, `/api/admin/categories`, `/api/admin/orders` (JWT + ROLE_ADMIN) |

## Notes

- Checkout creates a `PAID` order without a payment gateway (demo MVP).
- Frontends read `NEXT_PUBLIC_API_URL` (default `http://localhost:8080`).
