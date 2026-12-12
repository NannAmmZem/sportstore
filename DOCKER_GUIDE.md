# Docker Guide - NANN SportStore

This guide covers using Docker for local development and deploying to production.

---

## 🏠 Local Development with Docker

### Quick Start (What You Already Have)

Your project is already set up with Docker! Here's how to use it:

#### 1. Start Database

```bash
# Start PostgreSQL in Docker
docker compose up -d

# Check if running
docker ps
```

You should see:
```
CONTAINER ID   IMAGE                COMMAND                  STATUS         PORTS                    NAMES
abc123...      postgres:16-alpine   "docker-entrypoint.s…"   Up 2 minutes   0.0.0.0:5433->5432/tcp   sportstore-postgres
```

#### 2. Connect Backend to Docker Database

Your backend automatically connects to Docker PostgreSQL when you run locally.

**Default connection (from `application.yml`):**
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5433/sportstore
    username: sportstore
    password: sportstore
```

#### 3. Start Backend

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

#### 4. Start Frontends

```bash
# User shop
cd user-frontend
npm run dev

# Admin console (in another terminal)
cd admin-frontend
npm run dev
```

**That's it!** Everything runs locally with Docker database.

---

## 🐳 Docker Commands You'll Use

### Database Management

```bash
# Start database
docker compose up -d

# Stop database
docker compose down

# Stop and remove all data (fresh start)
docker compose down -v

# View logs
docker logs sportstore-postgres

# Access PostgreSQL shell
docker exec -it sportstore-postgres psql -U sportstore -d sportstore

# Restart database
docker restart sportstore-postgres

# Check database status
docker compose ps
```

### Useful PostgreSQL Commands (Inside Container)

```bash
# Connect to database
docker exec -it sportstore-postgres psql -U sportstore -d sportstore

# Once inside, run:
\dt              # List tables
\d products      # Describe products table
\q               # Quit

# Run SQL query from outside
docker exec -it sportstore-postgres psql -U sportstore -d sportstore -c "SELECT * FROM products;"

# Backup database
docker exec sportstore-postgres pg_dump -U sportstore sportstore > backup.sql

# Restore database
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < backup.sql
```

---

## 🌐 Production Deployment (Without Docker Desktop)

For production hosting (Railway, Render, etc.), you have two options:

### Option 1: Use Managed Database (Recommended ⭐)

**Local:** Docker PostgreSQL  
**Production:** Neon/Supabase (cloud-hosted)

#### Why?
- ✅ Free tier available (Neon: 10GB)
- ✅ Automatic backups
- ✅ Better performance
- ✅ No container management needed
- ✅ SSL included

#### Setup:

1. **Keep Docker locally:**
   ```bash
   docker compose up -d
   ```

2. **For production, use cloud database:**
   - Sign up at [Neon.tech](https://neon.tech)
   - Create database
   - Get connection string
   - Set environment variable on Railway/Render

**Environment Variables (Production):**
```env
# Local (.env)
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5433/sportstore

# Production (Railway/Render Variables)
SPRING_DATASOURCE_URL=jdbc:postgresql://ep-xxx.neon.tech/neondb?sslmode=require
SPRING_DATASOURCE_USERNAME=neondb_owner
SPRING_DATASOURCE_PASSWORD=your_password
```

---

### Option 2: Deploy Docker Containers (Advanced)

Deploy your entire stack (backend + database) using Docker.

**Where to deploy:**
- Railway (supports Docker)
- Render (supports Docker)
- Fly.io (best for Docker)
- DigitalOcean App Platform

#### Create Docker Compose for Production

Create `docker-compose.production.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: sportstore
      POSTGRES_USER: sportstore
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}  # Use env var
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - app-network
    restart: unless-stopped

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/sportstore
      SPRING_DATASOURCE_USERNAME: sportstore
      SPRING_DATASOURCE_PASSWORD: ${POSTGRES_PASSWORD}
      NANN_JWT_SECRET: ${JWT_SECRET}
      NANN_CORS_ALLOWED_ORIGINS: ${FRONTEND_URLS}
    ports:
      - "8080:8080"
    depends_on:
      - postgres
    networks:
      - app-network
    restart: unless-stopped

volumes:
  postgres_data:

networks:
  app-network:
```

---

## 📋 Complete Local Development Workflow

### Daily Workflow

```bash
# 1. Start Docker Desktop (if not running)

# 2. Start database
cd c:\Users\Nann\Documents\Sport-Shop\Nann
docker compose up -d

# 3. Start backend (new terminal)
cd backend
.\mvnw.cmd spring-boot:run

# 4. Start user shop (new terminal)
cd user-frontend
npm run dev

# 5. Start admin (new terminal)
cd admin-frontend
npm run dev

# Your apps are now running:
# - Database: localhost:5433
# - Backend: http://localhost:8080
# - Shop: http://localhost:3000
# - Admin: http://localhost:3001
```

### Stop Everything

```bash
# Stop backend: Ctrl+C in terminal

# Stop database
docker compose down

# Or stop without removing data
docker stop sportstore-postgres
```

---

## 🔧 Troubleshooting Docker Issues

### Issue: "Port 5433 already in use"

**Solution 1: Stop conflicting container**
```bash
docker ps -a
docker stop [container-id]
```

**Solution 2: Change port in docker-compose.yml**
```yaml
ports:
  - "5434:5432"  # Use different port
```

Then update `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5434/sportstore
```

---

### Issue: "Cannot connect to Docker daemon"

**Solutions:**
1. **Start Docker Desktop** - Open Docker Desktop app
2. **Check Docker service:**
   ```bash
   docker version
   ```
3. **Restart Docker Desktop**

---

### Issue: "Database does not exist"

**Solution: Recreate database**
```bash
# Remove everything and start fresh
docker compose down -v
docker compose up -d

# Wait 10 seconds for database to initialize
# Then start backend (it will create tables)
cd backend
.\mvnw.cmd spring-boot:run
```

---

### Issue: "Too many connections"

**Solution: Restart database**
```bash
docker restart sportstore-postgres
```

Or adjust pool size in `application.yml`:
```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 5
```

---

## 🎯 Recommended Setup for Each Environment

### Local Development ✅
```
Database: Docker (docker-compose up -d)
Backend:  Local (.\mvnw.cmd spring-boot:run)
Frontend: Local (npm run dev)
```

**Why?**
- Fast development
- Easy to reset
- No internet needed
- Free

---

### Staging/Testing
```
Database: Neon Free Tier (10GB)
Backend:  Railway (Docker deployment)
Frontend: Vercel (auto-deploy from Git)
```

**Why?**
- Test production setup
- Share with team
- Still free

---

### Production
```
Database: Neon Pro ($19/month) or Railway
Backend:  Railway ($5-10/month)
Frontend: Vercel (free or $20/month for team)
```

**Why?**
- Reliable
- Scalable
- Automated backups
- Professional support

---

## 📊 Docker vs Cloud Database Comparison

| Aspect | Docker (Local) | Cloud Database (Neon) |
|--------|----------------|------------------------|
| **Cost** | Free | Free (10GB) |
| **Setup** | 1 command | 5 minutes |
| **Performance** | Very fast | Fast |
| **Backups** | Manual | Automatic |
| **Accessible from** | Localhost only | Anywhere |
| **Best for** | Development | Production |
| **Requires** | Docker Desktop | Internet only |

---

## 🚀 Production Deployment Options

### Option A: Railway (Backend + DB separate) ⭐

**Best for:** Easy deployment, reliable

```
1. Database: Neon (free 10GB)
2. Backend: Deploy Docker to Railway
3. Frontend: Vercel (auto-deploy)
```

**Steps:**
1. Create Neon database
2. Push code to GitHub
3. Connect Railway to GitHub
4. Set environment variables
5. Deploy!

**Cost:** $0-5/month

---

### Option B: All-in-One Docker on Railway

**Best for:** Keeping everything in Docker

```
1. Use Railway Docker deployment
2. Add PostgreSQL service
3. Connect backend to Railway's PostgreSQL
```

**Cost:** $5-10/month

---

### Option C: Fly.io (Full Docker)

**Best for:** Advanced Docker users

Deploy complete `docker-compose.yml` to Fly.io.

**Cost:** Free tier available

---

## 🎓 Docker Tips & Best Practices

### 1. Data Persistence
Your data is stored in Docker volume `sportstore_pg_data`:
```bash
# View volumes
docker volume ls

# Remove volume (deletes all data!)
docker volume rm nann_sportstore_pg_data
```

### 2. Backup Strategy
```bash
# Backup (run this weekly)
docker exec sportstore-postgres pg_dump -U sportstore sportstore > backup-$(date +%Y%m%d).sql

# Restore
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < backup-20261217.sql
```

### 3. Health Checks
```bash
# Check if database is ready
docker exec sportstore-postgres pg_isready -U sportstore -d sportstore
```

### 4. Monitor Resources
```bash
# View resource usage
docker stats sportstore-postgres
```

### 5. Clean Up
```bash
# Remove stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove everything unused
docker system prune -a
```

---

## 📝 Common Docker Workflows

### Reset Database (Fresh Start)
```bash
docker compose down -v
docker compose up -d
cd backend
.\mvnw.cmd spring-boot:run  # Creates tables
```

### View Live Logs
```bash
docker logs -f sportstore-postgres
```

### Copy Data Out
```bash
docker cp sportstore-postgres:/var/lib/postgresql/data ./backup-data
```

### Update PostgreSQL Version
Edit `docker-compose.yml`:
```yaml
postgres:
  image: postgres:17-alpine  # Updated version
```

Then:
```bash
docker compose down
docker compose up -d
```

---

## ✅ Checklist: Docker Setup Working?

- [ ] Docker Desktop is running
- [ ] `docker compose up -d` starts successfully
- [ ] `docker ps` shows sportstore-postgres container
- [ ] Backend connects without errors
- [ ] Can access http://localhost:8080/api/products
- [ ] Admin login works
- [ ] Data persists after stopping/starting Docker

If all checked ✅ - You're good to go!

---

## 🆘 Get Help

**Docker Issues:**
- Docker Desktop: https://docs.docker.com/desktop/
- Docker Compose: https://docs.docker.com/compose/

**Database Issues:**
- PostgreSQL Docs: https://www.postgresql.org/docs/

**Deployment Help:**
- Railway: https://railway.app/help
- Render: https://render.com/docs
- Fly.io: https://fly.io/docs

---

## 🎯 Summary

**For Local Development:**
```bash
docker compose up -d        # ✅ Use this
.\mvnw.cmd spring-boot:run  # ✅ Connects to Docker
npm run dev                 # ✅ Works with Docker
```

**For Production:**
- Use cloud database (Neon) ⭐ **Recommended**
- OR deploy Docker containers (advanced)

**You get the best of both worlds:**
- 🏠 Docker locally (fast, easy, free)
- 🌐 Cloud database in production (reliable, scalable)
