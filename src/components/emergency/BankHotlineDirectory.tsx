import React, { useState } from 'react';
import { PhoneCall, Search, Copy, Check, ExternalLink, ShieldCheck, Building } from 'lucide-react';
import { VIETNAM_BANKS_DIRECTORY, OFFICIAL_AUTHORITIES } from '../../services/securityKnowledge';
import { BankHotline } from '../../types/emergency';

export const BankHotlineDirectory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredBanks = VIETNAM_BANKS_DIRECTORY.filter(b => 
    b.bankName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.bankCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.hotline.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      {/* Official Authorities Banner */}
      <div>
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Hotline Cơ quan Chức năng & Tiếp nhận Tố giác Tội phạm:</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {OFFICIAL_AUTHORITIES.map((auth) => (
            <div key={auth.id} className="p-4 rounded-xl bg-cyber-card border border-cyber-border flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-cyan-300 border border-blue-800">
                    {auth.badge}
                  </span>
                  <a
                    href={auth.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-slate-400 hover:text-cyan-400 flex items-center space-x-1"
                  >
                    <span>Cổng tiếp nhận</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <h4 className="text-xs font-bold text-white mt-1">
                  {auth.name}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  {auth.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Đường dây nóng 24/7:</span>
                  <span className="text-sm font-black text-red-400 font-mono tracking-wide">
                    {auth.hotline}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(auth.hotline, auth.id)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    title="Sao chép số"
                  >
                    {copiedId === auth.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={`tel:${auth.hotline.replace(/[^0-9]/g, '')}`}
                    className="flex items-center space-x-1.5 px-3 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold shadow-md transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Gọi ngay</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bank Hotlines */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
            <Building className="w-4 h-4 text-amber-400" />
            <span>Hotline Khẩn cấp Phong tỏa Tài khoản Ngân hàng (Việt Nam):</span>
          </h3>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm ngân hàng (VCB, MB, Tech...)"
              className="w-full bg-cyber-card border border-cyber-border focus:border-cyan-400 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredBanks.map((bank: BankHotline) => (
            <div key={bank.id} className="p-4 rounded-xl bg-cyber-card border border-cyber-border hover:border-slate-600 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white">
                    {bank.shortName}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {bank.bankCode}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {bank.bankName}
                </p>
                <div className="mt-2 text-[10px] text-cyan-300/90 bg-cyan-950/30 p-2 rounded-lg border border-cyan-900/40">
                  <strong>Khóa trên App:</strong> {bank.appLockGuide}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Hotline 24/7:</span>
                  <span className="text-sm font-black font-mono text-amber-300 tracking-wide">
                    {bank.hotline}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(bank.hotline, bank.id)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    title="Sao chép số điện thoại"
                  >
                    {copiedId === bank.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={`tel:${bank.hotline.replace(/[^0-9]/g, '')}`}
                    className="flex items-center space-x-1.5 px-3 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg text-xs font-bold shadow-md transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Gọi</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
