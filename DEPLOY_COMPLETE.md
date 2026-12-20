# Complete Deployment Guide - NANN SportStore

This guide will help you deploy the entire SportStore platform in ~30 minutes.

---

## 🎯 What We'll Deploy

```
✅ Database (Neon) - PostgreSQL hosting
✅ Backend API (Railway) - Spring Boot + Docker
✅ User Shop (Vercel) - Next.js frontend
✅ Admin Console (Vercel) - Next.js admin
```

**Total Cost:** $0/month (free tiers)

---

## 📋 Prerequisites

Before starting, make sure you have accounts at:

1. **GitHub** (you already have this ✅)
2. **Neon** - Sign up at https://neon.tech (use GitHub login)
3. **Railway** - Sign up at https://railway.app (use GitHub login)
4. **Vercel** - Sign up at https://vercel.com (use GitHub login)

**All free - no credit card required for free tiers!**

---

## 🚀 Deployment Steps

### STEP 1: Deploy Database to Neon (5 minutes)

1. **Go to:** https://neon.tech/
2. **Click:** "Sign up" → Choose "Continue with GitHub"
3. **Authorize** Neon to access your GitHub
4. **Click:** "Create a project"
5. **Fill in:**
   - Project name: `nann-sportstore`
   - Database name: `neondb` (default)
   - Region: Choose closest (Singapore, Tokyo, or US)
   - PostgreSQL version: 16
6. **Click:** "Create Project"

**Wait 30 seconds... Database created!** ✅

7. **Copy connection string** (you'll see it on screen):
   ```
   postgresql://neondb_owner:AbC123XyZ...@ep-cool-name.aws.neon.tech/neondb?sslmode=require
   ```

8. **Save this connection string** - you'll need it!

---

### STEP 2: Import Database Schema (2 minutes)

**Option A: Using pgAdmin or psql (if you have it)**
```bash
psql "postgresql://neondb_owner:AbC123XyZ...@ep-cool-name.aws.neon.tech/neondb?sslmode=require" < database/sportstore-schema.sql
psql "YOUR_CONNECTION_STRING" < database/sportstore-sample-data.sql
```

**Option B: Using Neon's SQL Editor (easier)**

1. In Neon dashboard, click **"SQL Editor"**
2. Open `database/sportstore-schema.sql` in a text editor
3. **Copy all content** (Ctrl+A, Ctrl+C)
4. **Paste** into Neon SQL Editor
5. Click **"Run"**
6. Repeat for `database/sportstore-sample-data.sql`

**Database is ready!** ✅

---

### STEP 3: Deploy Backend to Railway (10 minutes)

1. **Go to:** https://railway.app/
2. **Click:** "Login" → "Login with GitHub"
3. **Authorize** Railway
4. **Click:** "New Project"
5. **Choose:** "Deploy from GitHub repo"
6. **Select:** `sportstore` repository
7. **Railway will scan** your repo (wait 10 seconds)

**Configure the service:**

8. **Click** on the service that was created
9. **Click** "Variables" tab
10. **Add these variables** (click "+ Add Variable" for each):

```env
SPRING_DATASOURCE_URL=jdbc:postgresql://ep-your-neon-host.aws.neon.tech/neondb?sslmode=require
SPRING_DATASOURCE_USERNAME=neondb_owner
SPRING_DATASOURCE_PASSWORD=your_neon_password

NANN_JWT_SECRET=change-this-to-a-very-long-secure-random-string-32-chars-minimum-abc123xyz789

NANN_CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

SPRING_PROFILES_ACTIVE=prod
```

**Important:** Use YOUR Neon connection details from Step 1!

11. **Click** "Settings" tab
12. **Scroll to "Build"** section
13. **Set:**
    - Root Directory: `backend`
    - Dockerfile Path: `Dockerfile`

14. **Click** "Deploy" button at the top

**Wait 2-3 minutes for deployment...**

15. When done, **go to "Settings"** → **"Networking"**
16. **Click** "Generate Domain"
17. **Copy your backend URL:**
    ```
    https://nann-backend-production-xxxx.up.railway.app
    ```

**Backend is live!** ✅

**Test it:** Open `https://your-backend-url.railway.app/api/products`  
Should show: `[]` or list of products

---

### STEP 4: Deploy User Shop to Vercel (5 minutes)

1. **Go to:** https://vercel.com/
2. **Click:** "Sign Up" → "Continue with GitHub"
3. **Authorize** Vercel
4. **Click:** "Add New..." → "Project"
5. **Find** your `sportstore` repository
6. **Click** "Import"

**Configure:**

7. **Project Name:** `nann-shop` (or any name you like)
8. **Framework Preset:** Next.js (auto-detected)
9. **Root Directory:** Click "Edit" → Enter `user-frontend`
10. **Build Command:** `npm run build` (default)
11. **Output Directory:** `.next` (default)

**Environment Variables:**

12. **Click** "Environment Variables"
13. **Add:**
    ```
    Name: NEXT_PUBLIC_API_URL
    Value: https://your-backend-url.railway.app
    ```
    (Use YOUR Railway backend URL from Step 3!)

14. **Click** "Deploy"

**Wait 2-3 minutes...**

**Shop is live!** ✅

15. **Copy your shop URL:**
    ```
    https://nann-shop.vercel.app
    ```

---

### STEP 5: Deploy Admin Console to Vercel (5 minutes)

1. **Still on Vercel**, click "Add New..." → "Project"
2. **Import** `sportstore` again
3. **Project Name:** `nann-admin`
4. **Root Directory:** `admin-frontend`
5. **Environment Variables:**
    ```
    NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
    ```
6. **Click** "Deploy"

**Wait 2-3 minutes...**

**Admin is live!** ✅

7. **Copy admin URL:**
    ```
    https://nann-admin.vercel.app
    ```

---

### STEP 6: Update CORS Settings (2 minutes)

Now that you have frontend URLs, update backend CORS:

1. **Go to Railway** dashboard
2. **Click** on your backend service
3. **Click** "Variables" tab
4. **Find** `NANN_CORS_ALLOWED_ORIGINS`
5. **Update** to:
    ```
    https://nann-shop.vercel.app,https://nann-admin.vercel.app,http://localhost:3000,http://localhost:3001
    ```
    (Use YOUR actual Vercel URLs!)

6. **Click** "Redeploy" at the top

**Wait 1 minute for redeploy...**

---

## ✅ Deployment Complete!

Your platform is now LIVE:

- 🗄️ **Database:** Neon PostgreSQL (10GB free)
- 🔧 **Backend API:** https://your-backend.railway.app
- 🛍️ **User Shop:** https://your-shop.vercel.app
- 🔐 **Admin Panel:** https://your-admin.vercel.app

---

## 🧪 Test Your Deployment

### 1. Test Backend
```
Open: https://your-backend.railway.app/api/products
Should show: List of products (or empty array)
```

### 2. Test Shop
```
Open: https://your-shop.vercel.app
Should show: Homepage with products
```

### 3. Test Admin Login
```
Open: https://your-admin.vercel.app/login
Email: admin@sportstore.com
Password: Admin123!
```

**If all three work → SUCCESS!** 🎉

---

## 📱 Mobile App (Optional)

The Flutter mobile app works with your deployed backend:

1. Open `mobile-app/lib/config/api_config.dart`
2. Change:
    ```dart
    static const String baseUrl = 'https://your-backend.railway.app';
    ```
3. Build and run:
    ```bash
    cd mobile-app
    flutter run
    ```

---

## 🔒 Important: Secure Your Deployment

### 1. Change JWT Secret
- Go to Railway → Variables
- Update `NANN_JWT_SECRET` to a random 32+ character string
- Redeploy

### 2. Change Admin Password
- Login to admin panel
- Go to Settings → Change Password
- Or update in database directly

### 3. Set Up Custom Domains (Optional)

**Vercel:**
1. Go to Project Settings → Domains
2. Add your domain (e.g., shop.yoursite.com)
3. Update DNS records as instructed

**Railway:**
1. Go to Service Settings → Networking
2. Add custom domain
3. Update DNS

---

## 💰 Cost Breakdown

| Service | Free Tier | Your Usage | Cost |
|---------|-----------|------------|------|
| **Neon Database** | 10GB, 1 project | ~100MB | $0 |
| **Railway Backend** | $5 credits/month | ~$5/month | $0* |
| **Vercel Shop** | Unlimited | Unlimited | $0 |
| **Vercel Admin** | Unlimited | Unlimited | $0 |
| **Total** | | | **$0/month** |

*Railway gives $5 free credits every month!

---

## 🔄 Automatic Deployments

Your deployment is now automated:

**When you push to GitHub:**
1. Railway auto-deploys backend ✅
2. Vercel auto-deploys shop ✅
3. Vercel auto-deploys admin ✅

Just push code, and everything updates automatically!

```bash
git add .
git commit -m "Update feature"
git push origin main
```

**Wait 2-3 minutes → All services updated!**

---

## 🆘 Troubleshooting

### Backend shows "Build Failed"
1. Check Railway logs: Service → Deployments → Click deployment
2. Verify Root Directory is set to `backend`
3. Check environment variables are correct

### Shop shows "API Error"
1. Verify `NEXT_PUBLIC_API_URL` is correct
2. Check backend is running (visit `/api/products`)
3. Verify CORS settings in Railway

### Admin login doesn't work
1. Check database has admin user
2. Verify password is `Admin123!`
3. Check backend logs for errors

### Database connection failed
1. Verify Neon database is running
2. Check connection string is correct
3. Make sure SSL is enabled (`?sslmode=require`)

---

## 📊 Monitoring

### Railway Dashboard
- View backend logs
- Monitor CPU/memory usage
- Check deployment history

### Vercel Analytics
- View traffic stats
- Monitor performance
- Check build logs

### Neon Console
- Monitor database queries
- View connection stats
- Check storage usage

---

## 🚀 Scaling Up

When you outgrow free tier:

**Neon:** $19/month (100GB, more connections)
**Railway:** $10/month (always-on, more resources)
**Vercel:** $20/month/team (team features, analytics)

**Estimated cost for production:** $20-50/month

---

## ✅ Deployment Checklist

Before going live:
- [ ] Database imported with sample data
- [ ] Backend deployed and responding
- [ ] Shop frontend loads and shows products
- [ ] Admin login works
- [ ] CORS configured with correct URLs
- [ ] JWT secret changed from default
- [ ] Admin password changed
- [ ] Mobile app updated with backend URL
- [ ] Custom domains configured (optional)
- [ ] SSL certificates working (auto by hosts)

---

## 🎓 What You've Deployed

Your SportStore platform now has:

✅ **Professional e-commerce backend** (Spring Boot, PostgreSQL)
✅ **Modern shop frontend** (Next.js 15, React 19)
✅ **Full admin dashboard** (Product management, orders)
✅ **Mobile app ready** (Flutter with i18n)
✅ **Multi-language support** (English, Khmer, Chinese)
✅ **Payment integration** (Bakong KHQR, ABA PayWay ready)
✅ **Automatic deployments** (Push to GitHub = deploy)
✅ **Free hosting** ($0/month for small traffic)

---

## 📞 Support

**Hosting Issues:**
- Neon: https://neon.tech/docs
- Railway: https://docs.railway.app
- Vercel: https://vercel.com/docs

**Community:**
- Railway Discord: https://discord.gg/railway
- Vercel Discord: https://vercel.com/discord

---

**Congratulations! Your SportStore platform is now LIVE! 🎉🚀**

Share your URLs:
- Shop: https://your-shop.vercel.app
- Admin: https://your-admin.vercel.app
