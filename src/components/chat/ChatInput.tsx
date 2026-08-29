import React, { useState, useRef } from 'react';
import { Send, Paperclip, Image as ImageIcon, X, Loader2, Mic } from 'lucide-react';
import { ChatAttachment } from '../../types/chat';

interface ChatInputProps {
  onSendMessage: (text: string, attachments?: ChatAttachment[]) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [inputText, setInputText] = useState('');
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if ((!inputText.trim() && attachments.length === 0) || isLoading) return;
    onSendMessage(inputText.trim(), attachments);
    setInputText('');
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        const newAttachment: ChatAttachment = {
          id: `att_${Date.now()}_${i}`,
          name: file.name,
          type: file.type.startsWith('audio/') ? 'audio' : 'image',
          dataUrl,
          mimeType: file.type,
          sizeBytes: file.size
        };
        setAttachments(prev => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="w-full bg-cyber-card/90 border border-cyber-border rounded-2xl p-3 shadow-2xl backdrop-blur-md">
      {/* Attachments Preview */}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3 p-2 bg-cyber-dark/80 rounded-xl border border-cyber-border/70">
          {attachments.map((att) => (
            <div key={att.id} className="relative group flex items-center space-x-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-200">
              {att.type === 'image' ? (
                <img src={att.dataUrl} alt={att.name} className="w-7 h-7 object-cover rounded" />
              ) : (
                <ImageIcon className="w-4 h-4 text-cyan-400" />
              )}
              <span className="max-w-[120px] truncate">{att.name}</span>
              <button
                type="button"
                onClick={() => removeAttachment(att.id)}
                className="text-slate-400 hover:text-red-400 transition-colors p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex items-end space-x-2">
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*,audio/*"
          multiple
          className="hidden"
        />

        {/* Attach button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Đính kèm ảnh chụp màn hình hoặc file ghi âm"
          className="p-2.5 rounded-xl bg-cyber-dark hover:bg-slate-800 text-slate-400 hover:text-cyber-cyan border border-cyber-border/80 transition-colors shrink-0"
        >
          <Paperclip className="w-4 h-4" />
        </button>

        {/* Text Area */}
        <div className="flex-1 relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Chia sẻ tình huống đáng ngờ của bạn (hoặc dán tin nhắn, đính kèm ảnh)..."
            rows={2}
            className="w-full bg-cyber-dark border border-cyber-border focus:border-cyber-accent rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyber-accent resize-none max-h-32"
          />
        </div>

        {/* Send Button */}
        <button
          type="button"
          onClick={handleSend}
          disabled={(!inputText.trim() && attachments.length === 0) || isLoading}
          className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-lg shadow-blue-500/20 transition-all shrink-0 font-medium"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
        <span>Nhấn <strong>Enter</strong> để gửi, <strong>Shift + Enter</strong> để xuống dòng</span>
        <span className="flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
          <span>Bảo mật Zero-Knowledge</span>
        </span>
      </div>
    </div>
  );
};
