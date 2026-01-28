
import React from 'react';
import { XPAction, XPType } from '../types';

interface HistoryListProps {
  history: XPAction[];
  compact?: boolean;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, compact = false }) => {
  if (history.length === 0) {
    return <p className="text-slate-500 text-sm text-center py-8 italic">Aucune activité enregistrée.</p>;
  }

  const getEmoji = (type: XPType) => {
    switch (type) {
      case XPType.JEU_LIBRE: return '🏸';
      case XPType.ENTRAINEMENT: return '🎾';
      case XPType.MUSCU_COURSE: return '🏃';
      case XPType.MATCH_PERDU: return '❌';
      case XPType.MATCH_GAGNE: return '🏆';
      default: return '⚡';
    }
  };

  const getBackgroundColor = (type: XPType) => {
    switch (type) {
        case XPType.JEU_LIBRE: return 'bg-indigo-500/10 border-indigo-500/20';
        case XPType.ENTRAINEMENT: return 'bg-emerald-500/10 border-emerald-500/20';
        case XPType.MUSCU_COURSE: return 'bg-amber-500/10 border-amber-500/20';
        case XPType.MATCH_PERDU: return 'bg-slate-500/10 border-slate-500/20';
        case XPType.MATCH_GAGNE: return 'bg-pink-500/10 border-pink-500/20';
        default: return 'bg-slate-800/50 border-slate-700/50';
      }
  };

  return (
    <div className="space-y-3">
      {history.map((action) => (
        <div 
          key={action.id} 
          className={`flex items-center justify-between p-4 rounded-2xl border transition-all hover:scale-[1.02] ${getBackgroundColor(action.type)}`}
        >
          <div className="flex items-center space-x-4">
            <div className="text-2xl flex-shrink-0">{getEmoji(action.type)}</div>
            <div>
              <p className="text-sm font-bold text-slate-200">{action.type}</p>
              {!compact && (
                <p className="text-[10px] text-slate-500 font-medium">
                  {new Date(action.timestamp).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              )}
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <span className="text-sm font-black text-white bg-black/30 px-3 py-1 rounded-full border border-white/5">
              +{action.xp + action.bonusXP} XP
            </span>
            {action.bonusXP > 0 && (
              <span className="text-[10px] font-bold text-indigo-400 mt-1">incl. {action.bonusXP} bonus</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
