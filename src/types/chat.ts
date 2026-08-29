export type PsychologicalTacticType = 
  | 'urgency'        // Tạo cảm giác khẩn cấp
  | 'intimidation'   // Đe dọa trách nhiệm hình sự/bắt giam
  | 'greed'          // Hứa hẹn lợi nhuận cao / trúng thưởng
  | 'social_proof'   // Dẫn chứng giả mạo / người khác đã nhận tiền
  | 'authority'      // Mạo danh cơ quan công quyền / sếp
  | 'isolation';     // Thúc ép giữ bí mật, không nói cho ai

export interface PsychologicalTactic {
  type: PsychologicalTacticType;
  label: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  evidenceSnippet?: string;
}

export interface ChatAttachment {
  id: string;
  name: string;
  type: 'image' | 'audio' | 'document';
  dataUrl: string; // Base64 data url
  mimeType: string;
  sizeBytes?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  attachments?: ChatAttachment[];
  tactics?: PsychologicalTactic[];
  threatLevel?: 'safe' | 'suspicious' | 'dangerous' | 'critical';
  suggestedActions?: string[];
  groundingSources?: {
    title: string;
    url: string;
    snippet?: string;
  }[];
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  messages: ChatMessage[];
}

export interface QuickPrompt {
  id: string;
  title: string;
  prompt: string;
  category: 'police_impersonation' | 'ceo_fraud' | 'otp_phishing' | 'fake_recruitment' | 'apk_malware';
  icon: string;
  badge: string;
}
