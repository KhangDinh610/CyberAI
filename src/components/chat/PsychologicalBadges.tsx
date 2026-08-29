import React from 'react';
import { AlertTriangle, Clock, ShieldAlert, DollarSign, Users, Lock, Sparkles } from 'lucide-react';
import { PsychologicalTactic } from '../../types/chat';

interface PsychologicalBadgesProps {
  tactics?: PsychologicalTactic[];
}

export const PsychologicalBadges: React.FC<PsychologicalBadgesProps> = ({ tactics }) => {
  if (!tactics || tactics.length === 0) return null;

  const getTacticConfig = (type: string) => {
    switch (type) {
      case 'urgency':
        return {
          icon: Clock,
          label: 'Tạo áp lực thời gian (Urgency)',
          color: 'bg-amber-500/15 border-amber-500/30 text-amber-300'
        };
      case 'intimidation':
        return {
          icon: ShieldAlert,
          label: 'Đe dọa Pháp lý / Hình sự',
          color: 'bg-red-500/15 border-red-500/30 text-red-300'
        };
      case 'greed':
        return {
          icon: DollarSign,
          label: 'Mồi nhử Lợi nhuận cao',
          color: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
        };
      case 'social_proof':
        return {
          icon: Users,
          label: 'Bằng chứng giả / Chim mồi',
          color: 'bg-purple-500/15 border-purple-500/30 text-purple-300'
        };
      case 'authority':
        return {
          icon: AlertTriangle,
          label: 'Mạo danh Cơ quan / Quyền lực',
          color: 'bg-rose-500/15 border-rose-500/30 text-rose-300'
        };
      case 'isolation':
        return {
          icon: Lock,
          label: 'Ép buộc bí mật / Cô lập',
          color: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
        };
      default:
        return {
          icon: Sparkles,
          label: 'Thao túng tâm lý',
          color: 'bg-blue-500/15 border-blue-500/30 text-blue-300'
        };
    }
  };

  return (
    <div className="mt-3 pt-2.5 border-t border-slate-700/50">
      <div className="flex items-center space-x-1.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
        <span>Bẫy thao túng tâm lý phát hiện được:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {tactics.map((tactic, idx) => {
          const config = getTacticConfig(tactic.type);
          const Icon = config.icon;
          return (
            <div
              key={idx}
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${config.color}`}
              title={tactic.description}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tactic.label || config.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
