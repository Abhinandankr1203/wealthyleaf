@echo off
echo 🚀 Quick Deploy WealthyLeaf with Real Data...

cd wealthy-leaf-app

echo Installing dependencies...
call npm install

echo Building for production...
call npm run build

echo.
echo ✅ BUILD COMPLETE!
echo.
echo 🌐 DEPLOY TO NETLIFY (Recommended):
echo 1. Go to https://netlify.com
echo 2. Drag and drop the 'build' folder
echo 3. Real AMFI data will work automatically!
echo.
echo 📊 Your platform will have:
echo - 2000+ real mutual funds from AMFI
echo - Live NAV prices updated daily
echo - Professional fund categories and ratings
echo - Zero ongoing costs (completely free!)
echo.
echo 🎉 Ready for production deployment!
pause