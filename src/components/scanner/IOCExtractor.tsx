import React, { useState } from 'react';
import { Phone, CreditCard, Globe, Building, Copy, Check, ShieldAlert, FileSearch } from 'lucide-react';
import { ExtractedIOCs } from '../../types/scan';

interface IOCExtractorProps {
  iocs: ExtractedIOCs;
}

export const IOCExtractor: React.FC<IOCExtractorProps> = ({ iocs }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const hasAnyIOC = 
    (iocs.phoneNumbers && iocs.phoneNumbers.length > 0) ||
    (iocs.bankAccounts && iocs.bankAccounts.length > 0) ||
    (iocs.urls && iocs.urls.length > 0) ||
    (iocs.impersonatedEntities && iocs.impersonatedEntities.length > 0);

  if (!hasAnyIOC) {
    return (
      <div className="p-4 rounded-xl bg-cyber-card border border-cyber-border text-center text-xs text-slate-400">
        Không phát hiện dấu vết kỹ thuật số (IOCs) cụ thể trong bằng chứng này.
      </div>
    );
  }

  return (
    <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-cyber-border/70">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <FileSearch className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Dấu hiệu Bị xâm nhập (IOCs Extracted)</h4>
            <p className="text-[11px] text-slate-400">Trích xuất tự động qua phân tích quang học & ngôn ngữ</p>
          </div>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800 font-mono">
          A05 Format Ready
        </span>
      </div>

      <div className="space-y-4">
        {/* Bank Accounts */}
        {iocs.bankAccounts && iocs.bankAccounts.length > 0 && (
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
              <CreditCard className="w-3.5 h-3.5 text-amber-400" />
              <span>Số tài khoản Ngân hàng thụ hưởng:</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {iocs.bankAccounts.map((acc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-cyber-dark border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-sm text-amber-300">
                        {acc.accountNumber}
                      </span>
                      {acc.isKnownBlacklist && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-400 border border-red-500/40 font-bold">
                          BLACKLIST A05
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {acc.bankName} {acc.accountHolder ? `• ${acc.accountHolder}` : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(acc.accountNumber, `bank_${idx}`)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title="Sao chép số tài khoản"
                  >
                    {copiedKey === `bank_${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suspect Phone Numbers */}
        {iocs.phoneNumbers && iocs.phoneNumbers.length > 0 && (
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-red-400" />
              <span>Số điện thoại kẻ gian sử dụng:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {iocs.phoneNumbers.map((phone, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-cyber-dark border border-red-500/30 flex items-center space-x-2">
                  <span className="font-mono font-bold text-xs text-red-300">{phone}</span>
                  <button
                    onClick={() => copyToClipboard(phone, `phone_${idx}`)}
                    className="text-slate-400 hover:text-white transition-colors p-0.5"
                    title="Sao chép số điện thoại"
                  >
                    {copiedKey === `phone_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Phishing URLs & Domains */}
        {iocs.urls && iocs.urls.length > 0 && (
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>Tên miền / URL Lừa đảo (Phishing Links):</span>
            </span>
            <div className="space-y-2">
              {iocs.urls.map((urlItem, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-cyber-dark border border-cyan-500/30 flex items-center justify-between">
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-cyan-300 truncate">
                        {urlItem.domain}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-950 text-red-400 border border-red-800">
                        ĐỘC HẠI
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5 font-mono">
                      {urlItem.fullUrl}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(urlItem.fullUrl || urlItem.domain, `url_${idx}`)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
                    title="Sao chép URL"
                  >
                    {copiedKey === `url_${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Impersonated Entities */}
        {iocs.impersonatedEntities && iocs.impersonatedEntities.length > 0 && (
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
              <Building className="w-3.5 h-3.5 text-purple-400" />
              <span>Cơ quan / Tổ chức bị mạo danh:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {iocs.impersonatedEntities.map((entity, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-purple-950/40 border border-purple-800/50 text-purple-300 text-xs font-medium">
                  {entity}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
