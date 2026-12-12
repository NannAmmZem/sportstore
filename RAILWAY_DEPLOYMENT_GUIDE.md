# Railway Deployment Guide - NANN SportStore

Complete guide to deploy your backend + PostgreSQL database to Railway.

---

## 🚂 Quick Fix for "Build Failed" Error

### Problem: Railway can't find the right directory

Railway is trying to build from the root, but your backend is in `/backend` folder.

### Solution: Configure Railway Settings

1. **Go to your Railway project**
2. **Click on your backend service**
3. **Go to "Settings" tab**
4. **Scroll to "Build" section**
5. **Set these values:**

```
Root Directory: backend
Dockerfile Path: backend/Dockerfile
```

**OR** if that doesn't work:

```
Root Directory: /
Dockerfile Path: backend/Dockerfile
```

6. **Click "Redeploy"**

---

## 📋 Complete Deployment Steps

### Step 1: Create Railway Project (1 min)

1. Go to: https://railway.app/
2. Click **"Login"** → Sign in with GitHub
3. Click **"New Project"**
4. Choose **"Deploy from GitHub repo"**
5. Select your `sportstore` repository
6. Click **"Deploy"**

---

### Step 2: Add PostgreSQL Database (1 min)

1. In your Railway project dashboard
2. Click **"+ New"**
3. Select **"Database"**
4. Choose **"Add PostgreSQL"**
5. Railway creates a PostgreSQL database automatically!

**Railway will auto-generate these variables:**
- `PGHOST`
- `PGPORT` 
- `PGUSER`
- `PGPASSWORD`
- `PGDATABASE`
- `DATABASE_URL`

---

### Step 3: Configure Backend Service (5 min)

1. **Click on your backend service** (not the database)
2. **Go to "Settings" tab**

#### A. Set Root Directory
Scroll to **"Build"** section:
```
Root Directory: backend
```

#### B. Set Dockerfile Path
```
Dockerfile Path: Dockerfile
```

#### C. Set Health Check (Optional)
Scroll to **"Deploy"** section:
```
Health Check Path: /actuator/health
Health Check Timeout: 300
```

3. **Go to "Variables" tab**
4. **Add these environment variables:**

```env
# Database Connection (use Railway's provided values)
SPRING_DATASOURCE_URL=jdbc:postgresql://${PGHOST}:${PGPORT}/${PGDATABASE}
SPRING_DATASOURCE_USERNAME=${PGUSER}
SPRING_DATASOURCE_PASSWORD=${PGPASSWORD}

# Or use the DATABASE_URL directly (Railway auto-provides this)
# Spring Boot will auto-detect DATABASE_URL

# JWT Security (CHANGE THIS!)
NANN_JWT_SECRET=change-this-to-a-very-secure-random-32-char-string-now

# CORS - Add your Vercel URLs here
NANN_CORS_ALLOWED_ORIGINS=https://nann-shop.vercel.app,https://nann-admin.vercel.app,http://localhost:3000,http://localhost:3001

# Application URLs
NANN_SHOP_URL=https://nann-shop.vercel.app
NANN_API_PUBLIC_URL=${RAILWAY_PUBLIC_DOMAIN}

# Spring Profile
SPRING_PROFILES_ACTIVE=prod

# Optional: Cloudinary (if using)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional: Bakong Payment
BAKONG_MERCHANT_NAME=NANN Store
BAKONG_MERCHANT_CITY=Phnom Penh
BAKONG_CURRENCY=KHR
```

5. **Click "Redeploy"**

---

### Step 4: Connect Backend to Database (Automatic)

Railway automatically connects services in the same project!

**To verify connection:**
1. Click on your backend service
2. Go to "Logs" tab
3. Look for:
   ```
   ✅ HikariPool-1 - Start completed
   ✅ Started NannBackendApplication
   ```

If you see errors, check the "Variables" tab has correct database connection.

---

### Step 5: Get Your Backend URL

1. Click on your backend service
2. Go to "Settings" tab
3. Scroll to "Networking" → **"Generate Domain"**
4. Railway will give you a URL like:
   ```
   https://sportstore-production-xxxx.up.railway.app
   ```

5. **Test it:** Open in browser:
   ```
   https://your-backend-url.railway.app/api/products
   ```

Should return: `[]` (empty array)

---

## 🔧 Fixing Common Railway Errors

### Error: "Build Failed"

**Symptoms:** Red "Build failed" message

**Solutions:**

1. **Check Root Directory:**
   - Settings → Build → Root Directory: `backend`
   
2. **Check Dockerfile Path:**
   - Settings → Build → Dockerfile Path: `Dockerfile`

3. **Check Build Logs:**
   - Click service → "Deployments" tab → Click failed deployment
   - Read error message
   - Common issues:
     - Maven build failed: Check `pom.xml`
     - File not found: Check paths in Dockerfile
     - Out of memory: Reduce Maven parallel builds

4. **Try Manual Dockerfile Path:**
   - Set Dockerfile Path to: `backend/Dockerfile`
   - Or set Root Directory to: `/` and Dockerfile Path to: `backend/Dockerfile`

---

### Error: "Application Failed to Start"

**Symptoms:** Build succeeds but app crashes

**Solutions:**

1. **Check Database Connection:**
   - Variables tab → Verify `DATABASE_URL` exists
   - Or verify individual `PGHOST`, `PGUSER`, etc. are set
   - Backend logs should show: "HikariPool-1 - Start completed"

2. **Check Environment Variables:**
   - `NANN_JWT_SECRET` must be set (32+ characters)
   - `NANN_CORS_ALLOWED_ORIGINS` should include your frontend URLs

3. **Check Java Version:**
   - Your Dockerfile uses Java 21
   - Make sure Railway is using correct version

4. **View Logs:**
   - Deployments → Click deployment → View logs
   - Look for error stack traces

---

### Error: "Port Already in Use"

**Solution:**
Your app listens on port 8080 by default. Railway needs you to use `PORT` env variable.

**Fix:** Railway automatically sets `PORT` variable, Spring Boot will use it.

If not, add to Variables:
```
SERVER_PORT=${PORT}
```

---

### Error: "Database Connection Refused"

**Solutions:**

1. **Check Database is Running:**
   - Click PostgreSQL service
   - Should show "Active" status

2. **Check Network:**
   - Both services must be in same project
   - Railway auto-connects them via private network

3. **Use Railway's DATABASE_URL:**
   - Remove custom `SPRING_DATASOURCE_URL`
   - Let Spring Boot detect `DATABASE_URL` automatically

---

## 🎯 Recommended Railway Configuration

### Option 1: Simple Setup (Recommended)

**Variables to set:**
```env
# Railway provides DATABASE_URL automatically
# Just add these:

NANN_JWT_SECRET=your-secure-random-secret-32-chars-min
NANN_CORS_ALLOWED_ORIGINS=https://nann-shop.vercel.app,https://nann-admin.vercel.app
SPRING_PROFILES_ACTIVE=prod
```

**Spring Boot will auto-detect:**
- `DATABASE_URL` (Railway provides this)
- `PORT` (Railway provides this)

---

### Option 2: Explicit Configuration

**Variables to set:**
```env
# Database (explicit)
SPRING_DATASOURCE_URL=jdbc:postgresql://${PGHOST}:${PGPORT}/${PGDATABASE}
SPRING_DATASOURCE_USERNAME=${PGUSER}
SPRING_DATASOURCE_PASSWORD=${PGPASSWORD}

# App config
NANN_JWT_SECRET=your-secure-random-secret-32-chars-min
NANN_CORS_ALLOWED_ORIGINS=https://nann-shop.vercel.app,https://nann-admin.vercel.app
SERVER_PORT=${PORT}
SPRING_PROFILES_ACTIVE=prod
```

---

## 📊 Railway vs Local Docker Comparison

| Aspect | Local Docker | Railway |
|--------|--------------|---------|
| **Database** | `docker compose up -d` | Auto-managed PostgreSQL |
| **Port** | 5433 | Assigned by Railway |
| **Connection** | localhost:5433 | Private network |
| **Data Persistence** | Docker volume | Railway volume (persistent) |
| **Backups** | Manual | Railway handles it |
| **Cost** | Free | $5 credits/month (free tier) |

---

## ✅ Deployment Checklist

Before deploying:
- [ ] Code pushed to GitHub
- [ ] `backend/Dockerfile` exists and works locally
- [ ] Railway project created
- [ ] PostgreSQL database added to Railway project
- [ ] Backend service configured (Root Directory: `backend`)
- [ ] Environment variables set (especially `NANN_JWT_SECRET`)
- [ ] Domain generated for backend
- [ ] Deployment successful (check logs)
- [ ] Can access `/api/products` endpoint
- [ ] Database tables created automatically

---

## 🔒 Security Checklist

Production security:
- [ ] Changed `NANN_JWT_SECRET` to secure random string
- [ ] Database password is strong (Railway auto-generates)
- [ ] CORS origins set to your actual frontend URLs only
- [ ] No secrets committed to Git
- [ ] SSL enabled (Railway does this automatically)
- [ ] Environment variables set in Railway dashboard only

---

## 📱 After Backend is Deployed

### Deploy Frontends to Vercel:

1. **User Shop:**
   - Go to vercel.com → New Project
   - Import `sportstore` repo
   - Root Directory: `user-frontend`
   - Add environment variable:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend.railway.app
     ```
   - Deploy!

2. **Admin Console:**
   - Same steps
   - Root Directory: `admin-frontend`
   - Same environment variable
   - Deploy!

---

## 💡 Pro Tips

### 1. View Real-Time Logs
```
Railway Dashboard → Service → Logs tab
```
Watch logs in real-time to see what's happening.

### 2. Connect to Database
```
Railway Dashboard → PostgreSQL service → Connect tab
```
Get connection details to connect via pgAdmin or psql.

### 3. Railway CLI (Advanced)
```bash
# Install
npm install -g @railway/cli

# Login
railway login

# Link project
railway link

# View logs
railway logs

# Deploy
railway up
```

### 4. Monitor Usage
```
Railway Dashboard → Project → Usage tab
```
Track your $5 monthly credits usage.

### 5. Automatic Deploys
Railway auto-deploys when you push to GitHub main branch!

---

## 🆘 Still Having Issues?

### Quick Diagnosis

1. **Check Build Logs:**
   - Deployments → Click deployment → Build logs
   - Look for red error messages

2. **Check Runtime Logs:**
   - Service → Logs tab
   - Look for Java stack traces

3. **Test Locally First:**
   ```bash
   # Build Docker image locally
   cd backend
   docker build -t nann-backend .
   
   # Run it
   docker run -p 8080:8080 \
     -e SPRING_DATASOURCE_URL=jdbc:postgresql://host.docker.internal:5433/sportstore \
     -e SPRING_DATASOURCE_USERNAME=sportstore \
     -e SPRING_DATASOURCE_PASSWORD=sportstore \
     nann-backend
   ```

4. **Common Error Messages:**

   **"Cannot find module"** → Missing dependency in pom.xml
   
   **"Connection refused"** → Database not connected
   
   **"Port 8080 already in use"** → Need to use Railway's PORT variable
   
   **"Out of memory"** → Reduce Maven memory or upgrade Railway plan

---

## 📚 Useful Links

- **Railway Docs:** https://docs.railway.app/
- **Railway Status:** https://status.railway.app/
- **Railway Discord:** https://discord.gg/railway (great community support!)
- **Spring Boot Docs:** https://spring.io/projects/spring-boot
- **Docker Best Practices:** https://docs.docker.com/develop/dev-best-practices/

---

## 🎉 Success Criteria

Your deployment is working when:
- ✅ Build completes without errors
- ✅ Service shows "Active" status
- ✅ Logs show "Started NannBackendApplication"
- ✅ Can access: `https://your-backend.railway.app/api/products`
- ✅ Returns empty array `[]` or list of products
- ✅ Admin login works when frontend connects

**Congratulations! Your backend + database are now hosted on Railway!** 🚀

---

## 📞 Need More Help?

**Railway Support:**
- Discord: https://discord.gg/railway
- Email: team@railway.app

**This Project:**
- GitHub Issues: https://github.com/NannAmmZem/sportstore/issues

**For deployment issues, provide:**
1. Build logs (from Railway)
2. Runtime logs (last 50 lines)
3. Environment variables (without secrets!)
4. Error message screenshot
