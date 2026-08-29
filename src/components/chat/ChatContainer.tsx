import React, { useState, useEffect, useRef } from 'react';
import { Shield, Sparkles, Trash2, ShieldCheck, UserX, AlertCircle } from 'lucide-react';
import { ChatMessage, ChatAttachment } from '../../types/chat';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { QuickPrompts } from './QuickPrompts';
import { chatWithCyberGuard } from '../../services/gemini';

interface ChatContainerProps {
  onNavigateToEmergency: () => void;
  onNavigateToScanner: () => void;
}

const INITIAL_WELCOME_MESSAGE: ChatMessage = {
  id: 'msg_welcome',
  sender: 'assistant',
  content: `Chào bạn, tôi là **CyberGuard AI Copilot** – Trợ lý an toàn thông tin và tâm lý học hỗ trợ phòng chống tội phạm công nghệ cao tại Việt Nam.

🔒 **Không gian an toàn & Hoàn toàn Ẩn danh (Zero-Knowledge):**
Mọi trao đổi của bạn đều được xử lý ẩn danh trực tiếp trên trình duyệt, **không lưu trữ danh tính** và **tuyệt đối không phán xét**. Dù bạn chỉ mới nghi ngờ hay đã lỡ chuyển tiền/cung cấp OTP, tôi luôn ở đây để đồng hành và hỗ trợ bạn từng bước.

👉 Hãy chọn một tình huống bên dưới hoặc mô tả sự việc bạn đang gặp phải nhé!`,
  timestamp: new Date().toISOString(),
  threatLevel: 'safe'
};

export const ChatContainer: React.FC<ChatContainerProps> = ({
  onNavigateToEmergency,
  onNavigateToScanner
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('cyberguard_chat_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [INITIAL_WELCOME_MESSAGE];
      }
    }
    return [INITIAL_WELCOME_MESSAGE];
  });

  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('cyberguard_chat_history', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string, attachments?: ChatAttachment[]) => {
    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toISOString(),
      attachments
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await chatWithCyberGuard(
        text,
        messages,
        undefined,
        undefined,
        attachments?.map(a => ({ dataUrl: a.dataUrl, mimeType: a.mimeType }))
      );

      const assistantMessage: ChatMessage = {
        id: `ast_${Date.now()}`,
        sender: 'assistant',
        content: response.content,
        timestamp: new Date().toISOString(),
        tactics: response.tactics,
        threatLevel: response.threatLevel,
        suggestedActions: response.suggestedActions,
        groundingSources: response.groundingSources
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: 'assistant',
        content: 'Hệ thống đang gặp sự cố kết nối. Tuy nhiên, nếu bạn vừa bị yêu cầu chuyển tiền hoặc gửi OTP, **tuyệt đối KHÔNG thực hiện** và hãy mở tab **"Sổ tay Khẩn cấp"** để xem hướng dẫn ngay.',
        timestamp: new Date().toISOString(),
        threatLevel: 'dangerous'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử tư vấn này?')) {
      setMessages([INITIAL_WELCOME_MESSAGE]);
      localStorage.removeItem('cyberguard_chat_history');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col h-[calc(100vh-130px)] min-h-[580px]">
      {/* Top Bar info */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-cyber-border/60">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <span>Trợ lý Trấn an & Tư vấn Tâm lý Hành vi</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Online 24/7
              </span>
            </h2>
          </div>
        </div>

        <button
          onClick={handleClearHistory}
          title="Xóa lịch sử hội thoại"
          className="flex items-center space-x-1 px-2.5 py-1 text-xs text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800/80 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Xóa lịch sử</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 space-y-4">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            onNavigateToEmergency={onNavigateToEmergency}
            onNavigateToScanner={onNavigateToScanner}
          />
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start space-x-3 my-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-cyber-card border border-cyber-border text-slate-200 rounded-tl-none shadow-xl flex items-center space-x-2">
              <div className="flex space-x-1.5 items-center">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]"></span>
              </div>
              <span className="text-xs text-slate-400 pl-2">CyberGuard đang phân tích bằng chứng & bẫy tâm lý...</span>
            </div>
          </div>
        )}

        {/* Quick Prompts below initial message */}
        {messages.length <= 2 && (
          <div className="pt-4 pb-2">
            <QuickPrompts onSelectPrompt={(prompt) => handleSendMessage(prompt)} />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box Bottom */}
      <div className="pt-3">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};
