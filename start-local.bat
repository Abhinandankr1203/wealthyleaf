@echo off
echo 🚀 Starting WealthyLeaf Locally...
echo.

REM Start Backend
echo [INFO] Starting Backend Server on port 8080...
start "WealthyLeaf Backend" cmd /k "cd backend && node dist/index.js"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend
echo [INFO] Starting Frontend Server on port 3000...
start "WealthyLeaf Frontend" cmd /k "cd wealthy-leaf-app && npm start"

echo.
echo ✅ WealthyLeaf is starting up!
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:8080
echo.
echo 🔐 Login Credentials:
echo   👤 Investor: investor@example.com / investor123
echo   💼 Broker:   broker@example.com / broker123  
echo   🛡️  Admin:    admin@example.com / admin123
echo.
echo Press any key to continue...
pause >nul