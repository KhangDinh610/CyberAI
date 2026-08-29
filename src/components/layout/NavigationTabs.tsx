import React from 'react';
import { MessageSquare, ScanLine, ShieldAlert, Gamepad2, LayoutDashboard } from 'lucide-react';

interface NavigationTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: 'chat',
      label: 'Trợ lý Trấn an',
      badge: 'AI 24/7',
      icon: MessageSquare,
      color: 'text-blue-400',
      activeBg: 'bg-blue-500/15 border-blue-500/40 text-blue-300'
    },
    {
      id: 'scanner',
      label: 'Quét Bằng chứng',
      badge: 'Multimodal',
      icon: ScanLine,
      color: 'text-cyan-400',
      activeBg: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
    },
    {
      id: 'emergency',
      label: 'Sổ tay Khẩn cấp',
      badge: 'Hotline 24/7',
      icon: ShieldAlert,
      color: 'text-red-400',
      activeBg: 'bg-red-500/15 border-red-500/40 text-red-300'
    },
    {
      id: 'simulation',
      label: 'ThreatQuest Thử thách',
      badge: 'Mini-Game',
      icon: Gamepad2,
      color: 'text-amber-400',
      activeBg: 'bg-amber-500/15 border-amber-500/40 text-amber-300'
    },
    {
      id: 'dashboard',
      label: 'CISO Dashboard',
      badge: 'Doanh nghiệp',
      icon: LayoutDashboard,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-cyber-border/60">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                isActive
                  ? `${tab.activeBg} shadow-lg shadow-black/40`
                  : 'bg-cyber-card/60 border-cyber-border text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? tab.color : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                  isActive ? 'bg-white/10 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
