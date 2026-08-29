# 🛡️ CyberGuard AI Copilot – Trợ lý Phòng Chống Lừa Đảo Trực Tuyến & An Toàn Thông Tin Doanh Nghiệp

> **Dự án dự thi AI Riser Vietnam 2026** *(Chủ đề An toàn thông tin - Đồng hành cùng Cục An ninh mạng & Phòng chống tội phạm công nghệ cao A05, Bộ Công An)*  
> **Nền tảng công nghệ:** Google Gemini 2.5/3 (Multimodal, Search Grounding, Agentic Reasoning) | Google AI Studio | Google Cloud Run

---

## 📌 1. Tổng quan Dự án (Project Overview)

### 1.1. Bối cảnh & Vấn đề giải quyết (Đề bài #18 - AI Riser Vietnam)
Tại Việt Nam, các hình thức tội phạm công nghệ cao và lừa đảo trực tuyến (Cyber Fraud / Social Engineering / BEC) diễn biến ngày càng tinh vi (giả danh cơ quan công an/thuế, deepfake video/voice gọi điện cho kế toán, tuyển dụng việc làm online, phishing link ngân hàng).
* **Nỗi sợ của nhân viên:** Khi lỡ bấm vào liên kết lạ hoặc nhận tin nhắn đáng ngờ, nhân viên thường mang tâm lý hoang mang, sợ bị kỷ luật nên **giấu giếm**, dẫn tới việc kẻ gian thao túng tâm lý và gây thiệt hại tài sản lớn cho cá nhân và tổ chức.
* **Mục tiêu của CyberGuard Copilot:** Là "người bạn đồng hành an ninh mạng" hoàn toàn ẩn danh, thấu hiểu văn hóa và tâm lý người Việt, phân tích bằng chứng đa phương thức (ảnh chụp màn hình, hóa đơn, file ghi âm cuộc gọi, đường link), phát hiện thủ đoạn thao túng tâm lý và hướng dẫn quy trình ứng phó khẩn cấp kịp thời.

### 1.2. Đối tượng thụ hưởng
1. **Nhân viên doanh nghiệp / Người dân:** Nhận tư vấn ẩn danh, phân tích tình huống 24/7 không sợ phán xét.
2. **Bộ phận An ninh thông tin / CISO / Ban Giám đốc:** Nắm bắt xu hướng các chiến dịch tấn công giả mạo nhắm vào doanh nghiệp theo thời gian thực (dữ liệu tổng hợp ẩn danh) để kịp thời phát lệnh cảnh báo.

---

## 🚀 2. Các Tính Năng Cốt Lõi (Core Features)

1. **🔒 Chế độ Ẩn danh & Trấn an tâm lý (Anonymous Empathetic Copilot):**
   * Giao diện hội thoại thân thiện, ngôn ngữ đồng cảm, bảo mật không lưu danh tính PII (Zero-Knowledge).
   * Phân tích các thủ thuật thao túng tâm lý: *Tạo cảm giác khẩn cấp (Urgency), Đe dọa trách nhiệm hình sự (Intimidation), Hứa hẹn lợi nhuận cao (Greed), Kêu gọi lòng trắc ẩn (Social Proof)*.

2. **🔍 Bộ phân tích Đa phương thức (Multimodal Forensic Scanner):**
   * **Upload ảnh/screenshot:** Nhận diện tin nhắn SMS Brandname giả mạo, tin nhắn Zalo/Telegram/Facebook lừa đảo, văn bản giả mạo Bộ Công An/Viện kiểm sát/Cơ quan Thuế, hóa đơn/sao kê ngân hàng giả mạo.
   * **Upload file âm thanh/cuộc gọi:** Phân tích ngữ điệu, kịch bản đe dọa, dấu hiệu âm thanh tổng hợp (Deepfake voice clone).
   * **Bóc tách IOC (Indicators of Compromise):** Tự động trích xuất Tên miền, URL, Số điện thoại, Số tài khoản ngân hàng thụ hưởng, Mã định danh.

3. **🌐 Tra cứu & Đối chiếu tri thức thực (Google Search Grounding & Blacklist Check):**
   * Tra cứu đối chiếu thời gian thực với các vụ án lừa đảo mới nhất, danh sách đen tài khoản ngân hàng và tên miền độc hại từ cổng thông tin Cục An ninh mạng (A05) và Cổng Không Gian Mạng Quốc Gia.

4. **⚡ Sổ tay Ứng phó Khẩn cấp 1-Click (Emergency Incident Playbook):**
   * Nếu người dùng đã lỡ chuyển tiền hoặc cung cấp OTP: Hệ thống cung cấp checklist hành động từng giây:
     - Số hotline khẩn cấp các ngân hàng lớn tại Việt Nam để yêu cầu phong tỏa tài khoản.
     - Mẫu đơn trình báo tội phạm mạng chuẩn hóa gửi Cơ quan Công an.
     - Hướng dẫn thu hồi quyền truy cập thiết bị (nếu lỡ cài app lạ .APK giả mạo dịch vụ công/thuế).

5. **🎮 Mini-Simulation: Trắc nghiệm Nhận diện Lừa đảo Thực chiến (ThreatQuest):**
   * Đưa ra các tình huống lừa đảo đời thực để nhân viên thử tài phân biệt thật - giả, tính điểm và cấp huy hiệu an toàn số.

6. **📊 CISO Security Insights Dashboard:**
   * Dashboard trực quan dành cho ban quản trị: Bản đồ nhiệt các loại hình tấn công nội bộ (Phishing, BEC, Deepfake, Mã độc), tỷ lệ cảnh báo sớm được ngăn chặn.

---

## 🛠️ 3. Kiến Trúc Kỹ Thuật (Tech Stack & Architecture)

```mermaid
graph TD
    User([Người dùng / Nhân viên]) -->|Gửi text, ảnh chụp màn hình, file ghi âm| Frontend[React 18 + Tailwind CSS + Vite]
    
    subgraph Frontend Client
        Frontend --> Router[App Navigation]
        Router --> ChatView[Anonymous Chatbot]
        Router --> ScannerView[Multimodal Scanner]
        Router --> EmergencyView[Emergency Playbook]
        Router --> ThreatQuestView[ThreatQuest Simulation]
        Router --> DashboardView[CISO Insights Dashboard]
        
        LocalStore[(LocalStorage / SessionStore)] --- Frontend
    end
    
    subgraph Google AI Engine
        GeminiService[Gemini API Client - @google/genai]
        GeminiService -->|Prompting + Tool Grounding| GeminiFlash[Gemini 2.5 Flash / Gemini 3 Flash]
        GeminiService -->|Phân tích đa phương thức chuyên sâu| GeminiPro[Gemini 2.0 Pro Multimodal]
        GeminiService -->|Tra cứu cảnh báo A05 thời gian thực| SearchGrounding[Google Search Tool]
    end
    
    Frontend --> GeminiService
    Frontend -->|Deploy container| CloudRun[Google Cloud Run / Vercel]
```

### Chi tiết Công nghệ:
* **Frontend:** React 18, TypeScript, Tailwind CSS, Lucide React (Icons), Framer Motion (Hiệu ứng mượt mà), Canvas-Confetti (Gamification).
* **AI Engine:** Google GenAI SDK (`@google/genai`), Models: `gemini-2.5-flash` (cho chat và scan nhanh) / `gemini-2.0-pro-exp` (phân tích sâu), Google Search Grounding Tool.
* **Kiến trúc dữ liệu:** Client-side Privacy-first (Toàn bộ dữ liệu phân tích chỉ xử lý trực tiếp trên browser, không lưu trữ dữ liệu nhạy cảm vào database máy chủ).

---

## 📁 4. Cấu Trúc Thư Mục Chuẩn (Project Structure)

```text
cyberguard-copilot/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── README.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   ├── chat.ts              # Type cho tin nhắn, session chat
│   │   ├── scan.ts              # Type cho kết quả phân tích pháp y (forensics)
│   │   ├── emergency.ts         # Type cho danh bạ ngân hàng, kịch bản khẩn cấp
│   │   └── quiz.ts              # Type cho game đố vui bảo mật
│   ├── services/
│   │   ├── gemini.ts            # Tích hợp Gemini API (Multimodal + Grounding)
│   │   └── securityKnowledge.ts # Dữ liệu nhận diện lừa đảo, mẫu đơn trình báo, hotline ngân hàng
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Thanh điều hướng, chuyển đổi chế độ ẩn danh
│   │   │   ├── Footer.tsx
│   │   │   └── TabNavigation.tsx
│   │   ├── chat/
│   │   │   ├── ChatContainer.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── PsychologicalBadges.tsx # Huy hiệu cảnh báo thao túng tâm lý
│   │   ├── scanner/
│   │   │   ├── MultimodalScanner.tsx   # Khu vực kéo thả ảnh/âm thanh/link
│   │   │   ├── ThreatScoreCard.tsx     # Đo độ nguy hiểm (0-100%)
│   │   │   ├── IOCExtractor.tsx        # Bóc tách STK, SĐT, Tên miền
│   │   │   └── PsychologicalAnalysis.tsx
│   │   ├── emergency/
│   │   │   ├── EmergencyActionModal.tsx
│   │   │   ├── BankHotlineDirectory.tsx
│   │   │   └── ReportGenerator.tsx     # Sinh đơn trình báo Công An chuẩn A05
│   │   ├── simulation/
│   │   │   ├── ThreatQuestGame.tsx      # Trò chơi đố vui nhận diện tình huống
│   │   │   └── ScoreBoard.tsx
│   │   └── dashboard/
│   │       ├── CISODashboard.tsx       # Báo cáo xu hướng tấn công nội bộ
│   │       └── ThreatHeatmap.tsx
│   └── utils/
│       ├── formatters.ts
│       └── mockData.ts
```

---

## 📝 5. Hướng Dẫn Từng Bước Thực Hiện Cho Antigravity (Step-by-Step Implementation Guide)

Khi ra lệnh cho Antigravity thực thi dự án này, hãy thực hiện theo 6 bước tuần tự dưới đây:

### 🔹 Bước 1: Khởi tạo Project & Cài đặt Thư viện Phụ thuộc
Chạy các lệnh terminal sau để khởi tạo dự án với React + TypeScript + Vite:
```bash
npm create vite@latest cyberguard-copilot -- --template react-ts
cd cyberguard-copilot
npm install @google/genai lucide-react clsx tailwindmerge framer-motion canvas-confetti
npm install -D tailwindcss postcss autoprefixer @types/canvas-confetti
npx tailwindcss init -p
```

Cấu hình `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0a0f1d',
          card: '#131b2e',
          border: '#1f2d4d',
          accent: '#3b82f6',
          danger: '#ef4444',
          warning: '#f59e0b',
          success: '#10b981',
          cyan: '#06b6d4'
        }
      }
    },
  },
  plugins: [],
}
```

### 🔹 Bước 2: Thiết lập Biến Môi trường (.env)
Tạo file `.env` và `.env.example`:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 🔹 Bước 3: Xây dựng Module Gemini Service (`src/services/gemini.ts`)
Tích hợp Google GenAI SDK với các tính năng:
1. **Empathetic Fraud Counseling Prompt:** Cung cấp cho Gemini system prompt chuyên gia tâm lý học hành vi & an toàn thông tin am hiểu văn hóa Việt Nam.
2. **Multimodal Analysis Function:** Hỗ trợ gửi inline base64 image (ảnh chụp tin nhắn, thông báo giả, hóa đơn) hoặc audio data.
3. **Structured JSON Output:** Trả về cấu trúc JSON gồm:
   - `threatScore`: Điểm nguy hiểm từ 0 - 100.
   - `fraudType`: Loại lừa đảo (Giả danh công an, BEC lừa sếp, Lừa tuyển dụng, Lừa link vay vốn, v.v.).
   - `psychologicalTactics`: Danh sách các thủ đoạn tâm lý phát hiện được.
   - `iocs`: { `phoneNumbers`: [], `bankAccounts`: [], `urls`: [], `impersonatedEntities`: [] }.
   - `analysisDetails`: Phân tích chi tiết bằng chứng.
   - `actionPlan`: Danh sách hành động khuyến nghị ngay lập tức.
   - `groundingSources`: Kết quả tra cứu qua Google Search.

*Mẫu System Prompt chuẩn trong `src/services/gemini.ts`:*
```typescript
export const CYBERGUARD_SYSTEM_PROMPT = `
Bạn là "CyberGuard Copilot" - Chuyên gia An toàn thông tin và Chuyên gia Tâm lý học hỗ trợ phòng chống tội phạm công nghệ cao tại Việt Nam (theo định hướng của Cục An ninh mạng A05 - Bộ Công An).

Phong cách giao tiếp:
1. Luôn giữ thái độ TRẤN AN, ĐỒNG CẢM, KHÔNG PHÁN XÉT. Người dùng có thể đang rất sợ hãi vì lỡ chuyển tiền hoặc cung cấp thông tin nhạy cảm.
2. Phân tích rõ các THỦ ĐOẠN THAO TÚNG TÂM LÝ (Tạo cảm giác sợ hãi với án phạt, dùng danh nghĩa cơ quan nhà nước, tạo sự gấp gáp, thúc ép bí mật).
3. Đưa ra hướng dẫn HÀNH ĐỘNG RÕ RÀNG, TỪNG BƯỚC một (gọi ngân hàng nào, hủy quyền app ra sao, lưu giữ bằng chứng gửi công an như thế nào).
4. Phân tích kỹ các dấu hiệu kỹ thuật: Tên miền lạ (.vip, .top thay vì .gov.vn), số tài khoản cá nhân thay vì cơ quan công quyền, định dạng số điện thoại tổng đài mạo danh.
`;
```

### 🔹 Bước 4: Xây dựng Kho Tri Thức & Dữ Liệu Khẩn Cấp (`src/services/securityKnowledge.ts`)
Cung cấp sẵn danh bạ nóng các ngân hàng lớn tại Việt Nam và mẫu kịch bản cảnh báo:
* **Danh bạ Hotline Ngân hàng:** Vietcombank (1900545413), Techcombank (1800588822), MBBank (1900545426), BIDV (19009247), Vietinbank (1900558868), Agribank (1900558818), TPBank, VPBank...
* **Hotline Cơ quan Chức năng:** Cục An ninh mạng A05 (069.234.8560), Cục An toàn thông tin, Phòng An ninh mạng Công an TP.HCM & Hà Nội.
* **Mẫu đơn trình báo vi phạm:** Tự động điền thông tin đối tượng (STK, SĐT, số tiền thiệt hại, nội dung lừa đảo) vào biểu mẫu chuẩn để in hoặc gửi email.

### 🔹 Bước 5: Hoàn thiện Giao diện Người dùng (UI/UX Components)
Xây dựng 5 màn hình chính với giao diện Dark Cybernetic hiện đại:
1. **Header & Navigation:** Thanh chọn 4 chế độ: `💬 Trợ lý Trấn an`, `🔍 Quét Bằng chứng`, `⚡ Xử lý Khẩn cấp`, `🎮 ThreatQuest Thử thách`, `📊 CISO Dashboard`.
2. **Chat Container:** Giao diện nhắn tin hỗ trợ đính kèm ảnh nhanh, gợi ý sẵn các tình huống phổ biến (ví dụ: *"Tôi vừa nhận cuộc gọi tự xưng Công an nói tôi có liên quan đến đường dây ma túy"*, *"Sếp vừa nhắn Telegram bảo chuyển khoản gấp cho đối tác lạ"*).
3. **Multimodal Forensic Studio:** Khu vực kéo thả ảnh hóa đơn, ảnh chat Zalo hoặc file ghi âm. Hiển thị đồng hồ đo độ nguy hiểm (Threat Meter) từ Xanh (An toàn) -> Vàng (Nghi vấn) -> Đỏ (Nguy hiểm cao) cùng danh sách bằng chứng bóc tách rõ ràng.
4. **Emergency Playbook:** Các nút 1-click: *Gọi hotline ngân hàng ngay*, *Tải đơn trình báo A05*, *Checklist bảo vệ điện thoại*.
5. **ThreatQuest Interactive Game:** 5 câu hỏi tình huống thực tế có hình ảnh minh họa để người dùng luyện tập.

### 🔹 Bước 6: Khởi chạy Cục bộ & Triển khai Lên Google Cloud Run (Deployment)

#### 1. Khởi chạy môi trường phát triển (Local Development)
```bash
npm install
npm run dev
```
Truy cập: `http://localhost:5173/`

#### 2. Kiểm tra đóng gói Production
```bash
npm run build
npm run preview
```

#### 3. Triển khai 1-Click lên Google Cloud Run

**Cách 1: Sử dụng Google Cloud SDK (Khuyến nghị - Nhanh nhất)**
```bash
# Đăng nhập vào Google Cloud
gcloud auth login

# Thiết lập Project ID của bạn
gcloud config set project YOUR_PROJECT_ID

# Triển khai trực tiếp từ source code (Tự động build container & deploy)
gcloud run deploy cyberguard-copilot \
  --source . \
  --platform managed \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --port 8080
```
*Hoặc trên Windows chạy file:* `deploy-cloudrun.bat`  
*Hoặc trên Linux/macOS chạy file:* `bash deploy-cloudrun.sh`

**Cách 2: Đóng gói và chạy bằng Docker**
```bash
# Build Docker Image
docker build -t cyberguard-copilot .

# Chạy container tại local cổng 8080
docker run -p 8080:8080 cyberguard-copilot
```

**Cách 3: Tự động hóa CI/CD với Google Cloud Build**
```bash
gcloud builds submit --config=cloudbuild.yaml
```

---

## 🎯 6. Tiêu Chí Đánh Giá Hoàn Thành (Definition of Done)

* [x] **Trải nghiệm người dùng:** Giao diện tải nhanh, trực quan, đậm chất công nghệ an ninh thông tin (Dark Cybernetic Theme, glassmorphism, responsive).
* [x] **Xử lý AI thời gian thực:** Trợ lý phản hồi trong dưới 2 giây bằng Gemini Flash, phân tích ảnh/bằng chứng chính xác với Gemini Multimodal AI.
* [x] **Tính hữu dụng thực tế:** Đưa ra lời khuyên thiết thực, có tính pháp lý và quy trình hành động tại Việt Nam (Hotline 25+ ngân hàng, đơn A05 chuẩn Bộ Công An).
* [x] **Tính năng sáng tạo:** Kết hợp giữa phân tích an ninh kỹ thuật + phân tích tâm lý học hành vi (Social Engineering) + giải cứu khẩn cấp 1-click + ThreatQuest Game.
* [x] **Sẵn sàng triển khai:** Đầy đủ `Dockerfile` đa tầng, `nginx.conf`, `cloudbuild.yaml`, `deploy-cloudrun.sh` và `deploy-cloudrun.bat`.

---

## 👥 7. Tác Giả & Bản Quyền
Dự án được xây dựng với sự hỗ trợ của **Google Antigravity** và **Google AI**, sẵn sàng trình bày tại chương trình **AI Riser Vietnam 2026**.

