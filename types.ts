
export enum XPType {
  JEU_LIBRE = 'Jeu Libre',
  ENTRAINEMENT = 'Entraînement Bad',
  MUSCU_COURSE = 'Muscu / Course',
  MATCH_PERDU = 'Match Perdu',
  MATCH_GAGNE = 'Match Gagné'
}

export type BonusEffect = 
  | { type: 'fixed_action', action: XPType, extraXP: number }
  | { type: 'global_add', extraXP: number }
  | { type: 'global_mult', multiplier: number };

export interface DailyBonus {
  id: string;
  label: string;
  effect: BonusEffect;
  dateStr: string; // YYYY-MM-DD
}

export interface XPAction {
  id: string;
  type: XPType;
  xp: number;
  bonusXP: number;
  timestamp: number;
}

export interface RankInfo {
  label: string;
  minXP: number;
  isLocked?: boolean;
}

export interface UserStats {
  totalXP: number;
  history: XPAction[];
  lastBonus?: DailyBonus;
}
