
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { XPType, XPAction, UserStats, DailyBonus, BonusEffect } from './types';
import { RANKS, XP_VALUES, BONUS_TABLES, BonusTableItem } from './constants';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import XPButtonGrid from './components/XPButtonGrid';
import StatsDashboard from './components/StatsDashboard';
import HistoryList from './components/HistoryList';
import ResetConfirmationModal from './components/ResetConfirmationModal';
import BonusInfoModal from './components/BonusInfoModal';

const STORAGE_KEY = 'badminton_rpg_stats';

const App: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
    return { totalXP: 0, history: [] };
  });

  const [activeTab, setActiveTab] = useState<'play' | 'stats' | 'history'>('play');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isBonusInfoModalOpen, setIsBonusInfoModalOpen] = useState(false);

  // Déterminer le groupe de grade actuel
  const getRankGroup = (rankLabel: string) => {
    if (rankLabel === 'NC') return 'NC';
    if (rankLabel.startsWith('P')) return 'P';
    if (rankLabel.startsWith('D')) return 'D';
    if (rankLabel.startsWith('R')) return 'R';
    if (rankLabel === 'N3' || rankLabel === 'N2') return 'N3N2';
    if (rankLabel.startsWith('N1')) return 'N1';
    return 'NC';
  };

  const currentRankIndex = useMemo(() => {
    for (let i = RANKS.length - 1; i >= 0; i--) {
      if (stats.totalXP >= RANKS[i].minXP) return i;
    }
    return 0;
  }, [stats.totalXP]);

  const currentRank = RANKS[currentRankIndex];
  const nextRank = currentRankIndex < RANKS.length - 1 ? RANKS[currentRankIndex + 1] : null;
  const rankGroup = getRankGroup(currentRank.label);

  // Logic pour générer/vérifier le bonus journalier
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    
    if (!stats.lastBonus || stats.lastBonus.dateStr !== today) {
      // Générer un nouveau bonus basé sur le groupe de grade
      const possibleBonus = BONUS_TABLES[rankGroup];
      const random = Math.random() * 100;
      let cumulative = 0;
      let selected: BonusTableItem = possibleBonus[0];

      for (const item of possibleBonus) {
        cumulative += item.chance;
        if (random <= cumulative) {
          selected = item;
          break;
        }
      }

      const newBonus: DailyBonus = {
        id: Math.random().toString(36).substring(7),
        label: selected.label,
        effect: selected.effect,
        dateStr: today
      };

      setStats(prev => ({ ...prev, lastBonus: newBonus }));
    }
  }, [rankGroup, stats.lastBonus]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const addXP = useCallback((type: XPType) => {
    const baseGain = XP_VALUES[type];
    let bonusGain = 0;

    // Appliquer le bonus si présent
    if (stats.lastBonus) {
      const { effect } = stats.lastBonus;
      if (effect.type === 'fixed_action' && effect.action === type) {
        bonusGain = effect.extraXP;
      } else if (effect.type === 'global_add') {
        bonusGain = effect.extraXP;
      } else if (effect.type === 'global_mult') {
        bonusGain = baseGain * (effect.multiplier - 1);
      }
    }

    const totalGain = baseGain + bonusGain;
    const newAction: XPAction = {
      id: Math.random().toString(36).substring(2),
      type,
      xp: baseGain,
      bonusXP: bonusGain,
      timestamp: Date.now(),
    };

    setStats(prev => ({
      ...prev,
      totalXP: prev.totalXP + totalGain,
      history: [newAction, ...prev.history],
    }));
  }, [stats.lastBonus]);

  const confirmReset = useCallback(() => {
    const emptyStats = { totalXP: 0, history: [] };
    setStats(emptyStats);
    setIsResetModalOpen(false);
    setActiveTab('play');
  }, []);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-slate-950">
      <Header 
        currentRank={currentRank.label} 
        totalXP={stats.totalXP} 
      />

      <main className="flex-1 overflow-y-auto hide-scrollbar px-4 pb-24 pt-4 space-y-6">
        {activeTab === 'play' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Daily Bonus Card */}
            <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900/40 to-pink-900/40 border border-indigo-500/30 rounded-3xl p-5 shadow-2xl">
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Bonus du jour</span>
                    <button 
                      onClick={() => setIsBonusInfoModalOpen(true)}
                      className="w-5 h-5 flex items-center justify-center bg-indigo-500/20 rounded-full text-indigo-300 text-xs font-bold hover:bg-indigo-500/40 transition-colors"
                    >
                      ?
                    </button>
                  </div>
                  <h3 className="text-xl font-black text-white italic drop-shadow-md">
                    {stats.lastBonus?.label || "Génération..."}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-[24px] animate-bounce">🎁</div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl -mr-10 -mt-10 rounded-full" />
            </div>

            <ProgressBar 
              currentXP={stats.totalXP}
              minXP={currentRank.minXP}
              maxXP={nextRank ? nextRank.minXP : stats.totalXP}
              nextRankLabel={nextRank?.label || 'Max'}
            />
            
            <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 shadow-xl">
              <h2 className="text-xl font-bold mb-4 text-slate-200">Gagner de l'XP</h2>
              <XPButtonGrid onAddXP={addXP} />
            </div>

            <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 shadow-xl overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-200">Dernières activités</h2>
                    <button onClick={() => setActiveTab('history')} className="text-indigo-400 text-sm font-semibold">Voir tout</button>
                </div>
                <HistoryList history={stats.history.slice(0, 5)} compact />
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <StatsDashboard 
              history={stats.history} 
              totalXP={stats.totalXP} 
              onResetRequest={() => setIsResetModalOpen(true)}
            />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold mb-6 text-slate-100">Historique Complet</h2>
            <HistoryList history={stats.history} />
          </div>
        )}
      </main>

      {/* Persistent Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 p-4 max-w-md mx-auto z-50">
        <div className="flex justify-around items-center">
          <NavButton active={activeTab === 'play'} onClick={() => setActiveTab('play')} icon={<PlayIcon />} label="Jouer" />
          <NavButton active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<ChartIcon />} label="Stats" />
          <NavButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<HistoryIcon />} label="Histoire" />
        </div>
      </nav>

      <ResetConfirmationModal isOpen={isResetModalOpen} onConfirm={confirmReset} onCancel={() => setIsResetModalOpen(false)} />
      <BonusInfoModal 
        isOpen={isBonusInfoModalOpen} 
        onClose={() => setIsBonusInfoModalOpen(false)} 
        rankGroup={rankGroup} 
        currentRankLabel={currentRank.label}
      />
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center space-y-1 transition-all duration-300 ${active ? 'text-indigo-400 scale-110' : 'text-slate-500'}`}
  >
    <div className={`p-2 rounded-xl ${active ? 'bg-indigo-500/10' : ''}`}>{icon}</div>
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const HistoryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
);

export default App;
