import React, { useState, useRef } from 'react';
import { Upload, ScanLine, Image, Mic, Globe, ShieldAlert, ArrowRight, FileText, CheckCircle2, RotateCcw, AlertTriangle, Loader2 } from 'lucide-react';
import { ForensicScanResult, SampleEvidence } from '../../types/scan';
import { ThreatScoreCard } from './ThreatScoreCard';
import { IOCExtractor } from './IOCExtractor';
import { PsychologicalAnalysis } from './PsychologicalAnalysis';
import { SampleEvidenceGallery } from './SampleEvidenceGallery';
import { analyzeForensicEvidence } from '../../services/gemini';

interface MultimodalScannerProps {
  onTransferToEmergency: (result: ForensicScanResult) => void;
  onTransferToReport: (result: ForensicScanResult) => void;
}

export const MultimodalScanner: React.FC<MultimodalScannerProps> = ({
  onTransferToEmergency,
  onTransferToReport
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ForensicScanResult | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (e) => {
      setFilePreview(e.target?.result as string);
    };
    reader.readAsDataURL(selectedFile);
    setScanResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleStartScan = async () => {
    if (!file && !filePreview && !urlInput.trim()) return;

    setIsScanning(true);
    try {
      let base64Data = filePreview || '';
      let mimeType = file?.type || 'image/png';
      let fileName = file?.name || 'evidence_scan.png';

      if (urlInput.trim() && !filePreview) {
        // Xử lý quét URL
        base64Data = '';
        fileName = urlInput.trim();
        mimeType = 'text/plain';
      }

      const result = await analyzeForensicEvidence(
        base64Data,
        mimeType,
        fileName,
        urlInput ? `URL: ${urlInput}` : ''
      );

      setScanResult(result);
    } catch (err) {
      alert('Có lỗi trong quá trình giám định. Vui lòng thử lại.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectSample = async (sample: SampleEvidence) => {
    setFile(null);
    setFilePreview(null);
    setIsScanning(true);
    // Giả lập quét mượt mà
    setTimeout(() => {
      setScanResult({
        ...sample.mockResult,
        id: `scan_${Date.now()}`,
        analyzedAt: new Date().toISOString()
      });
      setIsScanning(false);
    }, 1200);
  };

  const handleReset = () => {
    setFile(null);
    setFilePreview(null);
    setScanResult(null);
    setUrlInput('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-cyber-border/70">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2.5">
            <ScanLine className="w-6 h-6 text-cyan-400" />
            <span>Phân tích Pháp y Đa phương thức (Multimodal Forensic Studio)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Tải lên ảnh chụp màn hình tin nhắn, hóa đơn, lệnh bắt giả hoặc file ghi âm cuộc gọi để bóc tách IOCs và đo lường độ đe dọa.
          </p>
        </div>
        {scanResult && (
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium self-start sm:self-auto transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Quét bằng chứng khác</span>
          </button>
        )}
      </div>

      {/* Sample Evidence Gallery (Visible if no result yet) */}
      {!scanResult && !isScanning && (
        <SampleEvidenceGallery onSelectSample={handleSelectSample} disabled={isScanning} />
      )}

      {/* Upload Zone & Scan trigger (Visible if no result) */}
      {!scanResult && (
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
              isDragging
                ? 'border-cyan-400 bg-cyan-950/20'
                : filePreview
                ? 'border-emerald-500/50 bg-emerald-950/10'
                : 'border-cyber-border hover:border-slate-600 bg-cyber-card/60'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
              accept="image/*,audio/*"
              className="hidden"
            />

            {filePreview ? (
              <div className="space-y-4">
                {file?.type.startsWith('audio/') ? (
                  <div className="p-6 bg-slate-900/80 rounded-xl inline-block border border-slate-700">
                    <Mic className="w-10 h-10 text-cyan-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">{file.name}</p>
                    <p className="text-xs text-slate-400 mt-1">File ghi âm cuộc gọi đáng ngờ ({Math.round(file.size / 1024)} KB)</p>
                  </div>
                ) : (
                  <div className="relative inline-block max-w-sm rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
                    <img src={filePreview} alt="Evidence Preview" className="max-h-64 object-contain mx-auto" />
                    <div className="p-2 bg-slate-900/90 text-xs text-slate-300">
                      {file?.name || 'Ảnh bằng chứng'}
                    </div>
                  </div>
                )}
                <div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-cyan-400 hover:underline mr-4"
                  >
                    Chọn file khác
                  </button>
                  <button
                    onClick={handleReset}
                    className="text-xs text-red-400 hover:underline"
                  >
                    Xóa file
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 py-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
                  <Upload className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-white">
                  Kéo thả ảnh chứng cứ hoặc file ghi âm vào đây
                </h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Hỗ trợ định dạng: PNG, JPG, JPEG, WEBP, MP3, WAV, M4A (Ảnh chụp màn hình SMS, Zalo, lệnh bắt giả, sao kê).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-600 transition-colors shadow-md"
                  >
                    Duyệt tập tin từ máy tính
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Or Enter URL */}
          <div className="p-4 rounded-xl bg-cyber-card border border-cyber-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300 shrink-0">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Hoặc dán đường link nghi vấn:</span>
            </div>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://vcb-digibank-security.vip/login..."
              className="flex-1 bg-cyber-dark border border-cyber-border focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
            />
          </div>

          {/* Scan Action Button */}
          {(filePreview || urlInput.trim()) && (
            <button
              onClick={handleStartScan}
              disabled={isScanning}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-cyan-500/20 flex items-center justify-center space-x-2 transition-all"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Đang phân tích bằng chứng qua Gemini Multimodal AI...</span>
                </>
              ) : (
                <>
                  <ScanLine className="w-5 h-5" />
                  <span>Bắt đầu Giám định & Bóc tách Dấu vết</span>
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Scanning State Animation */}
      {isScanning && (
        <div className="p-12 rounded-2xl bg-cyber-card border border-cyan-500/40 text-center space-y-4 animate-pulse">
          <div className="w-16 h-16 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin mx-auto"></div>
          <h3 className="text-base font-bold text-white">CyberGuard đang giám định pháp y số...</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Đang bóc tách số tài khoản ngân hàng, số điện thoại, phân tích quang học con dấu và kiểm tra cơ sở dữ liệu A05.
          </p>
        </div>
      )}

      {/* Scan Results Display */}
      {scanResult && !isScanning && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Top Threat Score */}
          <ThreatScoreCard
            score={scanResult.threatScore}
            threatLevel={scanResult.threatLevel}
            fraudType={scanResult.fraudType}
            fraudTypeLabel={scanResult.fraudTypeLabel}
          />

          {/* Grid Layout: Left is Details & Tactics, Right is IOCs & Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Psychological & Evidence Breakdown */}
              <PsychologicalAnalysis
                tactics={scanResult.psychologicalTactics}
                evidencePoints={scanResult.evidencePoints}
                summary={scanResult.summary}
                technicalDetails={scanResult.technicalDetails}
              />
            </div>

            <div className="space-y-6">
              {/* IOCs Extractor Card */}
              <IOCExtractor iocs={scanResult.iocs} />

              {/* Action Plan & 1-Click Panic Handlers */}
              <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span>Kế hoạch Xử lý Khuyến nghị:</span>
                </h4>

                <div className="space-y-2.5">
                  {scanResult.actionPlan.map((action) => (
                    <div key={action.step} className="p-3 rounded-xl bg-cyber-dark border border-slate-700/60 text-xs">
                      <div className="flex items-center space-x-1.5 font-bold text-slate-200">
                        <span className="w-4 h-4 rounded-full bg-blue-500/20 text-cyan-300 flex items-center justify-center text-[10px] shrink-0 font-mono">
                          {action.step}
                        </span>
                        <span>{action.title}</span>
                      </div>
                      <p className="text-slate-400 mt-1 pl-5">{action.instruction}</p>
                    </div>
                  ))}
                </div>

                {/* 1-Click Buttons */}
                <div className="pt-2 space-y-2">
                  <button
                    onClick={() => onTransferToEmergency(scanResult)}
                    className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-red-500/20 flex items-center justify-center space-x-2 transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Xử lý Khẩn cấp (Gọi Hotline Ngân hàng)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onTransferToReport(scanResult)}
                    className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-800/40 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>Tạo Đơn Tố Giác Tội Phạm Gửi A05</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
