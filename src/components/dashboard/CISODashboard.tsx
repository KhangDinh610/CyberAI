import React, { useState } from 'react';
import { LayoutDashboard, ShieldCheck, ShieldAlert, TrendingUp, Clock, Radio, Activity, AlertTriangle, ChevronRight, BarChart3 } from 'lucide-react';
import { MOCK_CISO_DATA } from '../../utils/mockData';
import { ThreatHeatmap } from './ThreatHeatmap';
import { BroadcastModal } from './BroadcastModal';
import { formatRelativeTime } from '../../utils/formatters';

export const CISODashboard: React.FC = () => {
  const [data, setData] = useState(MOCK_CISO_DATA);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cyber-border/70">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2.5">
            <LayoutDashboard className="w-6 h-6 text-indigo-400" />
            <span>CISO Security Insights & Threat Intelligence</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Báo cáo tổng quan xu hướng các chiến dịch tấn công giả mạo nhắm vào doanh nghiệp theo thời gian thực (Dữ liệu tổng hợp ẩn danh).
          </p>
        </div>

        <button
          onClick={() => setShowBroadcastModal(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-red-500/20 transition-all shrink-0 self-start sm:self-auto"
        >
          <Radio className="w-4 h-4 animate-pulse" />
          <span>Phát lệnh Cảnh báo Toàn Doanh nghiệp</span>
        </button>
      </div>

      {/* KPI Stats 4 Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-cyber-card border border-cyber-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Tổng vụ đã phân tích</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black font-mono text-white">
              {data.stats.totalIncidentsScanned.toLocaleString('vi-VN')}
            </span>
            <span className="text-[11px] text-emerald-400 block mt-0.5">
              ↑ 18.2% so với tháng trước
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-cyber-card border border-cyber-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Tấn công đã ngăn chặn</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black font-mono text-emerald-400">
              {data.stats.threatsBlocked.toLocaleString('vi-VN')}
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              Tỷ lệ bảo vệ thành công: <strong>{data.stats.preventionSuccessRate}%</strong>
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-cyber-card border border-cyber-border flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Thời gian phản ứng (MTTR)</span>
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black font-mono text-cyan-300">
              {data.stats.avgResponseMinutes} <span className="text-xs font-normal text-slate-400">phút</span>
            </span>
            <span className="text-[11px] text-cyan-400 block mt-0.5">
              Tự động hóa qua Gemini Copilot
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-cyber-card border border-red-500/30 flex flex-col justify-between bg-red-950/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-red-300">Chiến dịch rủi ro cao</span>
            <div className="p-1.5 rounded-lg bg-red-500/20 text-red-400 animate-pulse">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black font-mono text-red-400">
              {data.stats.highRiskAlertsActive} <span className="text-xs font-normal text-slate-400">chiến dịch</span>
            </span>
            <span className="text-[11px] text-red-300/80 block mt-0.5">
              Đang nhắm vào Kế toán & Ban TGĐ
            </span>
          </div>
        </div>
      </div>

      {/* Threat Heatmap */}
      <ThreatHeatmap departmentRisks={data.departmentRisks} />

      {/* Grid: Left is Attack Vectors, Right is Live Threat Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Attack Vectors Ranking (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-cyber-card border border-cyber-border space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyber-border/70">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Xếp hạng Hình thức Tấn công (Attack Vectors)</h3>
            </div>
          </div>

          <div className="space-y-3">
            {data.attackVectors.map((vector) => (
              <div key={vector.id} className="p-3.5 rounded-xl bg-cyber-dark border border-cyber-border flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-slate-200">
                      {vector.name}
                    </span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                      vector.riskLevel === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {vector.riskLevel}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Mục tiêu chính: <strong className="text-slate-300">{vector.primaryTarget}</strong>
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-mono font-bold text-sm text-white block">
                    {vector.count}
                  </span>
                  <span className={`text-[10px] font-mono ${vector.trendPercentage >= 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {vector.trendPercentage >= 0 ? `+${vector.trendPercentage}%` : `${vector.trendPercentage}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Intercepted Threat Feed (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-cyber-card border border-cyber-border space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyber-border/70">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
              <h3 className="text-sm font-bold text-white">Nhật Ký Cảnh Báo Sớm Thời Gian Thực (Threat Feed)</h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
              Live Feed
            </span>
          </div>

          <div className="space-y-3">
            {data.recentThreatFeed.map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-cyber-dark border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200 line-clamp-1">{item.title}</span>
                  <span className="text-[10px] text-slate-500 shrink-0 ml-2 font-mono">
                    {formatRelativeTime(item.timestamp)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {item.iocs.domain && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                      URL: {item.iocs.domain}
                    </span>
                  )}
                  {item.iocs.bankAccount && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                      STK: {item.iocs.bankAccount}
                    </span>
                  )}
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 ml-auto">
                    {item.status === 'intercepted' ? 'Đã chặn' : item.status === 'mitigated' ? 'Đã xử lý' : 'Đang điều tra'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Broadcast Modal Dialog */}
      {showBroadcastModal && (
        <BroadcastModal onClose={() => setShowBroadcastModal(false)} />
      )}
    </div>
  );
};
