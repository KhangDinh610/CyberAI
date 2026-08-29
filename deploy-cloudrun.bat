@echo off
REM ==============================================================================
REM Script Trien Khai CyberGuard AI Copilot len Google Cloud Run (Windows)
REM ==============================================================================

set PATH=%LOCALAPPDATA%\Google\Cloud SDK\google-cloud-sdk\bin;C:\Program Files\nodejs;%PATH%

echo ============================================================
echo 🛡️  CyberGuard AI Copilot - Google Cloud Run 1-Click Deploy
echo ============================================================
echo.

where gcloud >nul 2>nul
if %errorlevel% neq 0 (
    echo [!] Loi: Khong tim thay lenh gcloud.
    pause
    exit /b 1
)

echo [1/3] Kiem tra dang nhap Google Cloud...
call gcloud auth print-access-token >nul 2>nul
if %errorlevel% neq 0 (
    echo [*] Vui long dang nhap Google Cloud trong cua so trinh duyet...
    call gcloud auth login
)

echo.
echo [2/3] Danh sach Project Google Cloud cua ban:
call gcloud projects list
echo.

set /p GCP_PROJECT=">> Nhap Project ID ban muon deploy (vi du: my-project-id): "
if "%GCP_PROJECT%"=="" (
    echo [!] Project ID khong duoc de trong.
    pause
    exit /b 1
)

call gcloud config set project %GCP_PROJECT%

echo.
echo [3/3] Dang build container va deploy len Cloud Run (Region: asia-southeast1)...
call gcloud services enable run.googleapis.com cloudbuild.googleapis.com
call gcloud run deploy cyberguard-copilot --source . --platform managed --region asia-southeast1 --allow-unauthenticated --port 8080

if %errorlevel% equ 0 (
    echo.
    echo ============================================================
    echo [OK] Chuc mung! Trien khai thanh cong len Google Cloud Run!
    echo ============================================================
) else (
    echo.
    echo [!] Co loi xay ra trong qua trinh trien khai.
)

pause
