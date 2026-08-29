import React from 'react';
import { Brain, AlertCircle, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { PsychologicalTactic } from '../../types/chat';
import { ForensicEvidencePoint } from '../../types/scan';
import { MarkdownRenderer } from '../common/MarkdownRenderer';

interface PsychologicalAnalysisProps {
  tactics: PsychologicalTactic[];
  evidencePoints: ForensicEvidencePoint[];
  summary: string;
  technicalDetails: string;
}

export const PsychologicalAnalysis: React.FC<PsychologicalAnalysisProps> = ({
  tactics,
  evidencePoints,
  summary,
  technicalDetails
}) => {
  return (
    <div className="space-y-4">
      {/* Overview & Summary Card */}
      <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border">
        <div className="flex items-center space-x-2 mb-3">
          <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <Brain className="w-4 h-4 text-blue-400" />
          </div>
          <h4 className="text-sm font-bold text-white">Kết luận Giám định & Phân tích Hành vi</h4>
        </div>
        <div className="text-sm text-slate-200 leading-relaxed font-sans">
          <MarkdownRenderer content={summary} />
        </div>

        {technicalDetails && (
          <div className="mt-3 p-3 rounded-xl bg-cyber-dark/80 border border-slate-700/60 text-xs text-slate-300 font-sans leading-relaxed">
            <strong className="text-cyan-400 block mb-1">Chi tiết kỹ thuật giám định:</strong>
            <MarkdownRenderer content={technicalDetails} />
          </div>
        )}
      </div>

      {/* Psychological Traps */}
      {tactics && tactics.length > 0 && (
        <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border">
          <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Thủ đoạn Thao túng Tâm lý Nạn nhân (Social Engineering)</span>
          </h4>
          <div className="space-y-3">
            {tactics.map((tactic, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-cyber-dark border border-slate-700/70">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-amber-300">
                    {tactic.label}
                  </span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-800">
                    Mức độ: {tactic.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {tactic.description}
                </p>
                {tactic.evidenceSnippet && (
                  <div className="mt-2 text-[11px] p-2 bg-slate-900/90 rounded-lg border-l-2 border-amber-400 text-slate-400 font-mono italic">
                    {tactic.evidenceSnippet}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Forensic Evidence Points */}
      {evidencePoints && evidencePoints.length > 0 && (
        <div className="p-5 rounded-2xl bg-cyber-card border border-cyber-border">
          <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-cyan-400" />
            <span>Dấu vết Bất thường Kỹ thuật số (Forensic Anomalies)</span>
          </h4>
          <div className="space-y-2">
            {evidencePoints.map((point) => (
              <div key={point.id} className="p-3 rounded-xl bg-cyber-dark border border-slate-800 flex items-start space-x-3">
                <div className="p-1 rounded bg-red-500/10 text-red-400 mt-0.5 shrink-0">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">{point.title}</h5>
                  <p className="text-xs text-slate-400 mt-0.5">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
