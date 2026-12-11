# SportStore

Sportswear commerce platform for shoes, clothing, and accessories. SportStore is a full-stack storefront with a customer shop, an operations console, and a REST API backed by PostgreSQL.

[![Shop](https://img.shields.io/badge/shop-Next.js%2015-111111?style=flat-square&logo=nextdotjs&logoColor=white)](user-frontend)
[![Admin](https://img.shields.io/badge/admin-Next.js%2015-111111?style=flat-square&logo=nextdotjs&logoColor=white)](admin-frontend)
[![API](https://img.shields.io/badge/API-Spring%20Boot%204-6DB33F?style=flat-square&logo=springboot&logoColor=white)](backend)
[![Database](https://img.shields.io/badge/database-PostgreSQL%2016-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docker-compose.yml)

## Overview

| Surface | Path | Port/Platform | Role |
| --- | --- | --- | --- |
| Customer shop | [`user-frontend`](user-frontend) | 3000 | Catalog, product pages, cart, checkout, account |
| Operations console | [`admin-frontend`](admin-frontend) | 3001 | Products, categories, and orders |
| Mobile app | [`mobile-app`](mobile-app) | iOS/Android | Native mobile shopping experience |
| Commerce API | [`backend`](backend) | 8080 | Authentication, catalog, cart, orders |
| Database | [`docker-compose.yml`](docker-compose.yml) | 5433 | PostgreSQL 16 |

## Features

### Mobile App Internationalization 🌍

The mobile app supports **3 languages** with seamless switching:

- **English** (🇺🇸 English) - Default international language
- **Khmer** (🇰🇭 ខ្មែរ) - For Cambodian market
- **Chinese** (🇨🇳 中文) - For Chinese-speaking users

**Key features:**
- 120+ translations covering the entire app
- Instant language switching without restart
- Persistent language preference (saved locally)
- Professional localization using Flutter's i18n framework
- Easy to extend - add new languages in minutes

**For developers:** See [`mobile-app/LOCALIZATION.md`](mobile-app/LOCALIZATION.md) for complete internationalization guide.

## Architecture

```text
Mobile (Flutter)       ┐
Browser                │
  ├── Shop (:3000) ────┼── REST API (Spring Boot :8080)
  └── Admin (:3001) ───┘       │
                               └── PostgreSQL (:5433)
```

## Stack

- **Shop and admin** — Next.js 15 App Router, React 19, TypeScript, Tailwind CSS
- **Mobile app** — Flutter 3.14, Dart 3.14, Material Design, Multi-language support (EN/KM/ZH)
- **API** — Java 21, Spring Boot 4, Spring Security, JWT, Spring Data JPA
- **Data** — PostgreSQL 16 (Docker)

## Prerequisites

- Node.js 20 or later
- JDK 21 or later
- Docker Desktop
- Flutter 3.14 or later (for mobile app)

## Local setup

Start the database:

```bash
docker compose up -d
```

| Setting | Value |
| --- | --- |
| Database | `sportstore` |
| User | `sportstore` |
| Password | `sportstore` |
| JDBC | `jdbc:postgresql://localhost:5433/sportstore` |

Start the API:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows:

```bat
cd backend
mvnw.cmd spring-boot:run
```

Start the shop:

```bash
cd user-frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Start the console:

```bash
cd admin-frontend
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

The frontends call `NEXT_PUBLIC_API_URL`. When it is unset, they use `http://localhost:8080`.

Start the mobile app (optional):

```bash
cd mobile-app
flutter pub get
flutter run
```

Choose your target device (Android emulator, iOS simulator, or physical device).

**Mobile app features:**
- 🌍 Multi-language support: English, Khmer (ខ្មែរ), Chinese (中文)
- 📱 Native shopping experience with cart and authentication
- 🔄 Instant language switching with persistent preference
- 📚 See [`mobile-app/LOCALIZATION.md`](mobile-app/LOCALIZATION.md) for i18n documentation

### Development account

The API seeds an administrator on first start. These credentials are for local development only.

| Field | Value |
| --- | --- |
| Email | `admin@sportstore.com` |
| Password | `Admin123!` |

## API

| Area | Endpoints | Access |
| --- | --- | --- |
| Auth | `POST /api/auth/register`, `POST /api/auth/login` | Public |
| Catalog | `GET /api/categories`, `GET /api/products`, `GET /api/products/{idOrSlug}` | Public |
| Cart | `GET`, `POST`, `PATCH`, `DELETE /api/cart` | JWT |
| Orders | `POST /api/orders`, `GET /api/orders/me` | JWT |
| Admin | `/api/admin/products`, `/api/admin/categories`, `/api/admin/orders` | JWT + `ROLE_ADMIN` |

## Repository

```text
sportstore/
├── user-frontend/     Customer shop
├── admin-frontend/    Operations console
├── mobile-app/        Flutter mobile app (English, Khmer, Chinese)
├── backend/           Commerce API
├── scripts/           Asset utilities
└── docker-compose.yml PostgreSQL
```

## Production deploy

| App | Host |
| --- | --- |
| Shop | [sportstore-shop.vercel.app](https://sportstore-shop.vercel.app/) |
| Admin | [sportstore-admin.vercel.app](https://sportstore-admin.vercel.app/login) |
| API | Railway (Docker) — see [`backend/README.md`](backend/README.md) |
| Database | Neon PostgreSQL |

On Railway, set the root directory to `backend` and use the Dockerfile. Point both Vercel projects at the Railway API URL with `NEXT_PUBLIC_API_URL`.

## Notes

Checkout records a paid order for demonstration. A payment provider is not connected. Change the JWT secret and database credentials before any shared or production deployment. Never commit Neon or Railway secrets to Git.

## License

Proprietary. © SportStore. All rights reserved.
