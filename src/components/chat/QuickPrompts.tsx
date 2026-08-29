import React from 'react';
import { ShieldAlert, Building2, SmartphoneNfc, DownloadCloud, Users } from 'lucide-react';
import { QUICK_PROMPTS } from '../../utils/mockData';
import { QuickPrompt } from '../../types/chat';

interface QuickPromptsProps {
  onSelectPrompt: (promptText: string) => void;
}

export const QuickPrompts: React.FC<QuickPromptsProps> = ({ onSelectPrompt }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case 'Building2': return <Building2 className="w-4 h-4 text-blue-400" />;
      case 'SmartphoneNfc': return <SmartphoneNfc className="w-4 h-4 text-yellow-400" />;
      case 'DownloadCloud': return <DownloadCloud className="w-4 h-4 text-purple-400" />;
      case 'Users': return <Users className="w-4 h-4 text-emerald-400" />;
      default: return <ShieldAlert className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="w-full">
      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
        <span>Gợi ý các tình huống lừa đảo thường gặp:</span>
        <span className="text-[10px] text-cyber-cyan">Bấm để nhận tư vấn ngay</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {QUICK_PROMPTS.map((item: QuickPrompt) => (
          <button
            key={item.id}
            onClick={() => onSelectPrompt(item.prompt)}
            className="flex items-start space-x-3 p-3 rounded-xl bg-cyber-card/70 border border-cyber-border hover:border-cyber-accent hover:bg-cyber-cardHover text-left transition-all group"
          >
            <div className="p-2 rounded-lg bg-cyber-dark border border-cyber-border/70 group-hover:border-blue-500/40 shrink-0">
              {getIcon(item.icon)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <h4 className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                  {item.title}
                </h4>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0 font-mono">
                  {item.badge}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 group-hover:text-slate-300">
                {item.prompt}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
