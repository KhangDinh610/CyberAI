#!/usr/bin/env bash
# ==============================================================================
# Script Triển Khai CyberGuard AI Copilot lên Google Cloud Run
# ==============================================================================

set -e

SERVICE_NAME="cyberguard-copilot"
REGION="asia-southeast1" # Khu vực Singapore có độ trễ thấp nhất cho Việt Nam

echo "🛡️ Bắt đầu quy trình triển khai CyberGuard AI Copilot lên Google Cloud Run..."

# Kiểm tra xem gcloud CLI đã được cài đặt chưa
if ! command -v gcloud &> /dev/null; then
    echo "❌ Lỗi: Google Cloud SDK (gcloud) chưa được cài đặt. Vui lòng cài đặt tại https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Lấy Project ID hiện tại
PROJECT_ID=$(gcloud config get-value project 2>/dev/null)
if [ -z "$PROJECT_ID" ] || [ "$PROJECT_ID" = "(unset)" ]; then
    echo "⚠️ Chưa chọn Google Cloud Project. Vui lòng chạy: gcloud config set project YOUR_PROJECT_ID"
    exit 1
fi

echo "🚀 Đang triển khai dự án lên Google Cloud Run (Project: $PROJECT_ID, Region: $REGION)..."

# Build và Deploy trực tiếp từ Source Code
gcloud run deploy "$SERVICE_NAME" \
  --source . \
  --platform managed \
  --region "$REGION" \
  --allow-unauthenticated \
  --port 8080

echo "✅ Triển khai thành công! Bạn có thể truy cập URL được cung cấp ở trên để bắt đầu sử dụng."
