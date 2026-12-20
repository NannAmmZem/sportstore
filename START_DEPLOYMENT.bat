@echo off
echo ===============================================
echo   NANN SportStore - Auto Deployment Helper
echo ===============================================
echo.
echo This script will open all the websites you need
echo to deploy your SportStore platform.
echo.
echo Just follow the instructions and sign up/login
echo with your GitHub account on each site.
echo.
pause

echo.
echo Opening deployment websites...
echo.

echo [1/4] Opening Neon (Database)...
start https://console.neon.tech/signup
timeout /t 2 /nobreak >nul

echo [2/4] Opening Railway (Backend)...
start https://railway.app/new
timeout /t 2 /nobreak >nul

echo [3/4] Opening Vercel (Frontend)...
start https://vercel.com/new
timeout /t 2 /nobreak >nul

echo [4/4] Opening GitHub Repository...
start https://github.com/NannAmmZem/sportstore
timeout /t 2 /nobreak >nul

echo.
echo ===============================================
echo   All websites opened in your browser!
echo ===============================================
echo.
echo Next steps:
echo.
echo 1. NEON (Database):
echo    - Sign up with GitHub
echo    - Create project: nann-sportstore
echo    - Copy connection string
echo.
echo 2. RAILWAY (Backend):
echo    - Login with GitHub
echo    - Deploy from GitHub repo: sportstore
echo    - Set Root Directory: backend
echo    - Add environment variables (see DEPLOY_COMPLETE.md)
echo.
echo 3. VERCEL (Shop + Admin):
echo    - Login with GitHub
echo    - Import sportstore repo twice:
echo      * First: Root = user-frontend
echo      * Second: Root = admin-frontend
echo.
echo See DEPLOY_COMPLETE.md for detailed instructions!
echo.
pause
