import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, ShieldCheck, Printer, RotateCcw, Share2, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  score: number;
  totalPoints: number;
  onRestart: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  score,
  totalPoints,
  onRestart
}) => {
  const [userName, setUserName] = useState('Chiến sĩ An ninh mạng');

  useEffect(() => {
    // Fire celebratory confetti cannon!
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  const percentage = Math.round((score / totalPoints) * 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-2xl bg-cyber-card border border-cyber-border rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative my-auto animate-in zoom-in-95">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-0.5 mx-auto shadow-xl shadow-amber-500/30">
            <div className="w-full h-full bg-cyber-dark rounded-[14px] flex items-center justify-center">
              <Award className="w-8 h-8 text-amber-400" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-white">
            CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH THỬ THÁCH!
          </h2>
          <p className="text-xs text-slate-300">
            Bạn đã xuất sắc vượt qua các bài kiểm tra nhận diện tội phạm công nghệ cao AI Riser 2026.
          </p>
        </div>

        {/* Certificate Card Preview */}
        <div
          id="printable-certificate"
          className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 via-cyber-dark to-slate-900 border-2 border-amber-400/60 shadow-2xl relative text-center space-y-4"
        >
          {/* Watermark badge */}
          <div className="flex items-center justify-center space-x-2 text-[10px] uppercase font-mono tracking-widest text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            <span>AI Riser Vietnam 2026 • CyberGuard Security Certification</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-amber-300 font-serif tracking-wider uppercase">
            CHỨNG NHẬN CHIẾN SĨ AN NINH SỐ
          </h3>

          <p className="text-xs text-slate-300 font-serif italic">
            Chứng nhận thành tích xuất sắc trong việc phát hiện thủ đoạn Social Engineering & Phòng chống tội phạm mạng cho:
          </p>

          <div className="py-2">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="text-center font-bold text-lg sm:text-xl text-white bg-transparent border-b-2 border-dashed border-amber-400/80 focus:outline-none px-4 py-1 w-full max-w-sm"
              placeholder="Nhập họ và tên của bạn"
            />
            <span className="text-[10px] text-slate-500 block mt-1">
              (Bấm vào tên để chỉnh sửa trước khi in/tải chứng chỉ)
            </span>
          </div>

          <div className="flex items-center justify-center space-x-6 py-2 text-xs border-y border-amber-400/20">
            <div>
              <span className="text-[10px] text-slate-400 block">Tổng điểm đạt được:</span>
              <strong className="text-amber-300 font-mono text-base">{score} / {totalPoints} PTS</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Tỷ lệ chính xác:</span>
              <strong className="text-emerald-400 font-mono text-base">{percentage}%</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Cấp bậc:</span>
              <strong className="text-cyan-300 font-mono text-base">Cyber Defender</strong>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-mono">
            Mã định danh chứng nhận: CG-{Date.now().toString(36).toUpperCase()} • Đồng hành cùng Cục A05
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onRestart}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Chơi lại từ đầu</span>
          </button>
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-xs font-black flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>In / Lưu Chứng Chỉ (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
