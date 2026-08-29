import React from 'react';
import { Trophy, Flame, Target, Award } from 'lucide-react';

interface ScoreBoardProps {
  score: number;
  streak: number;
  currentIndex: number;
  totalScenarios: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  streak,
  currentIndex,
  totalScenarios
}) => {
  const getRankTitle = (pts: number) => {
    if (pts >= 600) return { title: 'Đại sứ An Ninh Số (Cyber Master)', color: 'text-amber-300' };
    if (pts >= 400) return { title: 'Chiến Sĩ Phòng Thủ (Cyber Guardian)', color: 'text-cyan-300' };
    if (pts >= 200) return { title: 'Vệ Sĩ Tập Sự (Cyber Sentinel)', color: 'text-blue-300' };
    return { title: 'Tân Binh Bảo Mật (Cyber Recruit)', color: 'text-slate-300' };
  };

  const rank = getRankTitle(score);
  const progressPercent = Math.round(((currentIndex) / totalScenarios) * 100);

  return (
    <div className="p-4 rounded-2xl bg-cyber-card border border-cyber-border flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Left: Progress & Question count */}
      <div className="w-full sm:w-1/3">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
          <span className="font-semibold text-slate-200">Tiến độ Thử thách:</span>
          <span className="font-mono font-bold text-cyan-400">
            Tình huống {Math.min(currentIndex + 1, totalScenarios)} / {totalScenarios}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Center: Rank & Badge */}
      <div className="flex items-center space-x-2">
        <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
          <Award className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Cấp bậc Hiện tại:</span>
          <span className={`text-xs font-bold ${rank.color}`}>
            {rank.title}
          </span>
        </div>
      </div>

      {/* Right: Score & Streak */}
      <div className="flex items-center space-x-4">
        {streak > 1 && (
          <div className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold animate-bounce">
            <Flame className="w-4 h-4 fill-orange-400" />
            <span>Streak x{streak}</span>
          </div>
        )}
        <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyber-dark border border-cyan-500/40 shadow-md">
          <Trophy className="w-4 h-4 text-cyan-400" />
          <span className="font-mono font-black text-sm text-white">{score} <span className="text-xs font-normal text-slate-400">PTS</span></span>
        </div>
      </div>
    </div>
  );
};
