
import React from 'react';
import { XPType } from '../types';
import { XP_VALUES } from '../constants';

interface XPButtonGridProps {
  onAddXP: (type: XPType) => void;
}

const XPButtonGrid: React.FC<XPButtonGridProps> = ({ onAddXP }) => {
  const actions = [
    { type: XPType.JEU_LIBRE, icon: '🏸', color: 'bg-indigo-500', shadow: 'shadow-indigo-500/20' },
    { type: XPType.ENTRAINEMENT, icon: '🎾', color: 'bg-emerald-500', shadow: 'shadow-emerald-500/20' },
    { type: XPType.MUSCU_COURSE, icon: '🏃', color: 'bg-amber-500', shadow: 'shadow-amber-500/20' },
    { type: XPType.MATCH_PERDU, icon: '❌', color: 'bg-slate-600', shadow: 'shadow-slate-600/20' },
    { type: XPType.MATCH_GAGNE, icon: '🏆', color: 'bg-pink-500', shadow: 'shadow-pink-500/20' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action) => (
        <button
          key={action.type}
          onClick={() => onAddXP(action.type)}
          className={`flex flex-col items-center justify-center p-4 rounded-2xl ${action.color} ${action.shadow} active:scale-95 transition-transform border border-white/10 relative overflow-hidden group`}
        >
          <div className="absolute inset-0 bg-white/0 group-active:bg-white/10 transition-colors" />
          <span className="text-3xl mb-2">{action.icon}</span>
          <span className="text-[11px] font-extrabold uppercase tracking-tight text-white text-center leading-tight h-8 flex items-center">
            {action.type}
          </span>
          <div className="mt-2 bg-black/20 px-3 py-0.5 rounded-full">
            <span className="text-[10px] font-bold text-white">+{XP_VALUES[action.type]} XP</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default XPButtonGrid;
