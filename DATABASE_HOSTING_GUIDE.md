# Database Hosting Guide - NANN SportStore

This guide shows you how to host your PostgreSQL database for free.

---

## 🎯 Recommended: Neon PostgreSQL

**Best for:** Production-ready, free, fast, reliable

### Quick Setup (5 minutes)

1. **Sign up:**
   - Go to: https://neon.tech/
   - Click "Sign up" → Use GitHub

2. **Create project:**
   - Click "Create Project"
   - Project name: `nann-sportstore`
   - Region: Choose closest (e.g., Singapore, Tokyo, US East)
   - PostgreSQL version: 16
   - Click "Create Project"

3. **Copy connection string:**
   
   You'll see something like:
   ```
   postgresql://neondb_owner:AbC123XyZ...@ep-cool-name-123.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

4. **Configure backend:**

   Create `backend/.env` file:
   ```env
   SPRING_DATASOURCE_URL=jdbc:postgresql://ep-cool-name-123.us-east-2.aws.neon.tech/neondb?sslmode=require
   SPRING_DATASOURCE_USERNAME=neondb_owner
   SPRING_DATASOURCE_PASSWORD=AbC123XyZ...
   NANN_JWT_SECRET=change-this-to-secure-random-32-chars-min
   NANN_CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
   ```

5. **Test connection:**
   ```bash
   cd backend
   .\mvnw.cmd spring-boot:run
   ```

6. **Verify:**
   - Backend should start successfully
   - Database tables will be created automatically
   - Admin user will be seeded

**✅ Done! Your database is hosted on Neon.**

---

## 🔄 Alternative Options

### Option 2: Supabase

**Free tier:** 500MB storage

1. Go to: https://supabase.com/
2. Sign up with GitHub
3. Create new project → Set strong password
4. Get connection string from Settings → Database
5. Update `.env` with Supabase credentials

**Connection format:**
```
postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres
```

---

### Option 3: Railway PostgreSQL

**Free tier:** $5 credits/month (~500 hours)

1. Go to: https://railway.app/
2. Sign in with GitHub
3. New Project → Provision PostgreSQL
4. Copy `DATABASE_URL` from Variables tab
5. Update `.env` with Railway credentials

**Bonus:** Railway auto-manages backups and scaling

---

## 📊 Comparison Table

| Provider | Free Storage | Speed | Backup | SSL | Best For |
|----------|-------------|-------|--------|-----|----------|
| **Neon** ⭐ | 10GB | Very Fast | ✅ Auto | ✅ Yes | Production |
| **Supabase** | 500MB | Fast | ✅ Auto | ✅ Yes | Small apps |
| **Railway** | Unlimited* | Fast | ✅ Auto | ✅ Yes | All-in-one |

*Railway: Limited by $5 monthly credits

---

## 🔒 Security Checklist

Before going live:

- [ ] Change `NANN_JWT_SECRET` to a secure random string (32+ characters)
- [ ] Use strong database password (16+ characters)
- [ ] Enable SSL connection (Neon does this automatically)
- [ ] Update `NANN_CORS_ALLOWED_ORIGINS` with your actual frontend URLs
- [ ] Never commit `.env` file to GitHub (it's already in `.gitignore`)
- [ ] Keep database credentials in environment variables only

---

## 🧪 Testing Your Database

After setup, test these endpoints:

```bash
# Health check
curl http://localhost:8080/actuator/health

# Get products (should return empty array initially)
curl http://localhost:8080/api/products

# Check categories
curl http://localhost:8080/api/categories
```

---

## 🌐 For Production Deployment

When deploying to Railway/Render:

1. **Don't use `.env` file** - Use platform environment variables instead
2. **Set all variables** in Railway Dashboard → Variables tab
3. **Use production database** - Don't use local Docker database
4. **Enable SSL** - Most providers enforce this automatically

### Railway Example:

```
Settings → Variables → Add these:

SPRING_DATASOURCE_URL=jdbc:postgresql://ep-xxx.neon.tech/neondb?sslmode=require
SPRING_DATASOURCE_USERNAME=neondb_owner
SPRING_DATASOURCE_PASSWORD=your_password
NANN_JWT_SECRET=your_secure_jwt_secret_here
NANN_CORS_ALLOWED_ORIGINS=https://nann-shop.vercel.app,https://nann-admin.vercel.app
```

---

## 🆘 Troubleshooting

### "Connection refused"
- Check if database URL is correct
- Verify username and password
- Ensure SSL is enabled (add `?sslmode=require`)

### "Too many connections"
- Free tiers limit concurrent connections
- Adjust `SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE=3` in `.env`

### "Authentication failed"
- Double-check password (no extra spaces)
- Regenerate password in provider dashboard
- Use connection string exactly as provided

### "Database does not exist"
- Neon: Database name is usually `neondb`
- Supabase: Use `postgres`
- Railway: Use `railway`

---

## 📚 Additional Resources

- Neon Documentation: https://neon.tech/docs
- Supabase Docs: https://supabase.com/docs
- Railway Docs: https://docs.railway.app
- Spring Boot Database Config: https://spring.io/guides/gs/accessing-data-jpa/

---

## 💡 Pro Tips

1. **Backup Strategy:**
   - Neon and Supabase auto-backup daily
   - Railway: Manual backups recommended
   - Export schema: `pg_dump -s` for structure only

2. **Monitor Usage:**
   - Check dashboard weekly
   - Set up alerts before hitting limits
   - Neon shows query performance

3. **Scaling:**
   - Start with Neon free tier
   - Upgrade when you hit 10GB
   - Paid tier costs ~$10-20/month

4. **Connection String Security:**
   - Never commit to Git
   - Use environment variables
   - Rotate passwords quarterly

---

## ✅ Quick Checklist

Setup complete when:
- [ ] Database created on Neon/Supabase/Railway
- [ ] Connection string copied
- [ ] `backend/.env` file created with credentials
- [ ] Backend starts without errors: `.\mvnw.cmd spring-boot:run`
- [ ] Tables automatically created (check logs)
- [ ] Admin user seeded successfully
- [ ] Can access http://localhost:8080/api/products

**Next step:** Deploy backend to Railway and frontends to Vercel!

---

Need help? The database provider's support is usually very responsive:
- Neon: support@neon.tech
- Supabase: Discord community
- Railway: Discord community
