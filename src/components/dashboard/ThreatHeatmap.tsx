import React from 'react';
import { Flame, ShieldAlert, AlertTriangle } from 'lucide-react';
import { DepartmentRiskMetric } from '../../types/dashboard';

interface ThreatHeatmapProps {
  departmentRisks: DepartmentRiskMetric[];
}

export const ThreatHeatmap: React.FC<ThreatHeatmapProps> = ({ departmentRisks }) => {
  const getRiskColor = (score: number) => {
    if (score >= 80) return 'bg-red-500/20 border-red-500/50 text-red-300';
    if (score >= 65) return 'bg-orange-500/20 border-orange-500/50 text-orange-300';
    if (score >= 40) return 'bg-amber-500/20 border-amber-500/50 text-amber-300';
    return 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300';
  };

  return (
    <div className="p-6 rounded-2xl bg-cyber-card border border-cyber-border space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-cyber-border/70">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 text-orange-400" />
          <h3 className="text-sm font-bold text-white">Bản đồ Nhiệt Rủi ro Theo Phòng Ban (Threat Heatmap)</h3>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
          Cập nhật thời gian thực
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {departmentRisks.map((dept, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl border ${getRiskColor(dept.riskScore)} transition-all`}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-xs sm:text-sm text-white truncate">
                {dept.department}
              </h4>
              <span className="font-mono font-black text-xs px-2 py-0.5 rounded bg-black/40">
                {dept.riskScore}/100
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-[11px] text-slate-400">Tấn công nhắm tới:</span>
                <span className="font-semibold text-white truncate max-w-[130px]" title={dept.topThreat}>
                  {dept.topThreat}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-[11px] text-slate-400">Số vụ chặn được:</span>
                <span className="font-mono font-bold text-cyan-300">{dept.incidentCount} vụ</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-[11px] text-slate-400">Tỷ lệ hoàn thành đào tạo:</span>
                <span className="font-mono text-emerald-400 font-bold">{dept.trainingCompletionRate}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
