# VANNA API

Spring Boot commerce API for the VANNA shop and admin console.

## Local run

```bash
# From repository root
docker compose up -d

cd backend
./mvnw spring-boot:run
```

Windows:

```bat
cd backend
mvnw.cmd spring-boot:run
```

API: `http://localhost:8080`  
Health: `http://localhost:8080/api/health`

## Docker

```bash
cd backend
docker build -t vanna-backend .
docker run --rm -p 8080:8080 \
  -e SPRING_DATASOURCE_URL="jdbc:postgresql://host.docker.internal:5433/vanna" \
  -e SPRING_DATASOURCE_USERNAME=vanna \
  -e SPRING_DATASOURCE_PASSWORD=vanna \
  -e VANNA_CORS_ALLOWED_ORIGINS="http://localhost:3000,http://localhost:3001" \
  -e VANNA_JWT_SECRET="replace-with-a-long-random-secret" \
  vanna-backend
```

## Railway deploy

1. Create a new Railway project from this GitHub repository.
2. Set **Root Directory** to `backend`.
3. Use the included `Dockerfile` (Railway builder: Docker).
4. Add the variables below in Railway **Variables**.
5. Generate a public domain for the service.
6. Set `NEXT_PUBLIC_API_URL` on both Vercel apps to that Railway URL (no trailing slash).

### Required variables

| Variable | Example |
| --- | --- |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://HOST/neondb?sslmode=require` |
| `SPRING_DATASOURCE_USERNAME` | Neon database user |
| `SPRING_DATASOURCE_PASSWORD` | Neon database password |
| `VANNA_CORS_ALLOWED_ORIGINS` | `https://vanna-cambodia.vercel.app,https://vanna-cambodiaadmin.vercel.app` |
| `VANNA_JWT_SECRET` | Long random string (32+ characters) |

Railway injects `PORT` automatically. The app binds to `${PORT:8080}`.

### Neon JDBC URL

Convert a Neon URI:

```text
postgresql://USER:PASSWORD@HOST/neondb?sslmode=require
```

to:

```text
jdbc:postgresql://HOST/neondb?sslmode=require
```

Do not commit database credentials to Git.

## Seeded admin

Created on first boot when the users table is empty:

- Email: `admin@vanna.com`
- Password: `Admin123!`
