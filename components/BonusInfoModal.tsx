
import React from 'react';
import { BONUS_TABLES } from '../constants';

interface BonusInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  rankGroup: string;
  currentRankLabel: string;
}

const BonusInfoModal: React.FC<BonusInfoModalProps> = ({ isOpen, onClose, rankGroup, currentRankLabel }) => {
  if (!isOpen) return null;

  const table = BONUS_TABLES[rankGroup] || [];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 rounded-[32px] p-6 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-black text-white italic">Probabilités Bonus</h3>
            <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Palier {currentRankLabel}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-slate-800 rounded-full text-slate-400">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 hide-scrollbar">
          {table.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800/50">
              <span className="text-sm font-bold text-slate-200">{item.label}</span>
              <div className="bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                <span className="text-xs font-black text-indigo-400">{item.chance}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/50 text-center">
          <p className="text-[10px] text-slate-500 italic">
            Les probabilités s'améliorent à mesure que vous montez en grade !
          </p>
        </div>
      </div>
    </div>
  );
};

export default BonusInfoModal;
