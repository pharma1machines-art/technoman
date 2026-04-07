@echo off
title Technoman Website - Dev Server
color 0A

echo =============================================
echo   Technoman Website - Development Server
echo =============================================
echo.

:: Navigate to correct directory
cd /d "d:\web dev backup\Technoman\website"

:: Check if node is installed
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [1/3] Checking Node.js version...
node -v
echo.

:: Clean old cache and reinstall if needed
if not exist "node_modules" (
    echo [2/3] Installing dependencies...
    npm install
    echo.
) else (
    echo [2/3] Dependencies found. Cleaning cache...
    if exist ".next" (
        rmdir /s /q ".next"
        echo       .next cache cleared.
    )
    echo.
)

echo [3/3] Starting development server...
echo.
echo =============================================
echo   Server will be available at:
echo   http://localhost:3000
echo =============================================
echo.
echo Press Ctrl+C to stop the server.
echo.

npm run dev

pause
