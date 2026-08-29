import React, { useState } from 'react';
import { FileText, Printer, Download, Copy, Check, Sparkles, Building, AlertCircle } from 'lucide-react';
import { IncidentReportFormData } from '../../types/emergency';
import { generateA05ReportDocument } from '../../services/securityKnowledge';
import { ForensicScanResult } from '../../types/scan';

interface ReportGeneratorProps {
  initialScanData?: ForensicScanResult | null;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({ initialScanData }) => {
  const [formData, setFormData] = useState<IncidentReportFormData>(() => {
    const primaryBank = initialScanData?.iocs?.bankAccounts?.[0];
    const primaryPhone = initialScanData?.iocs?.phoneNumbers?.[0] || '';
    const primaryUrl = initialScanData?.iocs?.urls?.[0]?.fullUrl || '';

    return {
      victimName: '',
      victimPhone: '',
      victimEmail: '',
      victimCitizenId: '',
      victimAddress: '',
      incidentDateTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
      lossAmountVnd: '',
      fraudType: initialScanData?.fraudType || 'Lừa đảo chiếm đoạt tài sản qua mạng',
      suspectPhone: primaryPhone,
      suspectBankName: primaryBank?.bankName || '',
      suspectBankAccount: primaryBank?.accountNumber || '',
      suspectAccountHolder: primaryBank?.accountHolder || '',
      suspectUrlOrApp: primaryUrl,
      incidentSummary: initialScanData?.summary || '',
      evidenceList: [
        'Ảnh chụp màn hình nội dung tin nhắn lừa đảo và tài khoản mạng xã hội của đối tượng',
        'Sao kê lịch sử giao dịch ngân hàng thể hiện việc chuyển tiền',
        'Báo cáo phân tích kỹ thuật số & bóc tách IOCs từ CyberGuard AI Copilot'
      ]
    };
  });

  const [copied, setCopied] = useState(false);

  const reportText = generateA05ReportDocument(formData);

  const handleCopyText = () => {
    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `Don_To_Giac_Toi_Pham_A05_${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-cyber-border/70">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Trình tạo Đơn Tố giác Tội phạm Mạng Chuẩn Hóa (Bộ Công An / A05)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Tự động điền dấu vết tội phạm (IOCs) vào mẫu đơn pháp lý chuẩn để in và gửi nộp cho Cơ quan Điều tra.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyText}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã sao chép' : 'Sao chép văn bản'}</span>
          </button>
          <button
            onClick={handleDownloadTxt}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải file .TXT</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In Đơn (A4)</span>
          </button>
        </div>
      </div>

      {/* Grid: Left is Input Form, Right is Live Document Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border space-y-3.5">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              1. Thông tin Người Bị Hại
            </h4>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Họ và tên:</label>
              <input
                type="text"
                value={formData.victimName}
                onChange={(e) => setFormData({ ...formData, victimName: e.target.value })}
                placeholder="Nguyễn Văn A"
                className="w-full bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Số điện thoại:</label>
                <input
                  type="text"
                  value={formData.victimPhone}
                  onChange={(e) => setFormData({ ...formData, victimPhone: e.target.value })}
                  placeholder="0912345678"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Số CCCD / CMND:</label>
                <input
                  type="text"
                  value={formData.victimCitizenId}
                  onChange={(e) => setFormData({ ...formData, victimCitizenId: e.target.value })}
                  placeholder="001200001234"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Địa chỉ thường trú / cư trú:</label>
              <input
                type="text"
                value={formData.victimAddress}
                onChange={(e) => setFormData({ ...formData, victimAddress: e.target.value })}
                placeholder="Phường X, Quận Y, TP. Hà Nội / TP.HCM"
                className="w-full bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border space-y-3.5">
            <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider">
              2. Dấu vết Đối tượng Lừa đảo
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Số tiền bị chiếm đoạt:</label>
                <input
                  type="text"
                  value={formData.lossAmountVnd}
                  onChange={(e) => setFormData({ ...formData, lossAmountVnd: e.target.value })}
                  placeholder="Ví dụ: 50.000.000"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-red-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">SĐT đối tượng:</label>
                <input
                  type="text"
                  value={formData.suspectPhone}
                  onChange={(e) => setFormData({ ...formData, suspectPhone: e.target.value })}
                  placeholder="0981234567"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-red-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Tên ngân hàng thụ hưởng:</label>
                <input
                  type="text"
                  value={formData.suspectBankName}
                  onChange={(e) => setFormData({ ...formData, suspectBankName: e.target.value })}
                  placeholder="Techcombank / VCB"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-red-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Số tài khoản thụ hưởng:</label>
                <input
                  type="text"
                  value={formData.suspectBankAccount}
                  onChange={(e) => setFormData({ ...formData, suspectBankAccount: e.target.value })}
                  placeholder="9988776655"
                  className="w-full bg-cyber-dark border border-cyber-border focus:border-red-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Tên chủ tài khoản thụ hưởng:</label>
              <input
                type="text"
                value={formData.suspectAccountHolder}
                onChange={(e) => setFormData({ ...formData, suspectAccountHolder: e.target.value })}
                placeholder="LE THI PHUONG"
                className="w-full bg-cyber-dark border border-cyber-border focus:border-red-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none uppercase font-mono"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Tóm tắt diễn biến vụ việc:</label>
              <textarea
                value={formData.incidentSummary}
                onChange={(e) => setFormData({ ...formData, incidentSummary: e.target.value })}
                rows={3}
                placeholder="Đối tượng tự xưng là cán bộ điều tra gọi điện và yêu cầu chuyển tiền..."
                className="w-full bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Document Preview (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-700">
              <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                📄 Bản xem trước Đơn Trình Báo A4 Chuẩn
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                Hợp lệ về mặt Thể thức
              </span>
            </div>

            {/* Printable A4 Container */}
            <div
              id="printable-a05-report"
              className="bg-white text-black p-6 sm:p-8 rounded-xl font-serif text-xs sm:text-sm leading-relaxed shadow-inner overflow-x-auto whitespace-pre-wrap select-text selection:bg-blue-200"
            >
              {reportText}
            </div>

            {/* Submission Guidance Note */}
            <div className="mt-4 p-3.5 bg-blue-950/40 border border-blue-800/50 rounded-xl flex items-start space-x-2.5 text-xs text-blue-300">
              <AlertCircle className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <div>
                <strong>Hướng dẫn nộp đơn:</strong> In đơn kèm 01 bản photo CCCD, bản sao kê giao dịch ngân hàng và nộp trực tiếp tại <strong>Công an Quận/Huyện</strong> nơi bạn cư trú hoặc gửi chuyển phát nhanh tới <strong>Cục An ninh mạng A05 (47 Phạm Văn Đồng, Hà Nội)</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
