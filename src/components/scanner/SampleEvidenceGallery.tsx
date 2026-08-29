import React from 'react';
import { FileText, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { SAMPLE_EVIDENCE_LIST } from '../../utils/mockData';
import { SampleEvidence } from '../../types/scan';

interface SampleEvidenceGalleryProps {
  onSelectSample: (sample: SampleEvidence) => void;
  disabled?: boolean;
}

export const SampleEvidenceGallery: React.FC<SampleEvidenceGalleryProps> = ({
  onSelectSample,
  disabled
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Thử nghiệm nhanh với Mẫu bằng chứng thực tế:
          </h4>
        </div>
        <span className="text-[11px] text-slate-500 hidden sm:inline">1-Click Giám định tức thì</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SAMPLE_EVIDENCE_LIST.map((sample) => (
          <button
            key={sample.id}
            disabled={disabled}
            onClick={() => onSelectSample(sample)}
            className="p-3.5 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyan-500/50 hover:bg-cyber-cardHover text-left transition-all group disabled:opacity-50 disabled:cursor-not-allowed flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950/60 text-cyan-300 border border-cyan-800/40">
                  {sample.category === 'sms_brandname' ? 'SMS Brandname' : sample.category === 'police_summons' ? 'Lệnh bắt giả' : 'BEC Email'}
                </span>
                <span className="text-[10px] text-red-400 font-bold font-mono">
                  {sample.mockResult.threatScore}% Nguy hiểm
                </span>
              </div>
              <h5 className="text-xs font-bold text-slate-200 group-hover:text-white line-clamp-1">
                {sample.title}
              </h5>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                {sample.description}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs text-cyan-400 font-medium">
              <span>Quét mẫu này</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
