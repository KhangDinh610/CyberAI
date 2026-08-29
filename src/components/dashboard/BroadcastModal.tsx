import React, { useState } from 'react';
import { Radio, AlertTriangle, Copy, Check, Send, X, ShieldAlert } from 'lucide-react';

interface BroadcastModalProps {
  onClose: () => void;
}

export const BroadcastModal: React.FC<BroadcastModalProps> = ({ onClose }) => {
  const [title, setTitle] = useState('[CẢNH BÁO KHẨN] Chiến dịch lừa đảo mạo danh Lãnh đạo (BEC) & SMS Brandname giả');
  const [departments, setDepartments] = useState(['Kế toán & Tài chính', 'Toàn thể Cán bộ Nhân viên']);
  const [copied, setCopied] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const advisoryBody = `Kính gửi: Toàn thể Cán bộ Nhân viên Công ty,

Phòng An ninh Thông tin (CISO Office) phát lệnh cảnh báo khẩn cấp về chiến dịch tấn công giả mạo đang diễn ra:

1. THỦ ĐOẠN:
- Kẻ gian mạo danh Ban Giám Đốc nhắn tin Telegram/Email chỉ đạo giải ngân hợp đồng gấp.
- Tin nhắn SMS Brandname giả mạo ngân hàng thông báo tài khoản bị khóa kèm link độc hại (.vip, .cc).

2. YÊU CẦU TUÂN THỦ NGAY:
- Tuyệt đối KHÔNG thực hiện lệnh chuyển tiền bất thường qua tin nhắn/email khi chưa xác thực qua kênh thứ hai (Dual-Channel Call).
- Tuyệt đối KHÔNG bấm vào link trong tin nhắn SMS Brandname hoặc tải app .APK ngoài CH Play / App Store.
- Khi phát hiện nghi vấn, sử dụng ngay CyberGuard AI Copilot để quét bằng chứng và báo về CISO Team.

Trân trọng,
CISO & Security Incident Response Team`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${title}\n\n${advisoryBody}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleBroadcast = () => {
    setIsSent(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-xl bg-cyber-card border border-red-500/50 rounded-2xl p-6 shadow-2xl space-y-5 relative">
        <div className="flex items-center justify-between pb-3 border-b border-slate-700">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Phát Lệnh Cảnh Báo Toàn Doanh Nghiệp</h3>
              <p className="text-xs text-slate-400">Gửi thông báo an ninh tức thì qua Email & Chat nội bộ</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Tiêu đề cảnh báo:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-cyber-dark border border-cyber-border focus:border-red-500 rounded-xl px-3 py-2 text-white font-medium focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Nội dung thông điệp khuyến cáo:</label>
            <textarea
              rows={8}
              readOnly
              value={advisoryBody}
              className="w-full bg-cyber-dark border border-cyber-border rounded-xl p-3 text-slate-200 font-mono text-[11px] leading-relaxed resize-none focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>Sao chép bản tin</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800"
            >
              Hủy
            </button>
            <button
              onClick={handleBroadcast}
              className="flex items-center space-x-1.5 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-500/20 transition-all"
            >
              {isSent ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Đã phát lệnh thành công!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Phát lệnh ngay</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
