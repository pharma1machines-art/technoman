@echo off
title Technoman Website - Fresh Install
color 0E

echo =============================================
echo   Technoman Website - Fresh Install
echo =============================================
echo.
echo This will completely reinstall all dependencies.
echo.

:: Navigate to correct directory
cd /d "d:\web dev backup\Technoman\website"

echo [1/4] Cleaning .next build cache...
if exist ".next" rmdir /s /q ".next"
echo       Done.
echo.

echo [2/4] Removing old node_modules...
if exist "node_modules" rmdir /s /q "node_modules"
echo       Done.
echo.

echo [3/4] Removing package-lock.json...
if exist "package-lock.json" del /f "package-lock.json"
echo       Done.
echo.

echo [4/4] Installing fresh dependencies...
echo       This may take a minute...
echo.
npm install

echo.
echo =============================================
echo   Installation complete!
echo   Now run start-dev.bat to start the server.
echo =============================================
echo.

pause
