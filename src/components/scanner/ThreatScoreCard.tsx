import React from 'react';
import { ShieldAlert, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import { getThreatLevelBadge } from '../../utils/formatters';

interface ThreatScoreCardProps {
  score: number; // 0 - 100
  threatLevel: string;
  fraudType: string;
  fraudTypeLabel: string;
}

export const ThreatScoreCard: React.FC<ThreatScoreCardProps> = ({
  score,
  threatLevel,
  fraudType,
  fraudTypeLabel
}) => {
  const badge = getThreatLevelBadge(threatLevel);

  // Dynamic color for gauge
  const getGaugeColor = (val: number) => {
    if (val >= 80) return 'stroke-red-500 text-red-500';
    if (val >= 60) return 'stroke-orange-500 text-orange-500';
    if (val >= 35) return 'stroke-yellow-500 text-yellow-500';
    return 'stroke-emerald-500 text-emerald-500';
  };

  const circumference = 2 * Math.PI * 45; // r = 45
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`p-5 rounded-2xl bg-cyber-card border ${badge.border} ${badge.glow} transition-all`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Score Gauge */}
        <div className="flex items-center space-x-5">
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                className={`${getGaugeColor(score)} transition-all duration-1000 ease-out`}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black font-mono tracking-tighter text-white">
                {score}%
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
                Độ nguy hiểm
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className={`px-2.5 py-1 rounded-md text-xs font-bold font-mono uppercase tracking-wider border ${badge.bg} ${badge.text} ${badge.border}`}>
                {badge.label}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-2 leading-snug">
              {fraudType}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {fraudTypeLabel}
            </p>
          </div>
        </div>

        {/* Right: Quick metric indicators */}
        <div className="flex sm:flex-col gap-2 w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-slate-700/60 pt-3 sm:pt-0 sm:pl-6">
          <div className="flex-1 p-2.5 rounded-xl bg-cyber-dark/80 border border-cyber-border text-xs">
            <span className="text-slate-400 text-[11px] block">Khuyến nghị xử lý:</span>
            <span className="font-semibold text-red-400 block mt-0.5">
              {score >= 70 ? 'Khẩn cấp / Cần phong tỏa' : score >= 35 ? 'Cảnh giác cao độ' : 'An toàn'}
            </span>
          </div>
          <div className="flex-1 p-2.5 rounded-xl bg-cyber-dark/80 border border-cyber-border text-xs">
            <span className="text-slate-400 text-[11px] block">Công nghệ giám định:</span>
            <span className="font-semibold text-cyan-400 block mt-0.5 font-mono">
              Gemini Multimodal AI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
