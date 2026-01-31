@echo off
echo 🚀 Setting up WealthyLeaf CORS Proxy...

echo Installing dependencies...
npm install express cors

echo Starting proxy server...
node proxy-server.js

pause