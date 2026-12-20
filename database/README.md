# NANN SportStore Database

Complete database schema and sample data for the SportStore e-commerce platform.

---

## 📁 Files

- **`sportstore-schema.sql`** - Database structure (tables, indexes, constraints)
- **`sportstore-sample-data.sql`** - Sample data (products, users, categories)
- **`import-database.bat`** - Windows script to import database
- **`import-database.sh`** - Linux/Mac script to import database

---

## 🗄️ Database Schema

### Tables

| Table | Description | Records |
|-------|-------------|---------|
| **users** | Customer and admin accounts | 3 sample users |
| **categories** | Product categories | 7 categories |
| **products** | Product catalog | 13 sample products |
| **product_variants** | Product sizes/colors/stock | ~50 variants |
| **carts** | Shopping carts | Empty |
| **cart_items** | Items in carts | Empty |
| **orders** | Customer orders | Empty |
| **order_items** | Order line items | Empty |
| **payments** | Payment transactions | Empty |
| **promotions** | Discount codes | 3 active promos |
| **return_requests** | Return/refund requests | Empty |
| **content_blocks** | CMS content | 3 blocks |
| **store_settings** | Store configuration | 7 settings |

---

## 🚀 Quick Import

### Option 1: Using Docker (Easiest)

```bash
# 1. Start Docker database
docker compose up -d

# 2. Import schema
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database/sportstore-schema.sql

# 3. Import sample data
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database/sportstore-sample-data.sql
```

### Option 2: Using Command Line

```bash
# 1. Make sure PostgreSQL is running

# 2. Import schema
psql -U sportstore -d sportstore -f database/sportstore-schema.sql

# 3. Import sample data
psql -U sportstore -d sportstore -f database/sportstore-sample-data.sql
```

### Option 3: Using pgAdmin

1. Open pgAdmin
2. Connect to your database
3. Right-click on `sportstore` database → Query Tool
4. Open `sportstore-schema.sql` → Execute
5. Open `sportstore-sample-data.sql` → Execute

---

## 👤 Sample Users

| Email | Password | Role |
|-------|----------|------|
| admin@sportstore.com | Admin123! | Admin |
| john@example.com | password123 | Customer |
| jane@example.com | password123 | Customer |

**Note:** Passwords are hashed with BCrypt in the database.

---

## 🏷️ Sample Products

The database includes 13 sample products:

**Shoes:**
- Nike Air Zoom Pegasus 40 - $129.99
- Adidas Ultraboost 23 - $189.99
- Nike LeBron XX - $199.99
- Jordan Retro 1 High - $169.99
- Nike Mercurial Vapor - $229.99
- Adidas Predator Edge - $199.99

**Clothing:**
- Nike Dri-FIT Training Top - $39.99
- Adidas Essentials Hoodie - $59.99
- Nike Pro Training Shorts - $34.99
- Under Armour Compression Pants - $49.99

**Accessories:**
- Nike Sport Backpack - $79.99
- Adidas Training Gym Bag - $54.99
- Nike Elite Crew Socks - $18.99

Each product has multiple variants (sizes and colors) with stock levels.

---

## 🎁 Promotion Codes

| Code | Discount | Valid Until |
|------|----------|-------------|
| WELCOME10 | 10% off | 30 days |
| SPORT20 | 20% off | 7 days |
| SUMMER25 | 25% off | 90 days |

---

## 🔧 Database Configuration

### For Local Development (Docker)

```yaml
# docker-compose.yml
Database: sportstore
User: sportstore
Password: sportstore
Port: 5433
Host: localhost
```

### For Production (Railway/Neon)

Use environment variables:
```env
DATABASE_URL=postgresql://user:pass@host:port/dbname
# OR
SPRING_DATASOURCE_URL=jdbc:postgresql://host:port/dbname
SPRING_DATASOURCE_USERNAME=user
SPRING_DATASOURCE_PASSWORD=password
```

---

## 📊 Database Relationships

```
users ─┬─ carts ─── cart_items ─── products
       └─ orders ─── order_items
       
products ─┬─ product_variants
          └─ category

orders ─── payments
       └─ return_requests
```

---

## 🔄 Reset Database

To start fresh:

```bash
# Docker method
docker compose down -v
docker compose up -d
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database/sportstore-schema.sql
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database/sportstore-sample-data.sql

# Or let Spring Boot create tables automatically
# (Just delete and recreate the database, Spring Boot will auto-create tables)
```

---

## 📝 Adding Your Own Data

### Add Products

```sql
INSERT INTO products (name, slug, description, price, image_url, gender, category_id, featured, active)
VALUES
('Your Product Name', 'your-product-slug', 'Description', 99.99, 'https://...', 'UNISEX', 1, true, true);

-- Get the product ID
SELECT id FROM products WHERE slug = 'your-product-slug';

-- Add variants
INSERT INTO product_variants (product_id, size, color, stock)
VALUES
(PRODUCT_ID, 'M', 'Black', 50),
(PRODUCT_ID, 'L', 'Black', 30);
```

### Add Categories

```sql
INSERT INTO categories (name, slug, description)
VALUES
('New Category', 'new-category', 'Category description');
```

---

## 🔐 Security Notes

**Before Production:**
1. ✅ Change all default passwords
2. ✅ Update admin email and password
3. ✅ Use strong database credentials
4. ✅ Enable SSL for database connections
5. ✅ Remove sample users (keep only admin)
6. ✅ Update promotion codes

---

## 📚 Schema Details

### Users Table
- Stores customer and admin accounts
- Passwords hashed with BCrypt
- Roles: ROLE_USER, ROLE_ADMIN, ROLE_STAFF
- Email must be unique

### Products Table
- Main product catalog
- Slug for URL-friendly names
- Gender: MEN, WOMEN, KIDS, UNISEX
- Featured flag for homepage
- Active flag for visibility

### Product Variants Table
- Size, color, and stock for each product
- Many variants per product
- Stock tracked individually

### Orders Table
- Customer purchase records
- Order status: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED
- Shipping address captured

### Carts Table
- One cart per user
- Persistent across sessions

---

## 🆘 Troubleshooting

### "Permission denied"
```bash
# Fix permissions
chmod +x database/*.sh
```

### "Database does not exist"
```bash
# Create database first
createdb -U sportstore sportstore
# Then import
```

### "FATAL: password authentication failed"
```bash
# Check credentials in docker-compose.yml or .env
# Make sure user and password match
```

### "Table already exists"
```bash
# Drop all tables first (WARNING: deletes all data!)
# Run sportstore-schema.sql which has DROP TABLE commands
```

---

## 📦 Backup & Restore

### Backup
```bash
# Docker
docker exec sportstore-postgres pg_dump -U sportstore sportstore > backup.sql

# Local PostgreSQL
pg_dump -U sportstore sportstore > backup.sql
```

### Restore
```bash
# Docker
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < backup.sql

# Local PostgreSQL
psql -U sportstore -d sportstore < backup.sql
```

---

## 🌐 Cloud Database Setup

### For Neon/Supabase/Railway

1. **Create database** (usually auto-created)
2. **Get connection string**
3. **Import schema:**
   ```bash
   psql YOUR_CONNECTION_STRING < database/sportstore-schema.sql
   psql YOUR_CONNECTION_STRING < database/sportstore-sample-data.sql
   ```

4. **Or let Spring Boot do it:**
   - Set `spring.jpa.hibernate.ddl-auto=create` (first time only!)
   - Backend will create tables automatically
   - Then run sample data SQL manually

---

## ✅ Verification

After import, verify:

```sql
-- Check tables exist
\dt

-- Count records
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM categories;

-- View sample products
SELECT name, price, gender FROM products LIMIT 5;

-- Check admin user
SELECT email, role FROM users WHERE role = 'ROLE_ADMIN';
```

---

## 📞 Need Help?

- Database not importing? Check PostgreSQL logs
- Missing tables? Make sure schema.sql ran successfully
- No data showing? Check sample-data.sql for errors
- Connection issues? Verify credentials and port

---

**Database Version:** PostgreSQL 16  
**Last Updated:** December 2024  
**Schema Version:** 1.0
