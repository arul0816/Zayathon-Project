@echo off
REM Career Guidance Platform - Startup Script
REM This script starts both the server and client applications

echo.
echo ========================================
echo  Career Guidance AI Platform
echo  Startup Script
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "Round3\server\server.js" (
    echo Error: Please run this script from the Zayathon directory
    echo Expected structure: Zayathon\Round3\server\server.js
    pause
    exit /b 1
)

echo Starting Server...
echo.

REM Start the server in a new window
start "Career Guidance Server" cmd /k "cd Round3\server && npm list uuid >nul 2>&1 || npm install && node server.js"

timeout /t 3 /nobreak

echo Starting Client...
echo.

REM Start the client in a new window
start "Career Guidance Client" cmd /k "cd Round3\client && npm install --legacy-peer-deps && npm run dev"

echo.
echo ========================================
echo Services Starting:
echo - Server: http://localhost:5000
echo - Client: http://localhost:5173
echo ========================================
echo.
echo Press CTRL+C in each window to stop services
echo.

REM Optional: Start Deep Research AI service
echo.
set /p start_ai="Start Deep Research AI service? (y/n): "
if /i "%start_ai%"=="y" (
    echo Starting Deep Research AI...
    start "Deep Research AI" cmd /k "cd Deep-Research-Agentic-Ai && python api_server.py"
    echo Deep Research AI: http://localhost:8000
)

echo.
echo All services started successfully!
echo Application will be ready in 30-60 seconds...
echo.
pause
