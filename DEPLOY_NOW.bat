@echo off
echo ===============================================
echo   NANN SportStore - Railway Deployment
echo ===============================================
echo.
echo Step 1: Login to Railway (browser will open)
echo.
pause

railway login

echo.
echo Step 2: Navigate to backend directory
echo.
cd backend

echo.
echo Step 3: Link to your Railway project
echo.
railway link

echo.
echo Step 4: Deploy backend!
echo.
railway up

echo.
echo ===============================================
echo   Deployment Complete!
echo ===============================================
echo.
echo Your backend should now be deployed to Railway.
echo Check Railway dashboard for the public URL.
echo.
pause
