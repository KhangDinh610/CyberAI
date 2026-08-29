import React, { useState } from 'react';
import { Shield, ShieldAlert, Key, Settings, Sparkles, UserX, CheckCircle2, Lock } from 'lucide-react';
import { getStoredApiKey, setStoredApiKey, getStoredModel, setStoredModel } from '../../services/gemini';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEmergency: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenEmergency }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(getStoredApiKey());
  const [model, setModel] = useState(getStoredModel());
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveSettings = () => {
    setStoredApiKey(apiKey);
    setStoredModel(model);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      setShowSettings(false);
    }, 1200);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyber-border bg-cyber-dark/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('chat')}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 p-[2px] shadow-lg shadow-blue-500/20">
              <div className="w-full h-full bg-cyber-dark rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyber-cyan" />
              </div>
            </div>
            {/* Pulsing online status indicator */}
            <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-white tracking-wide">
                CyberGuard <span className="text-cyber-cyan font-mono text-sm uppercase px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-700/50">AI Copilot</span>
              </span>
            </div>
            <p className="text-[11px] text-cyber-muted hidden sm:block">
              Đồng hành cùng Cục An ninh mạng A05 – Bộ Công An
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Anonymous Zero-Knowledge Indicator */}
          <div 
            title="Chế độ Ẩn danh: Dữ liệu phân tích hoàn toàn trên trình duyệt, không lưu trữ thông tin nhận dạng PII"
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium"
          >
            <UserX className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Chế độ Ẩn danh Zero-Knowledge</span>
            <span className="md:hidden">Ẩn danh</span>
          </div>

          {/* Emergency 1-Click Panic Button */}
          <button
            onClick={onOpenEmergency}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/50 hover:bg-red-500/30 text-red-400 hover:text-red-300 transition-all font-medium text-xs sm:text-sm animate-pulse"
          >
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span className="font-semibold">Cứu hộ Khẩn cấp</span>
          </button>

          {/* Settings / API Key Button */}
          <button
            onClick={() => setShowSettings(true)}
            title="Cấu hình Google Gemini API Key"
            className="p-2 rounded-lg bg-cyber-card border border-cyber-border hover:border-cyber-accent text-slate-300 hover:text-white transition-colors"
          >
            <Key className="w-4 h-4 text-cyber-cyan" />
          </button>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-cyber-card border border-cyber-border rounded-2xl p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-cyber-border/70 mb-5">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/30">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Cấu hình Google Gemini AI</h3>
                  <p className="text-xs text-cyber-muted">Tùy chọn API Key và mô hình xử lý</p>
                </div>
              </div>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                  <span>Gemini API Key (Tùy chọn)</span>
                  <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs text-cyber-cyan hover:underline"
                  >
                    Lấy key miễn phí →
                  </a>
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full bg-cyber-dark border border-cyber-border focus:border-cyber-accent rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyber-accent font-mono"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  💡 Nếu để trống, hệ thống sẽ sử dụng **Engine AI Offline** tích hợp sẵn để demo đầy đủ mọi tính năng.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Mô hình Gemini (Model Selection)
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-cyber-accent rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Khuyến nghị - Phản hồi siêu tốc &lt; 2s)</option>
                  <option value="gemini-2.0-pro-exp">Gemini 2.0 Pro Multimodal (Phân tích pháp y chuyên sâu)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Lý luận an ninh nâng cao)</option>
                </select>
              </div>

              <div className="p-3 bg-blue-950/30 border border-blue-800/40 rounded-xl flex items-start space-x-2.5 text-xs text-blue-300">
                <Lock className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>
                  API Key của bạn chỉ được lưu trữ an toàn trong LocalStorage trình duyệt này và không bao giờ gửi về máy chủ bên thứ ba.
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end space-x-3">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleSaveSettings}
                className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/20 transition-all"
              >
                {isSaved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Đã lưu thành công!</span>
                  </>
                ) : (
                  <span>Lưu cấu hình</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
