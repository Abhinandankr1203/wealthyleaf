@echo off
echo 🚀 Deploying WealthyLeaf with Real AMFI Data...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo [INFO] Node.js version:
node --version
echo [INFO] npm version:
npm --version

REM Backend Setup
echo [INFO] Setting up backend...
cd backend

if not exist "package.json" (
    echo [ERROR] Backend package.json not found!
    pause
    exit /b 1
)

echo [INFO] Installing backend dependencies...
npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)

echo [INFO] Building backend...
npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build backend
    pause
    exit /b 1
)

echo [INFO] Backend setup completed successfully!

REM Frontend Setup
echo [INFO] Setting up frontend...
cd ..\wealthy-leaf-app

if not exist "package.json" (
    echo [ERROR] Frontend package.json not found!
    pause
    exit /b 1
)

echo [INFO] Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)

echo [INFO] Building frontend for production...
npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build frontend
    pause
    exit /b 1
)

echo [INFO] Frontend setup completed successfully!

REM Final Instructions
echo.
echo [INFO] 🎉 WealthyLeaf setup completed successfully!
echo.
echo [INFO] To start the development servers:
echo   Backend:  cd backend ^&^& npm run dev
echo   Frontend: cd wealthy-leaf-app ^&^& npm start
echo.
echo [INFO] To deploy:
echo   Backend:  Deploy 'backend' folder to Heroku/Railway/Render
echo   Frontend: Deploy 'wealthy-leaf-app/build' folder to Netlify/Vercel
echo.
echo [INFO] Default login credentials:
echo   Investor: investor@example.com / investor123
echo   Broker:   broker@example.com / broker123
echo   Admin:    admin@example.com / admin123
echo.
echo [INFO] Happy investing! 🌱📈
pause