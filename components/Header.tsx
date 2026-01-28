
import React from 'react';

interface HeaderProps {
  currentRank: string;
  totalXP: number;
}

const Header: React.FC<HeaderProps> = ({ currentRank, totalXP }) => {
  return (
    <header className="p-6 pb-2 pt-8 flex justify-between items-end">
      <div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Grade Actuel</p>
        <div className="flex items-center space-x-2">
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-pink-500 italic">
                {currentRank}
            </span>
        </div>
      </div>
      <div className="text-right">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total Expérience</p>
        <div className="flex items-baseline justify-end space-x-1">
          <span className="text-4xl font-bold text-slate-100">{totalXP}</span>
          <span className="text-indigo-400 font-bold text-sm">XP</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
