import React, { useState } from 'react';
import { Shield, User, Volume2, VolumeX, ShieldAlert, ArrowRight, FileText } from 'lucide-react';
import { ChatMessage } from '../../types/chat';
import { PsychologicalBadges } from './PsychologicalBadges';
import { MarkdownRenderer } from '../common/MarkdownRenderer';
import { getThreatLevelBadge, formatRelativeTime } from '../../utils/formatters';

interface MessageBubbleProps {
  message: ChatMessage;
  onNavigateToEmergency?: () => void;
  onNavigateToScanner?: () => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onNavigateToEmergency,
  onNavigateToScanner
}) => {
  const isUser = message.sender === 'user';
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt không hỗ trợ phát âm thanh SpeechSynthesis');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean markdown formatting for clean audio TTS
    const cleanText = message.content
      .replace(/[*#_`~\[\]\(\)]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.95; // Soothing and calm rate
    utterance.pitch = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const threatBadge = message.threatLevel ? getThreatLevelBadge(message.threatLevel) : null;

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} my-3`}>
      <div className={`flex max-w-3xl items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
          isUser 
            ? 'bg-blue-600 text-white' 
            : 'bg-gradient-to-tr from-cyan-600 to-blue-600 text-white border border-cyan-400/30'
        }`}>
          {isUser ? <User className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
        </div>

        {/* Bubble Content */}
        <div className={`rounded-2xl p-4 sm:p-5 shadow-xl ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-none'
            : 'bg-cyber-card border border-cyber-border text-slate-100 rounded-tl-none'
        }`}>
          {/* Header info */}
          <div className="flex items-center justify-between gap-3 mb-2 pb-1.5 border-b border-white/10 text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-bold">
                {isUser ? 'Bạn' : 'CyberGuard AI Copilot'}
              </span>
              {threatBadge && !isUser && (
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-semibold ${threatBadge.bg} ${threatBadge.text} border ${threatBadge.border}`}>
                  {threatBadge.label}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-slate-400">
              <span>{formatRelativeTime(message.timestamp)}</span>
              {!isUser && (
                <button
                  onClick={handleSpeak}
                  title={isSpeaking ? 'Dừng đọc' : 'Đọc lời trấn an'}
                  className={`p-1 rounded hover:bg-slate-700/60 transition-colors ${isSpeaking ? 'text-cyber-cyan animate-pulse' : 'text-slate-400 hover:text-white'}`}
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          </div>

          {/* Attachments Preview */}
          {message.attachments && message.attachments.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {message.attachments.map((att) => (
                <div key={att.id} className="relative rounded-lg overflow-hidden border border-white/20 max-w-xs">
                  {att.type === 'image' ? (
                    <img src={att.dataUrl} alt={att.name} className="max-h-48 object-cover rounded-lg" />
                  ) : (
                    <div className="p-3 bg-slate-900/80 flex items-center space-x-2 text-xs">
                      <FileText className="w-4 h-4 text-blue-400" />
                      <span className="truncate max-w-[150px]">{att.name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Main Message Text (Rendered Markdown) */}
          <div className="text-sm leading-relaxed font-sans">
            <MarkdownRenderer content={message.content} isUserMessage={isUser} />
          </div>

          {/* Psychological Badges */}
          {!isUser && message.tactics && message.tactics.length > 0 && (
            <PsychologicalBadges tactics={message.tactics} />
          )}

          {/* Suggested Emergency Action Callouts */}
          {!isUser && (message.threatLevel === 'critical' || message.threatLevel === 'dangerous') && onNavigateToEmergency && (
            <div className="mt-4 pt-3 border-t border-red-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 bg-red-950/20 p-3 rounded-xl border border-red-900/40">
              <div className="flex items-center space-x-2 text-xs text-red-300">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>Cần xử lý khẩn cấp trong 5 phút đầu?</span>
              </div>
              <button
                onClick={onNavigateToEmergency}
                className="flex items-center justify-center space-x-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-semibold shadow-md transition-all shrink-0"
              >
                <span>Mở Sổ tay Khẩn cấp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

