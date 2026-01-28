
import React from 'react';

interface ProgressBarProps {
  currentXP: number;
  minXP: number;
  maxXP: number;
  nextRankLabel: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentXP, minXP, maxXP, nextRankLabel }) => {
  const range = maxXP - minXP;
  const progress = range === 0 ? 100 : Math.min(100, Math.max(0, ((currentXP - minXP) / range) * 100));
  const remaining = Math.max(0, maxXP - currentXP);

  return (
    <div className="w-full space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-xs font-bold text-slate-400 uppercase">Progression vers {nextRankLabel}</span>
        {remaining > 0 ? (
           <span className="text-xs font-bold text-indigo-400">-{remaining} XP</span>
        ) : (
           <span className="text-xs font-bold text-pink-500 italic uppercase">Grade Maximum Atteint</span>
        )}
      </div>
      
      <div className="relative h-6 w-full bg-slate-900 rounded-full border border-slate-800 overflow-hidden shadow-inner">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 via-indigo-400 to-pink-500 transition-all duration-700 ease-out shadow-[0_0_20px_rgba(99,102,241,0.4)]"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-black text-white/90 drop-shadow-md">
                {Math.round(progress)}%
            </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
