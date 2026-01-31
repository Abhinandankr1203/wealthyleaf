#!/bin/bash

echo "🚀 Starting WealthyLeaf Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Node.js version: $(node --version)"
print_status "npm version: $(npm --version)"

# Backend Setup
print_status "Setting up backend..."
cd backend

if [ ! -f "package.json" ]; then
    print_error "Backend package.json not found!"
    exit 1
fi

print_status "Installing backend dependencies..."
npm install

if [ $? -ne 0 ]; then
    print_error "Failed to install backend dependencies"
    exit 1
fi

print_status "Building backend..."
npm run build

if [ $? -ne 0 ]; then
    print_error "Failed to build backend"
    exit 1
fi

print_status "Backend setup completed successfully!"

# Frontend Setup
print_status "Setting up frontend..."
cd ../wealthy-leaf-app

if [ ! -f "package.json" ]; then
    print_error "Frontend package.json not found!"
    exit 1
fi

print_status "Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    print_error "Failed to install frontend dependencies"
    exit 1
fi

print_status "Building frontend for production..."
npm run build

if [ $? -ne 0 ]; then
    print_error "Failed to build frontend"
    exit 1
fi

print_status "Frontend setup completed successfully!"

# Final Instructions
echo ""
print_status "🎉 WealthyLeaf setup completed successfully!"
echo ""
print_status "To start the development servers:"
echo "  Backend:  cd backend && npm run dev"
echo "  Frontend: cd wealthy-leaf-app && npm start"
echo ""
print_status "To deploy:"
echo "  Backend:  Deploy 'backend' folder to Heroku/Railway/Render"
echo "  Frontend: Deploy 'wealthy-leaf-app/build' folder to Netlify/Vercel"
echo ""
print_status "Default login credentials:"
echo "  Investor: investor@example.com / investor123"
echo "  Broker:   broker@example.com / broker123"
echo "  Admin:    admin@example.com / admin123"
echo ""
print_status "Happy investing! 🌱📈"