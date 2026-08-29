@echo off
REM ==============================================================================
REM Script Trien Khai CyberGuard AI Copilot len Google Cloud Run (Windows)
REM ==============================================================================

echo ------------------------------------------------------------
echo 🛡️  CyberGuard AI Copilot - Google Cloud Run Deployment
echo ------------------------------------------------------------

where gcloud >nul 2>nul
if %errorlevel% neq 0 (
    echo [!] Loi: Google Cloud SDK (gcloud) chua duoc cai dat.
    echo     Vui long cai dat tai: https://cloud.google.com/sdk/docs/install
    pause
    exit /b 1
)

set SERVICE_NAME=cyberguard-copilot
set REGION=asia-southeast1

echo [*] Dang build va deploy ung dung len Google Cloud Run...
call gcloud run deploy %SERVICE_NAME% --source . --platform managed --region %REGION% --allow-unauthenticated --port 8080

if %errorlevel% equ 0 (
    echo.
    echo [OK] Trien khai thanh cong len Google Cloud Run!
) else (
    echo.
    echo [!] Co loi xay ra trong qua trinh trien khai.
)
pause
