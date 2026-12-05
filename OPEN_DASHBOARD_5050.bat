@echo off
chcp 65001 >nul
title Aapla Kayda AI - Advocate Pratiksha Dashboard
color 0B

echo ==============================================================================
echo    आपला कायदा – Advocate Pratiksha AI Legal System (Port 5050 & 5055)
echo ==============================================================================
echo.

cd /d "D:\INSTA SCRIPT AI"

:: Check if backend (5050) and video studio (5055) are running; if not, launch silent watchdog
set NEED_BOOT=0
netstat -ano | findstr :5050 | findstr LISTENING >nul
if %errorlevel% neq 0 set NEED_BOOT=1
netstat -ano | findstr :5055 | findstr LISTENING >nul
if %errorlevel% neq 0 set NEED_BOOT=1

if "%NEED_BOOT%"=="1" (
    echo [INFO] Starting 24/7 Watchdog (Backend 5050 + Video Studio 5055 + Tunnel)...
    wscript.exe "D:\INSTA SCRIPT AI\scripts\host_runner.vbs"
    echo [INFO] Waiting 5 seconds for services to initialize...
    timeout /t 5 /nobreak >nul
) else (
    echo [OK] Backend (Port 5050) and Video Studio (Port 5055) are Active!
)

set "LIVE_TUNNEL=https://successdigitaloffice-cell.github.io/aapla-kayda-advocate-pratiksha/"
if exist "D:\INSTA SCRIPT AI\PUBLIC_HOST_URL.txt" (
    set /p LIVE_TUNNEL=<"D:\INSTA SCRIPT AI\PUBLIC_HOST_URL.txt"
)

echo.
echo ==============================================================================
echo  सर्व स्क्रीन व मोबाईलसाठी अद्ययावत ॲक्सेस लिंक्स:
echo ==============================================================================
echo  1. मुख्य PC (Localhost UI + API): http://localhost:5050
echo  2. व्हिडिओ स्टुडिओ इंजिन:        http://localhost:5055
echo  3. 24x7 GitHub Public Website:    https://successdigitaloffice-cell.github.io/aapla-kayda-advocate-pratiksha/
echo  4. सद्य Cloudflare Tunnel:       %LIVE_TUNNEL%
echo  5. ॲडमिन सिक्युरिटी पिन:          2026
echo ==============================================================================
echo.
echo [LAUNCH] Opening Aapla Kayda Dashboard on http://localhost:5050 ...
start "" "http://localhost:5050"
timeout /t 2 /nobreak >nul
exit
