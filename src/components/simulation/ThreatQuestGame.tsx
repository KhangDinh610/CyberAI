import React, { useState } from 'react';
import { Gamepad2, Smartphone, Mail, Video, Globe, Bell, CheckCircle2, XCircle, ArrowRight, Sparkles, Shield, RotateCcw } from 'lucide-react';
import { THREAT_QUEST_SCENARIOS } from '../../utils/mockData';
import { QuizScenario, QuizChoice } from '../../types/quiz';
import { ScoreBoard } from './ScoreBoard';
import { CertificateModal } from './CertificateModal';

export const ThreatQuestGame: React.FC = () => {
  const scenarios = THREAT_QUEST_SCENARIOS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentScenario: QuizScenario = scenarios[currentIndex];
  const totalPoints = scenarios.reduce((acc, s) => acc + s.points, 0);

  const handleSelectChoice = (choice: QuizChoice) => {
    if (isAnswered) return;
    setSelectedChoiceId(choice.id);
    setIsAnswered(true);

    if (choice.isCorrect) {
      const earned = currentScenario.points + (streak * 20);
      setScore(prev => prev + earned);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < scenarios.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedChoiceId(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedChoiceId(null);
    setIsAnswered(false);
    setIsFinished(false);
  };

  const renderSimulatedVisual = (visual: QuizScenario['simulatedVisual']) => {
    switch (visual.type) {
      case 'sms':
        return (
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-900 border border-slate-700 shadow-xl space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400 border-b border-slate-800 pb-2">
              <Smartphone className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white">{visual.sender}</span>
              <span className="text-[10px] ml-auto">{visual.timestamp}</span>
            </div>
            <div className="p-3 bg-blue-950/40 border border-blue-800/40 rounded-xl text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
              {visual.content}
            </div>
          </div>
        );
      case 'call':
        return (
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-950 border border-red-500/40 shadow-xl space-y-3">
            <div className="flex items-center justify-between text-xs text-red-400 border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4 text-red-500 animate-pulse" />
                <span className="font-bold text-white">{visual.sender}</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-red-950 text-red-300 font-mono">Đang gọi Video...</span>
            </div>
            <div className="p-4 bg-slate-900 rounded-xl text-xs text-slate-300 italic border border-slate-800">
              {visual.content}
            </div>
          </div>
        );
      case 'email':
        return (
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-900 border border-slate-700 shadow-xl space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400 border-b border-slate-800 pb-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-white">{visual.sender}</span>
              <span className="text-[10px] ml-auto">{visual.timestamp}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl text-xs sm:text-sm text-slate-200 font-sans leading-relaxed border border-slate-800">
              {visual.content}
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-900 border border-slate-700 shadow-xl space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400 border-b border-slate-800 pb-2">
              <Globe className="w-4 h-4 text-purple-400" />
              <span className="font-mono text-cyan-300 truncate">{visual.sender}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl text-xs text-slate-200 leading-relaxed border border-slate-800">
              {visual.content}
            </div>
          </div>
        );
    }
  };

  const selectedChoice = currentScenario.choices.find(c => c.id === selectedChoiceId);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Score Tracker Header */}
      <ScoreBoard
        score={score}
        streak={streak}
        currentIndex={currentIndex}
        totalScenarios={scenarios.length}
      />

      {/* Main Scenario Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-cyber-card border border-cyber-border shadow-2xl space-y-6">
        {/* Scenario Header */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-cyber-border/70">
          <div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-950 text-cyan-300 border border-blue-800 uppercase tracking-wider">
              {currentScenario.categoryLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mt-1.5">
              {currentScenario.title}
            </h3>
          </div>
          <span className="text-xs font-mono font-black text-amber-400 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 shrink-0">
            +{currentScenario.points} PTS
          </span>
        </div>

        {/* Story Prompt */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {currentScenario.storyPrompt}
        </p>

        {/* Simulated Attack Interface */}
        <div className="py-2">
          {renderSimulatedVisual(currentScenario.simulatedVisual)}
        </div>

        {/* Question Title */}
        <div className="pt-2">
          <h4 className="text-sm sm:text-base font-bold text-white">
            ❓ {currentScenario.question}
          </h4>
        </div>

        {/* Choices List */}
        <div className="space-y-3">
          {currentScenario.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            let choiceStyle = 'bg-cyber-dark border-cyber-border text-slate-200 hover:border-slate-600';

            if (isAnswered) {
              if (choice.isCorrect) {
                choiceStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 shadow-lg shadow-emerald-500/10';
              } else if (isSelected && !choice.isCorrect) {
                choiceStyle = 'bg-red-950/40 border-red-500 text-red-200 shadow-lg shadow-red-500/10';
              } else {
                choiceStyle = 'bg-cyber-dark/50 border-slate-800 text-slate-500 opacity-60';
              }
            }

            return (
              <button
                key={choice.id}
                onClick={() => handleSelectChoice(choice)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-start space-x-3.5 ${choiceStyle}`}
              >
                <div className="mt-0.5 shrink-0">
                  {isAnswered && choice.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isAnswered && isSelected && !choice.isCorrect ? (
                    <XCircle className="w-5 h-5 text-red-400" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[10px] text-slate-400">
                      •
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <span>{choice.text}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Feedback & Takeaway after answering */}
        {isAnswered && selectedChoice && (
          <div className="p-5 rounded-2xl bg-cyber-dark border border-slate-700/80 space-y-3 animate-in fade-in">
            <div className="flex items-center space-x-2">
              {selectedChoice.isCorrect ? (
                <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>CHÍNH XÁC! (+{currentScenario.points} PTS {streak > 1 ? `kèm Streak bonus x${streak}` : ''})</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1.5 text-xs font-bold text-red-400">
                  <XCircle className="w-4 h-4" />
                  <span>CHƯA CHÍNH XÁC! Bạn đã rơi vào bẫy tâm lý của kẻ gian.</span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedChoice.explanation}
            </p>

            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[11px] text-cyan-300">
                💡 <strong>Bài học an ninh:</strong> {currentScenario.securityTakeaway}
              </div>

              <button
                onClick={handleNext}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 shrink-0 transition-all"
              >
                <span>{currentIndex + 1 < scenarios.length ? 'Tình huống tiếp theo' : 'Xem kết quả & Nhận Chứng nhận'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Certificate Modal when finished */}
      {isFinished && (
        <CertificateModal
          score={score}
          totalPoints={totalPoints}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};
