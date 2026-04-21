#!/bin/bash

echo "🚕 Mali Taxi - Setup"
echo "===================="

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install --silent
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install --silent
cd ..

echo "✅ Installation complete!"
echo ""
echo "🚀 To start the application, run:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend && npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
echo "📖 See README.md for full documentation"
