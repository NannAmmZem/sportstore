# Railway Quick Fix - Backend Not Found

## Problem
Railway is building from root directory, but your backend code is in `/backend` folder.

---

## ✅ Solution: Use Railway Dashboard Settings

### Step 1: Access Service Settings

1. Open Railway dashboard: https://railway.app/
2. Click on your project: **"sportstore"**
3. You'll see services listed
4. **Click on the service** that failed (your backend)

### Step 2: Configure Root Directory

#### Option A: Using Service Settings (If Available)

1. Click **"Settings"** (gear icon ⚙️)
2. Look for **"Service"** or **"Build"** section
3. Find field called **"Root Directory"** or **"Working Directory"**
4. Enter: `backend`
5. Find **"Dockerfile Path"**
6. Enter: `Dockerfile`
7. Click **"Save"** or it auto-saves
8. Click **"Deploy"** button at top

#### Option B: Using Railway Variables (Alternative)

If you don't see "Root Directory" field:

1. Click **"Variables"** tab
2. Add a new variable:
   ```
   RAILWAY_DOCKERFILE_PATH = backend/Dockerfile
   ```
3. Redeploy

---

## 🎯 Better Solution: Create New Service for Backend

If the above doesn't work, start fresh:

### Step 1: Remove Failed Service

1. In Railway dashboard
2. Click on the failed backend service
3. Settings → Scroll to bottom
4. Click **"Remove Service"**
5. Confirm deletion

### Step 2: Add New Service with Correct Settings

1. In your Railway project, click **"+ New"**
2. Select **"GitHub Repo"**
3. Choose **"sportstore"** repository
4. Railway will ask which service to deploy
5. **Important:** Before deploying, Railway should let you configure:
   - **Service Root**: Enter `backend`
   - **Watch Paths**: Enter `backend/**`

If it doesn't ask, deploy anyway, then immediately:

6. Click on the new service
7. Go to Settings
8. Set Root Directory to `backend`
9. Redeploy

---

## 🔧 Alternative: Use Railway CLI

If the dashboard method isn't working:

### Install Railway CLI

```powershell
npm install -g @railway/cli
```

### Login and Link

```bash
# Login to Railway
railway login

# Navigate to your project
cd c:\Users\Nann\Documents\Sport-Shop\Nann

# Link to your Railway project
railway link
```

### Deploy Backend Specifically

```bash
# Go to backend directory
cd backend

# Deploy this directory
railway up
```

This tells Railway to deploy from the `backend` folder!

---

## 📋 Configuration Files Check

Your project should have these files (I already created them):

### File: `backend/railway.toml`
```toml
[build]
builder = "DOCKERFILE"
dockerfilePath = "Dockerfile"

[deploy]
startCommand = "java $JAVA_OPTS -jar app.jar"
healthcheckPath = "/actuator/health"
healthcheckTimeout = 300
restartPolicyType = "ON_FAILURE"
restartPolicyMaxRetries = 5
```

✅ **This file exists** in your `backend` folder.

Railway will read this and know:
- Use Dockerfile (not Nixpacks)
- Dockerfile is at `./Dockerfile` (relative to `backend` folder)

---

## 🎬 Step-by-Step with Railway CLI (Recommended)

This is the EASIEST way:

### 1. Install CLI
```powershell
npm install -g @railway/cli
```

### 2. Login
```bash
railway login
```
Your browser will open, click "Authorize"

### 3. Navigate to Backend
```bash
cd c:\Users\Nann\Documents\Sport-Shop\Nann\backend
```

### 4. Initialize Railway
```bash
railway init
```
Choose your existing project: `sportstore`

### 5. Deploy
```bash
railway up
```

**Done!** Railway will:
- ✅ Build from `backend` directory
- ✅ Use your Dockerfile
- ✅ Deploy to Railway
- ✅ Provide a URL

### 6. Add Database Connection

After deploy succeeds:

```bash
# Add PostgreSQL to project (if not already added)
railway add

# Choose: PostgreSQL
```

Then set environment variables:

```bash
railway variables set NANN_JWT_SECRET="your-long-random-secret-32-chars-min"
railway variables set NANN_CORS_ALLOWED_ORIGINS="http://localhost:3000,http://localhost:3001"
railway variables set SPRING_PROFILES_ACTIVE="prod"
```

---

## 🌐 If Railway CLI Doesn't Work - Manual Dockerfile Path Fix

### Create `railway.json` in ROOT directory

(I already created this for you!)

File: `railway.json` (in root of project)
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "DOCKERFILE",
    "dockerfilePath": "backend/Dockerfile"
  },
  "deploy": {
    "startCommand": "java $JAVA_OPTS -jar app.jar",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

**Now push to GitHub:**
```bash
cd c:\Users\Nann\Documents\Sport-Shop\Nann
git add .
git commit -m "Add Railway configuration for backend deployment"
git push origin main
```

Railway will auto-detect this file and use it!

---

## 🎯 Recommended: Use Monorepo Setup

Railway officially supports monorepos. Here's what to do:

### 1. In Railway Dashboard

1. Go to your project
2. Click **"+ New"** to add a service
3. Select **"GitHub Repo"**
4. Choose your `sportstore` repo
5. Railway detects it's a monorepo
6. **Select: backend**
7. Railway will only deploy the backend folder!

### 2. Add PostgreSQL

1. Click **"+ New"** again
2. Select **"Database"**
3. Choose **"PostgreSQL"**
4. Railway auto-connects it!

### 3. Configure Variables

Click backend service → Variables:
```env
NANN_JWT_SECRET = your-secret-here
NANN_CORS_ALLOWED_ORIGINS = https://your-frontend.vercel.app
SPRING_PROFILES_ACTIVE = prod
```

Railway automatically provides `DATABASE_URL`!

---

## 🐛 Common Errors & Fixes

### Error: "No Dockerfile found"
**Fix:** 
```bash
# Make sure railway.json points to correct path
dockerfilePath = "backend/Dockerfile"
```

### Error: "Build failed: exit code 1"
**Fix:** Check build logs for specific error. Usually:
- Maven dependencies issue
- Java version mismatch
- Missing environment variables

### Error: "Service crashed on startup"
**Fix:** 
- Add `DATABASE_URL` environment variable
- Check that PostgreSQL is added to project
- View logs: Service → Deployments → Click deployment → Logs

---

## ✅ Verification Steps

After deployment:

### 1. Check Service Status
- Dashboard → Service should show "Active" (green)

### 2. Check Logs
- Service → Logs tab
- Should see: "Started NannBackendApplication"

### 3. Test Endpoint
- Get public URL from Service → Settings → Networking → Domain
- Open: `https://your-url.railway.app/api/products`
- Should return: `[]` or list of products

### 4. Test Health Check
- Open: `https://your-url.railway.app/actuator/health`
- Should return: `{"status":"UP"}`

---

## 📞 Still Not Working?

Send me:
1. **Screenshot** of Railway dashboard (services view)
2. **Build logs** (Service → Deployments → Failed deployment → Logs)
3. **Service settings** (Service → Settings → screenshot)

I'll help you debug!

---

## 🚀 Once It's Working

After backend deploys successfully:

### Deploy Frontends to Vercel

```bash
# 1. Go to vercel.com
# 2. Import sportstore repository
# 3. Deploy user-frontend (root: user-frontend)
# 4. Deploy admin-frontend (root: admin-frontend)
# 5. Add env variable to both:
#    NEXT_PUBLIC_API_URL = https://your-backend.railway.app
```

**Then your entire platform is live!** 🎉

---

## 💡 Pro Tip: Railway Templates

For future projects, Railway has templates that work out of the box:
- Spring Boot + PostgreSQL template
- Dockerfile template
- Monorepo template

Browse at: https://railway.app/templates

---

## Summary of Solutions (Try in Order)

1. ✅ **Railway CLI** (easiest): `cd backend && railway up`
2. ✅ **Dashboard Settings**: Set Root Directory to `backend`
3. ✅ **railway.json**: Already created in root (push to GitHub)
4. ✅ **New Service**: Remove old, create new with correct settings
5. ✅ **Contact Support**: Railway Discord is very helpful!

Pick the method that works for you! 🚀
