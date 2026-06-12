@echo off
REM Fitness Workout Logger - Quick Start Guide
REM Run this script from the project root directory

echo.
echo 🏋️ Fitness Workout Logger - Setup Script
echo ==========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ Node.js is installed
echo.

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
call npm install
echo.

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..
echo.

echo ✅ Installation complete!
echo.
echo 📝 To run the application:
echo.
echo Terminal 1 - Start Backend:
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 - Start Frontend:
echo   npm run dev
echo.
echo Then open: http://localhost:5173
echo.
pause
