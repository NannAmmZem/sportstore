@echo off
echo ===============================================
echo   NANN SportStore - Database Import
echo ===============================================
echo.

echo Checking if Docker is running...
docker ps >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop first.
    pause
    exit /b 1
)

echo Docker is running!
echo.

echo Step 1: Starting PostgreSQL container...
cd ..
docker compose up -d
echo Waiting for database to be ready (10 seconds)...
timeout /t 10 /nobreak >nul

echo.
echo Step 2: Importing database schema...
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database\sportstore-schema.sql
if %ERRORLEVEL% neq 0 (
    echo ERROR: Failed to import schema!
    pause
    exit /b 1
)
echo Schema imported successfully!

echo.
echo Step 3: Importing sample data...
docker exec -i sportstore-postgres psql -U sportstore -d sportstore < database\sportstore-sample-data.sql
if %ERRORLEVEL% neq 0 (
    echo ERROR: Failed to import sample data!
    pause
    exit /b 1
)
echo Sample data imported successfully!

echo.
echo ===============================================
echo   Database Import Complete!
echo ===============================================
echo.
echo Database: sportstore
echo Host: localhost
echo Port: 5433
echo User: sportstore
echo Password: sportstore
echo.
echo Sample Users:
echo   Admin: admin@sportstore.com (password: Admin123!)
echo   User1: john@example.com (password: password123)
echo   User2: jane@example.com (password: password123)
echo.
echo Sample Products: 13 products with variants
echo Sample Categories: 7 categories
echo Sample Promotions: 3 active promo codes
echo.
echo You can now start the backend:
echo   cd backend
echo   .\mvnw.cmd spring-boot:run
echo.
pause
