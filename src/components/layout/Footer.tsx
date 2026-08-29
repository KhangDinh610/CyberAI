import React from 'react';
import { Shield, PhoneCall, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-cyber-border bg-cyber-dark/80 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-cyber-cyan" />
            <span className="font-bold text-slate-200 text-sm tracking-wide">
              CyberGuard AI Copilot – AI Riser Vietnam 2026
            </span>
          </div>
          <p className="text-xs text-cyber-muted mt-1 max-w-md">
            Trợ lý phòng chống lừa đảo trực tuyến & an toàn thông tin doanh nghiệp. Xây dựng trên nền tảng Google Gemini & Google Cloud Run.
          </p>
        </div>

        {/* Emergency Authority Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <a
            href="tel:0692348560"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-300 hover:text-red-200 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-400" />
            <span>Hotline A05: <strong>069.234.8560</strong></span>
          </a>
          <a
            href="https://khonggianmang.vn"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-950/40 border border-blue-800/40 text-blue-300 hover:text-blue-200 transition-colors"
          >
            <span>Cổng Không Gian Mạng QG</span>
            <ExternalLink className="w-3 h-3 text-blue-400" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-cyber-border/40 mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
        <p>© 2026 CyberGuard Copilot. Bảo mật Zero-Knowledge (Client-side Privacy).</p>
        <p className="flex items-center space-x-1 mt-2 sm:mt-0">
          <span>Phát triển cho cộng đồng an ninh mạng Việt Nam với</span>
          <Heart className="w-3.5 h-3.5 text-red-500 inline fill-red-500" />
        </p>
      </div>
    </footer>
  );
};
