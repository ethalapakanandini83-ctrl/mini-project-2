#!/bin/bash

# Fitness Workout Logger - Quick Start Guide
# Run this script from the project root directory

echo "🏋️ Fitness Workout Logger - Setup Script"
echo "=========================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..
echo ""

echo "✅ Installation complete!"
echo ""
echo "📝 To run the application:"
echo ""
echo "Terminal 1 - Start Backend:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:5173"
