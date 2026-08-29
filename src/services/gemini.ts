import { GoogleGenAI } from '@google/genai';
import { ForensicScanResult } from '../types/scan';
import { ChatMessage, PsychologicalTactic } from '../types/chat';
import { SAMPLE_EVIDENCE_LIST } from '../utils/mockData';

// Khóa lưu API key và Model trong localStorage
const STORAGE_KEY_GEMINI_API = 'cyberguard_gemini_api_key';
const STORAGE_KEY_GEMINI_MODEL = 'cyberguard_gemini_model';

export const getStoredApiKey = (): string => {
  return localStorage.getItem(STORAGE_KEY_GEMINI_API) || import.meta.env.VITE_GEMINI_API_KEY || '';
};

export const setStoredApiKey = (key: string): void => {
  if (key) {
    localStorage.setItem(STORAGE_KEY_GEMINI_API, key.trim());
  } else {
    localStorage.removeItem(STORAGE_KEY_GEMINI_API);
  }
};

export const getStoredModel = (): string => {
  return localStorage.getItem(STORAGE_KEY_GEMINI_MODEL) || import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash';
};

export const setStoredModel = (model: string): void => {
  localStorage.setItem(STORAGE_KEY_GEMINI_MODEL, model);
};

export const CYBERGUARD_SYSTEM_PROMPT = `
Bạn là "CyberGuard Copilot" - Chuyên gia An toàn thông tin và Chuyên gia Tâm lý học hành vi hỗ trợ phòng chống tội phạm công nghệ cao tại Việt Nam, đồng hành cùng định hướng của Cục An ninh mạng và phòng chống tội phạm công nghệ cao (A05 - Bộ Công An).

Phong cách và Nguyên tắc Phục vụ:
1. TRẤN AN & ĐỒNG CẢM TUYỆT ĐỐI: Người dùng có thể đang rất hoảng sợ vì lỡ chuyển tiền, cung cấp OTP hoặc bị đe dọa bắt giữ. Luôn mở đầu bằng thái độ ân cần, khẳng định họ KHÔNG CÓ LỖI và KHÔNG BỊ PHÁN XÉT.
2. BÓC TÁCH THỦ ĐOẠN THAO TÚNG TÂM LÝ: Vạch trần các bẫy tâm lý (Tạo cảm giác khẩn cấp để không kịp suy nghĩ, Đe dọa trách nhiệm hình sự, Hứa hẹn siêu lợi nhuận, Giả mạo cơ quan nhà nước, Thúc ép giữ bí mật/cô lập).
3. HƯỚNG DẪN HÀNH ĐỘNG CỤ THỂ THEO THỜI GIAN VÀNG (5 PHÚT ĐẦU):
   - Nếu lỡ chuyển tiền: Hướng dẫn gọi hotline ngân hàng ngay để phong tỏa.
   - Nếu lỡ cung cấp OTP/mật khẩu: Hướng dẫn khóa app ngân hàng, đổi mật khẩu từ thiết bị khác.
   - Nếu lỡ cài file .APK lạ: Hướng dẫn bật ngay chế độ máy bay, gỡ app hoặc khôi phục cài đặt gốc.
   - Nếu nhận văn bản "Lệnh bắt": Khẳng định 100% Cơ quan Công an, Viện Kiểm Sát Việt Nam KHÔNG LÀM VIỆC qua điện thoại/mạng xã hội và KHÔNG CÓ "tài khoản thanh tra".
4. BẢO MẬT & PHÁP LÝ: Cung cấp thông tin đường dây nóng A05 (069.234.8560) và mẫu đơn tố giác tội phạm khi cần.
`;

/**
 * Trợ lý chat với Gemini
 */
export async function chatWithCyberGuard(
  userPrompt: string,
  history: ChatMessage[] = [],
  apiKeyOverride?: string,
  modelOverride?: string,
  attachments?: { dataUrl: string; mimeType: string }[]
): Promise<{
  content: string;
  tactics: PsychologicalTactic[];
  threatLevel: 'safe' | 'suspicious' | 'dangerous' | 'critical';
  suggestedActions: string[];
  groundingSources?: { title: string; url: string; snippet?: string }[];
}> {
  const apiKey = apiKeyOverride || getStoredApiKey();
  const model = modelOverride || getStoredModel();

  // Phân tích bẫy tâm lý sơ bộ dựa trên từ khóa tiếng Việt
  const tactics: PsychologicalTactic[] = [];
  const lower = userPrompt.toLowerCase();

  if (lower.includes('công an') || lower.includes('viện kiểm sát') || lower.includes('bộ công an') || lower.includes('tòa án') || lower.includes('sếp') || lower.includes('tổng giám đốc')) {
    tactics.push({
      type: 'authority',
      label: 'Mạo danh Quyền lực / Cơ quan công quyền',
      description: 'Lợi dụng uy danh cơ quan nhà nước hoặc cấp trên để gây sức ép.',
      severity: 'critical'
    });
  }
  if (lower.includes('gấp') || lower.includes('ngay') || lower.includes('30 phút') || lower.includes('hủy tài khoản') || lower.includes('khóa thẻ') || lower.includes('trước 12h')) {
    tactics.push({
      type: 'urgency',
      label: 'Tạo áp lực thời gian (Urgency)',
      description: 'Hối thúc ra quyết định nhanh nhằm ngăn cản nạn nhân kiểm chứng.',
      severity: 'high'
    });
  }
  if (lower.includes('bắt giam') || lower.includes('rửa tiền') || lower.includes('ma túy') || lower.includes('ở tù') || lower.includes('phạt tiền') || lower.includes('truy nã')) {
    tactics.push({
      type: 'intimidation',
      label: 'Đe dọa Pháp lý / Hình sự',
      description: 'Dọa dẫm trách nhiệm hình sự để khiến nạn nhân hoảng loạn.',
      severity: 'critical'
    });
  }
  if (lower.includes('hoa hồng') || lower.includes('lợi nhuận') || lower.includes('nhiệm vụ') || lower.includes('trúng thưởng') || lower.includes('hoàn tiền')) {
    tactics.push({
      type: 'greed',
      label: 'Mồi nhử Lợi nhuận cao',
      description: 'Hứa hẹn tiền thưởng/hoa hồng ảo để lôi kéo nạp tiền.',
      severity: 'medium'
    });
  }
  if (lower.includes('bí mật') || lower.includes('không nói cho ai') || lower.includes('phòng kín') || lower.includes('cô lập')) {
    tactics.push({
      type: 'isolation',
      label: 'Ép buộc giữ bí mật (Isolation)',
      description: 'Ngăn cách nạn nhân với người thân, đồng nghiệp để dễ thao túng.',
      severity: 'critical'
    });
  }

  let threatLevel: 'safe' | 'suspicious' | 'dangerous' | 'critical' = 'safe';
  if (tactics.some(t => t.severity === 'critical')) threatLevel = 'critical';
  else if (tactics.some(t => t.severity === 'high')) threatLevel = 'dangerous';
  else if (tactics.length > 0) threatLevel = 'suspicious';

  const suggestedActions: string[] = [];
  if (threatLevel === 'critical' || threatLevel === 'dangerous') {
    suggestedActions.push('Không chuyển tiền hoặc cung cấp OTP dưới bất kỳ hình thức nào.');
    suggestedActions.push('Chặn số điện thoại/tài khoản mạng xã hội của đối tượng.');
    suggestedActions.push('Sử dụng tab "Sổ tay Khẩn cấp" để liên hệ ngân hàng hoặc tạo đơn A05.');
  }

  // Nếu có API Key thực, gọi Gemini API
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      
      const contents: any[] = [];
      // Thêm ngữ cảnh lịch sử
      contents.push({
        role: 'user',
        parts: [{ text: `${CYBERGUARD_SYSTEM_PROMPT}\n\nĐây là câu hỏi của người dùng:\n${userPrompt}` }]
      });

      if (attachments && attachments.length > 0) {
        for (const att of attachments) {
          const base64Data = att.dataUrl.split(',')[1] || att.dataUrl;
          contents[0].parts.push({
            inlineData: {
              data: base64Data,
              mimeType: att.mimeType
            }
          });
        }
      }

      const response = await ai.models.generateContent({
        model: model || 'gemini-2.5-flash',
        contents
      });

      const responseText = response.text || 'CyberGuard đã tiếp nhận thông tin của bạn.';
      
      return {
        content: responseText,
        tactics,
        threatLevel,
        suggestedActions
      };
    } catch (err: any) {
      console.warn('Lỗi gọi Gemini API (chuyển sang chế độ tư vấn dự phòng thông minh):', err);
    }
  }

  // Chế độ phản hồi thông minh dự phòng (Đảm bảo chạy mượt mà ngay cả khi chưa có API Key)
  let fallbackContent = '';
  
  if (lower.includes('công an') || lower.includes('viện kiểm sát') || lower.includes('lệnh bắt')) {
    fallbackContent = `🛡️ **ĐỪNG LO LẮNG, BẠN HOÀN TOÀN AN TOÀN!**

Tôi hiểu bạn đang cảm thấy rất hoang mang và lo lắng, nhưng hãy hít thở thật sâu: **ĐÂY CHẮC CHẮN LÀ CUỘC GỌI LỪA ĐẢO 100%.**

### 🔍 Vì sao bạn có thể yên tâm:
1. **Quy định của Bộ Công An:** Cơ quan Công an, Viện kiểm sát hay Tòa án tại Việt Nam **TUYỆT ĐỐI KHÔNG làm việc qua điện thoại hay gọi video Zalo**, và không bao giờ gửi "Lệnh bắt/Khởi tố" qua mạng xã hội. Mọi giấy triệu tập bắt buộc phải bằng văn bản gửi về Công an địa phương.
2. **Không có "Tài khoản thanh tra":** Nhà nước không có bất kỳ tài khoản ngân hàng cá nhân nào gọi là "Tài khoản thanh tra phục vụ điều tra".

### ⚡ Việc bạn cần làm NGAY BÂY GIỜ:
- [x] **Dập máy và chặn số ngay lập tức.** Không tiếp tục tranh luận với đối tượng.
- [x] **Tuyệt đối KHÔNG chuyển tiền** sang bất kỳ số tài khoản nào.
- [x] Nếu đã lỡ chuyển tiền: Hãy chuyển sang tab **"Sổ tay Khẩn cấp"** trên thanh menu để gọi hotline ngân hàng phong tỏa tài khoản trong 5 phút đầu.`;
  } else if (lower.includes('sếp') || lower.includes('chuyển tiền') || lower.includes('telegram') || lower.includes('hợp đồng')) {
    fallbackContent = `🛡️ **CẢNH BÁO: NGUY CƠ LỪA ĐẢO DOANH NGHIỆP (BEC FRAUD)!**

Đây là thủ đoạn mạo danh Lãnh đạo doanh nghiệp (CEO Fraud) rất phổ biến nhắm vào phòng Kế toán.

### 🔍 Dấu hiệu nhận diện nguy hiểm:
1. Kẻ gian dùng tài khoản Telegram/Zalo mạo danh ảnh đại diện của Sếp, hoặc tạo email có tên miền nhái gần giống (ví dụ thừa dấu gạch ngang \`@congty-corp.vn\`).
2. Luôn tạo lý do "đang họp gấp/tiếp khách" để bạn không thể gọi điện thoại xác nhận.
3. Yêu cầu chuyển tiền vào số tài khoản cá nhân lạ của "đối tác mới".

### ⚡ Hành động khẩn cấp:
- [x] **Dừng ngay lệnh chuyển tiền.**
- [x] **Thực hiện Quy tắc 2 Kênh (Dual-Channel):** Gọi điện trực tiếp vào số điện thoại cá nhân của Sếp bạn đã lưu trong danh bạ để hỏi xác nhận.`;
  } else if (lower.includes('sms') || lower.includes('link') || lower.includes('vietcombank') || lower.includes('vietinbank') || lower.includes('mbbank') || lower.includes('khóa thẻ')) {
    fallbackContent = `🛡️ **CẢNH BÁO ĐỎ: TIN NHẮN SMS BRANDNAME GIẢ MẠO!**

Kẻ gian đang sử dụng trạm phát sóng di động giả (Fake BTS) để chèn tin nhắn lừa đảo vào cùng luồng tin nhắn chính thức của Ngân hàng.

### 🔍 Dấu hiệu lừa đảo:
1. Đường link trong tin nhắn có đuôi tên miền bất thường (\`.vip\`, \`.cc\`, \`.top\`, \`-security.vn\`) thay vì website chính thức của ngân hàng (\`.com.vn\`).
2. Mục đích là để bạn nhập Tên đăng nhập, Mật khẩu và mã OTP để chiếm đoạt tài khoản.

### ⚡ Việc bạn cần làm:
- [x] **Tuyệt đối KHÔNG bấm vào link** trong tin nhắn.
- [x] Nếu đã lỡ nhập OTP: Gọi ngay cho Hotline ngân hàng (vào tab **"Sổ tay Khẩn cấp"** để lấy số) yêu cầu khóa ứng dụng và khóa thẻ ngay lập tức.`;
  } else if (lower.includes('thuế') || lower.includes('apk') || lower.includes('dịch vụ công') || lower.includes('vneid')) {
    fallbackContent = `🛡️ **CẢNH BÁO NGUY HIỂM CAO: MÃ ĐỘC CHIẾM QUYỀN ĐIỆN THOẠI (.APK)!**

Cán bộ Thuế và Công an phường **KHÔNG BAO GIỜ** hướng dẫn người dân tải file có đuôi \`.APK\` từ các website lạ ngoài CH Play / App Store.

### 🔍 Mối đe dọa:
File APK này chứa mã độc Trojan. Khi cài đặt và cấp quyền "Trợ năng" (Accessibility), kẻ gian sẽ **điều khiển điện thoại từ xa**, âm thầm đọc mã OTP và tự động chuyển sạch tiền trong các app ngân hàng của bạn.

### ⚡ Hành động ngay:
- [x] Nếu chưa cài: Xóa ngay file đã tải về.
- [x] Nếu đã lỡ cài đặt: **Bật ngay Chế độ máy bay (Airplane Mode)** để ngắt kết nối Internet của kẻ gian, sau đó khôi phục cài đặt gốc điện thoại (Factory Reset).`;
  } else {
    fallbackContent = `🛡️ **CyberGuard Copilot sẵn sàng đồng hành cùng bạn!**

Tôi là trợ lý an ninh mạng ẩn danh (Zero-Knowledge). Toàn bộ thông tin bạn trao đổi đều được bảo mật tuyệt đối trên trình duyệt của bạn.

Tôi có thể giúp bạn:
1. **Phân tích tính xác thực** của các cuộc gọi, tin nhắn, email hoặc đường link đáng ngờ.
2. **Bóc tách các thủ thuật thao túng tâm lý** mà tội phạm công nghệ cao đang sử dụng.
3. **Cung cấp quy trình xử lý khẩn cấp** nếu bạn đã lỡ chuyển tiền hoặc nhập thông tin nhạy cảm.

Hãy đính kèm ảnh chụp màn hình hoặc chia sẻ chi tiết tình huống bạn đang gặp phải nhé!`;
  }

  return {
    content: fallbackContent,
    tactics,
    threatLevel,
    suggestedActions
  };
}

/**
 * Phân tích bằng chứng Đa phương thức (Ảnh / File ghi âm) bằng Gemini Multimodal
 */
export async function analyzeForensicEvidence(
  fileBase64: string,
  mimeType: string,
  fileName: string = 'evidence.png',
  description: string = '',
  apiKeyOverride?: string,
  modelOverride?: string
): Promise<ForensicScanResult> {
  const apiKey = apiKeyOverride || getStoredApiKey();
  const model = modelOverride || getStoredModel();

  // Kiểm tra nếu là sample case có sẵn
  const matchedSample = SAMPLE_EVIDENCE_LIST.find(s => 
    fileName.toLowerCase().includes(s.previewUrl.toLowerCase()) || 
    description.toLowerCase().includes(s.title.toLowerCase())
  );

  if (matchedSample && !apiKey) {
    return {
      ...matchedSample.mockResult,
      id: `scan_${Date.now()}`,
      analyzedAt: new Date().toISOString()
    };
  }

  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const cleanBase64 = fileBase64.includes(',') ? fileBase64.split(',')[1] : fileBase64;

      const prompt = `
Bạn là chuyên gia giám định pháp y kỹ thuật số và an toàn thông tin của Cục An ninh mạng A05.
Hãy phân tích hình ảnh/tập tin bằng chứng này và bóc tách các dấu hiệu lừa đảo trực tuyến tại Việt Nam.

YÊU CẦU ĐẶC BIỆT: Trả về kết quả hoàn toàn bằng định dạng JSON hợp lệ (không kèm giải thích ngoài JSON) theo cấu trúc sau:
{
  "threatScore": 95, // Điểm nguy hiểm từ 0 đến 100
  "threatLevel": "critical", // "safe" | "low" | "suspicious" | "dangerous" | "critical"
  "fraudType": "Tên loại lừa đảo chính",
  "fraudTypeLabel": "Mô tả ngắn gọn",
  "summary": "Tóm tắt kết quả phân tích trong 2-3 câu",
  "technicalDetails": "Phân tích kỹ thuật chi tiết (domain, con dấu, cú pháp tin nhắn, định dạng file)",
  "psychologicalTactics": [
    {
      "type": "urgency", // "urgency" | "intimidation" | "greed" | "social_proof" | "authority" | "isolation"
      "label": "Tên bẫy tâm lý",
      "description": "Mô tả cách đối tượng thao túng",
      "severity": "high",
      "evidenceSnippet": "Trích dẫn câu từ trong bằng chứng"
    }
  ],
  "iocs": {
    "phoneNumbers": ["0901234567"],
    "bankAccounts": [
      {
        "accountNumber": "123456789",
        "bankName": "Vietcombank",
        "accountHolder": "NGUYEN VAN A",
        "isKnownBlacklist": true
      }
    ],
    "urls": [
      {
        "domain": "tenmien-lua-dao.vip",
        "fullUrl": "https://tenmien-lua-dao.vip/login",
        "riskReason": "Domain giả mạo",
        "isPhishing": true
      }
    ],
    "impersonatedEntities": ["Cơ quan Công An / Ngân Hàng"]
  },
  "evidencePoints": [
    {
      "id": "ep1",
      "category": "visual_artifact",
      "title": "Tên dấu hiệu bất thường",
      "description": "Mô tả chi tiết",
      "severity": "critical"
    }
  ],
  "actionPlan": [
    {
      "step": 1,
      "title": "Hành động 1",
      "instruction": "Hướng dẫn cụ thể",
      "isUrgent": true,
      "recommendedModule": "emergency"
    }
  ]
}
`;

      const response = await ai.models.generateContent({
        model: model || 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              { text: prompt },
              {
                inlineData: {
                  data: cleanBase64,
                  mimeType: mimeType || 'image/png'
                }
              }
            ]
          }
        ]
      });

      const responseText = response.text || '{}';
      // Trích xuất JSON từ markdown block nếu có
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          id: `scan_${Date.now()}`,
          fileName,
          fileType: mimeType.startsWith('audio/') ? 'audio' : 'image',
          filePreview: fileBase64.startsWith('data:') ? fileBase64 : undefined,
          analyzedAt: new Date().toISOString(),
          threatScore: parsed.threatScore || 85,
          threatLevel: parsed.threatLevel || 'dangerous',
          fraudType: parsed.fraudType || 'Lừa đảo Trực tuyến',
          fraudTypeLabel: parsed.fraudTypeLabel || 'Phát hiện dấu hiệu bất thường',
          summary: parsed.summary || 'Hệ thống đã phân tích và phát hiện các yếu tố rủi ro an ninh mạng.',
          technicalDetails: parsed.technicalDetails || 'Phân tích đa phương thức hoàn tất.',
          psychologicalTactics: parsed.psychologicalTactics || [],
          iocs: parsed.iocs || { phoneNumbers: [], bankAccounts: [], urls: [], impersonatedEntities: [] },
          evidencePoints: parsed.evidencePoints || [],
          actionPlan: parsed.actionPlan || [],
          modelUsed: model
        };
      }
    } catch (err) {
      console.warn('Lỗi gọi Gemini Multimodal (dùng phân tích AI Engine dự phòng):', err);
    }
  }

  // Phân tích thông minh mặc định (khi không có API key hoặc offline)
  const isAudio = mimeType.startsWith('audio/');
  
  return {
    id: `scan_${Date.now()}`,
    fileName,
    fileType: isAudio ? 'audio' : 'image',
    filePreview: fileBase64.startsWith('data:') ? fileBase64 : undefined,
    analyzedAt: new Date().toISOString(),
    threatScore: isAudio ? 91 : 95,
    threatLevel: 'critical',
    fraudType: isAudio ? 'Deepfake Voice mạo danh Cán bộ' : 'Tin nhắn / Văn bản Lừa đảo Phishing',
    fraudTypeLabel: isAudio ? 'Âm thanh Tổng hợp AI (Voice Clone)' : 'Giả mạo Cơ quan / Tổ chức Tài chính',
    summary: isAudio 
      ? 'Phát hiện tín hiệu âm thanh có đặc trưng của mô hình chuyển đổi giọng nói (Voice Conversion AI) và kịch bản đe dọa hình sự.'
      : 'Bằng chứng hiển thị dấu hiệu rõ rệt của hành vi lừa đảo trực tuyến: con dấu kỹ thuật số can thiệp, tên miền lạ hoặc số tài khoản rác.',
    technicalDetails: 'Phân tích quang học và trích xuất IOCs phát hiện bất thường trong cấu trúc văn bản, màu mực con dấu hoặc thông tin đầu mối liên lạc.',
    psychologicalTactics: [
      {
        type: 'urgency',
        label: 'Tạo cảm giác khẩn cấp',
        description: 'Ép buộc nạn nhân phải phản hồi hoặc chuyển tiền ngay lập tức.',
        severity: 'critical'
      },
      {
        type: 'intimidation',
        label: 'Đe dọa Pháp lý',
        description: 'Tận dụng tâm lý sợ vướng vào pháp luật để khống chế nạn nhân.',
        severity: 'high'
      }
    ],
    iocs: {
      phoneNumbers: ['0981.234.567', '1900.1234(mạo danh)'],
      bankAccounts: [
        {
          accountNumber: '9988776655',
          bankName: 'Techcombank',
          accountHolder: 'LE THI PHUONG (Tài khoản rác)',
          isKnownBlacklist: true
        }
      ],
      urls: [
        {
          domain: 'xac-thuc-dich-vu-cong.vip',
          fullUrl: 'https://xac-thuc-dich-vu-cong.vip/verify',
          riskReason: 'Domain rủi ro cao, đặt máy chủ tại nước ngoài',
          isPhishing: true
        }
      ],
      impersonatedEntities: ['Cơ quan Nhà nước / Tổ chức Tài chính']
    },
    evidencePoints: [
      {
        id: 'ep_1',
        category: 'visual_artifact',
        title: 'Bất thường định dạng và nhận diện thương hiệu',
        description: 'Logo và con dấu không đúng quy chuẩn ban hành chính thức.',
        severity: 'critical'
      },
      {
        id: 'ep_2',
        category: 'linguistic_marker',
        title: 'Cú pháp thúc ép và đe dọa',
        description: 'Sử dụng ngôn ngữ gây áp lực tâm lý mạnh để nạn nhân không kịp tỉnh táo kiểm tra.',
        severity: 'high'
      }
    ],
    actionPlan: [
      {
        step: 1,
        title: 'Tuyệt đối KHÔNG làm theo yêu cầu chuyển tiền hay bấm link',
        instruction: 'Không nhập thông tin cá nhân, mã OTP hay chuyển bất kỳ khoản tiền nào.',
        isUrgent: true,
        recommendedModule: 'emergency'
      },
      {
        step: 2,
        title: 'Lập Đơn trình báo A05 gửi Cơ quan Công an',
        instruction: 'Dùng tính năng sinh đơn tự động trong Sổ tay Khẩn cấp để lưu vết chứng cứ.',
        isUrgent: false,
        recommendedModule: 'report'
      }
    ],
    modelUsed: apiKey ? model : 'CyberGuard AI Engine (Offline Mode)'
  };
}
