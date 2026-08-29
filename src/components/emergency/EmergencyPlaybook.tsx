import React, { useState, useEffect } from 'react';
import { ShieldAlert, ListChecks, PhoneCall, FileText } from 'lucide-react';
import { EmergencyChecklist } from './EmergencyChecklist';
import { BankHotlineDirectory } from './BankHotlineDirectory';
import { ReportGenerator } from './ReportGenerator';
import { ForensicScanResult } from '../../types/scan';

interface EmergencyPlaybookProps {
  initialSubTab?: 'checklist' | 'directory' | 'report';
  transferredScanData?: ForensicScanResult | null;
}

export const EmergencyPlaybook: React.FC<EmergencyPlaybookProps> = ({
  initialSubTab = 'checklist',
  transferredScanData
}) => {
  const [subTab, setSubTab] = useState<'checklist' | 'directory' | 'report'>(initialSubTab);

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-red-950/60 via-cyber-card to-cyber-card border border-red-500/40 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-red-600/20 border border-red-500/50 text-red-400 shrink-0 animate-pulse">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-wide flex items-center space-x-2">
                <span>Sổ tay Ứng phó Khẩn cấp 1-Click (Emergency Playbook)</span>
              </h2>
              <p className="text-xs text-red-200/80 mt-1 max-w-2xl">
                Quy trình ứng cứu trong <strong>5 Phút Giờ Vàng</strong> khi bạn vừa bị lừa chuyển tiền, lộ OTP hoặc cài mã độc APK. Hành động càng nhanh, khả năng phong tỏa và thu hồi tài sản càng cao!
              </p>
            </div>
          </div>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex items-center space-x-2 mt-6 pt-4 border-t border-red-900/40 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSubTab('checklist')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              subTab === 'checklist'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-cyber-dark/80 border border-cyber-border text-slate-300 hover:text-white'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>1. Checklist Giờ Vàng (5 Phút Đầu)</span>
          </button>

          <button
            onClick={() => setSubTab('directory')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              subTab === 'directory'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-cyber-dark/80 border border-cyber-border text-slate-300 hover:text-white'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>2. Danh bạ Hotline 25+ Ngân Hàng & A05</span>
          </button>

          <button
            onClick={() => setSubTab('report')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              subTab === 'report'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-cyber-dark/80 border border-cyber-border text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>3. Tạo Đơn Tố Giác Tội Phạm A05</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab View Rendering */}
      <div>
        {subTab === 'checklist' && <EmergencyChecklist />}
        {subTab === 'directory' && <BankHotlineDirectory />}
        {subTab === 'report' && <ReportGenerator initialScanData={transferredScanData} />}
      </div>
    </div>
  );
};
