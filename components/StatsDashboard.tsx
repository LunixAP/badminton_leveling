
import React, { useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { XPAction, XPType } from '../types';
import { XP_COLORS } from '../constants';

interface StatsDashboardProps {
  history: XPAction[];
  totalXP: number;
  onResetRequest: () => void;
}

const StatsDashboard: React.FC<StatsDashboardProps> = ({ history, totalXP, onResetRequest }) => {
  // Calcul des statistiques pour les graphiques
  const lineData = useMemo(() => {
    if (history.length === 0) return [];
    const sorted = [...history].sort((a, b) => a.timestamp - b.timestamp);
    let cumulative = 0;
    const dataByDay: Record<string, number> = {};
    
    sorted.forEach(action => {
      const date = new Date(action.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
      cumulative += (action.xp + action.bonusXP);
      dataByDay[date] = cumulative;
    });

    return Object.entries(dataByDay).map(([date, val]) => ({ date, xp: val }));
  }, [history]);

  const pieData = useMemo(() => {
    const distribution: Record<string, number> = {};
    history.forEach(action => {
      distribution[action.type] = (distribution[action.type] || 0) + (action.xp + action.bonusXP);
    });
    return Object.entries(distribution).map(([name, value]) => ({ name, value }));
  }, [history]);

  // Calcul des badges (Nombre de clics par action)
  const badgeStats = useMemo(() => {
    const counts: Record<XPType, number> = {
      [XPType.JEU_LIBRE]: 0,
      [XPType.ENTRAINEMENT]: 0,
      [XPType.MUSCU_COURSE]: 0,
      [XPType.MATCH_PERDU]: 0,
      [XPType.MATCH_GAGNE]: 0,
    };

    history.forEach(action => {
      if (counts[action.type] !== undefined) {
        counts[action.type]++;
      }
    });

    return counts;
  }, [history]);

  const getBadgeLevel = (count: number) => {
    if (count >= 101) return { lvl: 4, color: 'text-red-500', bg: 'bg-red-500/20', border: 'border-red-500/50', shadow: 'shadow-red-500/20' };
    if (count >= 51) return { lvl: 3, color: 'text-blue-500', bg: 'bg-blue-500/20', border: 'border-blue-500/50', shadow: 'shadow-blue-500/20' };
    if (count >= 11) return { lvl: 2, color: 'text-green-500', bg: 'bg-green-500/20', border: 'border-green-500/50', shadow: 'shadow-green-500/20' };
    if (count >= 1) return { lvl: 1, color: 'text-yellow-500', bg: 'bg-yellow-500/20', border: 'border-yellow-500/50', shadow: 'shadow-yellow-500/20' };
    return { lvl: 0, color: 'text-slate-600', bg: 'bg-slate-800/20', border: 'border-slate-800', shadow: '' };
  };

  const badgeDefinitions = [
    { type: XPType.JEU_LIBRE, icon: '🏸', label: 'Libre' },
    { type: XPType.ENTRAINEMENT, icon: '🎾', label: 'Entrainement' },
    { type: XPType.MUSCU_COURSE, icon: '🏃', label: 'Physique' },
    { type: XPType.MATCH_PERDU, icon: '❌', label: 'Défaite' },
    { type: XPType.MATCH_GAGNE, icon: '🏆', label: 'Victoire' },
  ];

  const NoDataView = () => (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 animate-in fade-in">
      <div className="text-6xl">📊</div>
      <p className="text-slate-400 font-medium">Pas encore de statistiques.<br/>Commence à t'entraîner !</p>
    </div>
  );

  return (
    <div className="space-y-8 pb-10">
      {/* SECTION BADGES */}
      <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 shadow-lg">
        <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center">
            <span className="mr-2">🎖️</span> Badges de Maîtrise
        </h3>
        <div className="grid grid-cols-3 gap-y-8 gap-x-2">
          {badgeDefinitions.map((def) => {
            const count = badgeStats[def.type];
            const level = getBadgeLevel(count);
            return (
              <div key={def.type} className="flex flex-col items-center">
                <div className={`relative w-16 h-16 rounded-full flex items-center justify-center border-4 ${level.border} ${level.bg} ${level.shadow} shadow-lg transition-all duration-500`}>
                  <span className={`text-2xl ${count === 0 ? 'grayscale opacity-30' : ''}`}>{def.icon}</span>
                  {level.lvl > 0 && (
                    <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full ${level.color.replace('text', 'bg')} flex items-center justify-center border-2 border-slate-900`}>
                      <span className="text-[10px] font-black text-white">{level.lvl}</span>
                    </div>
                  )}
                </div>
                <p className={`mt-2 text-[10px] font-black uppercase tracking-tighter text-center ${level.color}`}>
                  {def.label}
                </p>
                <p className="text-[11px] font-bold text-slate-500">{count} pts</p>
              </div>
            );
          })}
        </div>
      </div>

      {history.length > 0 ? (
        <>
          {/* GRAPHIQUE PROGRESSION */}
          <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 shadow-lg">
            <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center">
                <span className="mr-2">📈</span> Courbe de Progression
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickMargin={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="xp" 
                    stroke="#6366f1" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: '#818cf8' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* GRAPHIQUE REPARTITION */}
          <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 shadow-lg">
            <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center">
                <span className="mr-2">🍕</span> Répartition par Domaine
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={XP_COLORS[entry.name as XPType] || '#8884d8'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  />
                  <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800 shadow-md">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Actions</p>
                  <p className="text-2xl font-black text-indigo-400">{history.length}</p>
              </div>
              <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800 shadow-md">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Moyenne XP / Log</p>
                  <p className="text-2xl font-black text-pink-400">{(totalXP / Math.max(1, history.length)).toFixed(1)}</p>
              </div>
          </div>
        </>
      ) : (
        <NoDataView />
      )}

      {/* Settings / Danger Zone */}
      <div className="pt-8 mt-8 border-t border-slate-900">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-center">Paramètres Avancés</p>
        <button
          onClick={onResetRequest}
          className="w-full py-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500 font-bold text-sm flex items-center justify-center space-x-2 active:scale-95 transition-all hover:bg-red-500/10"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span>Réinitialiser la progression</span>
        </button>
      </div>
    </div>
  );
};

export default StatsDashboard;
