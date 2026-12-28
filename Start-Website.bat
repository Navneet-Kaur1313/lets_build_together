@echo off
title Let's Build Together - Launcher
echo ===================================================
echo   Starting Let's Build Together (API + Website)
echo ===================================================
echo.
start "LBT Backend API (Port 5000)" cmd /k "cd /d "%~dp0server" && npm start"
timeout /t 2 /nobreak >nul
start "LBT React Frontend (Port 5173)" cmd /k "cd /d "%~dp0client" && npm run dev"
echo.
echo Your website is opening at http://localhost:5173
echo Backend API is running at http://localhost:5000/api/health
echo.
timeout /t 3 /nobreak >nul
