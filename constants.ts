
import { RankInfo, XPType, BonusEffect } from './types';

export const RANKS: RankInfo[] = [
  { label: 'NC', minXP: 0 },
  { label: 'P12', minXP: 10 },
  { label: 'P11', minXP: 28 },
  { label: 'P10', minXP: 55 },
  { label: 'D9', minXP: 85 },
  { label: 'D8', minXP: 120 },
  { label: 'D7', minXP: 170 },
  { label: 'R6', minXP: 240 },
  { label: 'R5', minXP: 340 },
  { label: 'R4', minXP: 480 },
  { label: 'N3', minXP: 700 },
  { label: 'N2', minXP: 1050 },
  { label: 'N1🔒', minXP: 1600 }
];

export const XP_VALUES: Record<XPType, number> = {
  [XPType.JEU_LIBRE]: 1,
  [XPType.ENTRAINEMENT]: 2,
  [XPType.MUSCU_COURSE]: 2,
  [XPType.MATCH_PERDU]: 1,
  [XPType.MATCH_GAGNE]: 5
};

export const XP_COLORS: Record<XPType, string> = {
  [XPType.JEU_LIBRE]: '#6366f1',
  [XPType.ENTRAINEMENT]: '#10b981',
  [XPType.MUSCU_COURSE]: '#f59e0b',
  [XPType.MATCH_PERDU]: '#64748b',
  [XPType.MATCH_GAGNE]: '#ec4899'
};

export interface BonusTableItem {
  label: string;
  effect: BonusEffect;
  chance: number;
}

// Table des probabilités par groupe de grade
export const BONUS_TABLES: Record<string, BonusTableItem[]> = {
  'NC': [
    { label: 'Match perdu +2 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 2 }, chance: 50 },
    { label: 'Jeu libre +2 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 2 }, chance: 50 },
  ],
  'P': [
    { label: 'Match perdu +2 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 2 }, chance: 30 },
    { label: 'Jeu libre +2 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 2 }, chance: 30 },
    { label: 'Muscu/course +3 XP', effect: { type: 'fixed_action', action: XPType.MUSCU_COURSE, extraXP: 3 }, chance: 30 },
    { label: 'Entraînement +3 XP', effect: { type: 'fixed_action', action: XPType.ENTRAINEMENT, extraXP: 3 }, chance: 10 },
  ],
  'D': [
    { label: 'Match perdu +2 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 2 }, chance: 25 },
    { label: 'Jeu libre +2 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 2 }, chance: 25 },
    { label: 'Muscu/course +3 XP', effect: { type: 'fixed_action', action: XPType.MUSCU_COURSE, extraXP: 3 }, chance: 20 },
    { label: 'Entraînement +3 XP', effect: { type: 'fixed_action', action: XPType.ENTRAINEMENT, extraXP: 3 }, chance: 20 },
    { label: 'Match gagné +5 XP', effect: { type: 'fixed_action', action: XPType.MATCH_GAGNE, extraXP: 5 }, chance: 10 },
  ],
  'R': [
    { label: 'Match perdu +2 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 2 }, chance: 10 },
    { label: 'Jeu libre +2 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 2 }, chance: 10 },
    { label: 'Muscu/course +3 XP', effect: { type: 'fixed_action', action: XPType.MUSCU_COURSE, extraXP: 3 }, chance: 30 },
    { label: 'Entraînement +3 XP', effect: { type: 'fixed_action', action: XPType.ENTRAINEMENT, extraXP: 3 }, chance: 30 },
    { label: 'Match gagné +5 XP', effect: { type: 'fixed_action', action: XPType.MATCH_GAGNE, extraXP: 5 }, chance: 10 },
    { label: '+1 XP sur tout', effect: { type: 'global_add', extraXP: 1 }, chance: 10 },
  ],
  'N3N2': [
    { label: 'Match perdu +3 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 3 }, chance: 5 },
    { label: 'Jeu libre +3 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 3 }, chance: 5 },
    { label: 'Muscu/course +5 XP', effect: { type: 'fixed_action', action: XPType.MUSCU_COURSE, extraXP: 5 }, chance: 25 },
    { label: 'Entraînement +5 XP', effect: { type: 'fixed_action', action: XPType.ENTRAINEMENT, extraXP: 5 }, chance: 25 },
    { label: 'Match gagné +10 XP', effect: { type: 'fixed_action', action: XPType.MATCH_GAGNE, extraXP: 10 }, chance: 20 },
    { label: '+2 XP sur tout', effect: { type: 'global_add', extraXP: 2 }, chance: 10 },
    { label: 'XP doublée !', effect: { type: 'global_mult', multiplier: 2 }, chance: 5 },
  ],
  'N1': [
    { label: 'Match perdu +3 XP', effect: { type: 'fixed_action', action: XPType.MATCH_PERDU, extraXP: 3 }, chance: 5 },
    { label: 'Jeu libre +3 XP', effect: { type: 'fixed_action', action: XPType.JEU_LIBRE, extraXP: 3 }, chance: 5 },
    { label: 'Muscu/course +5 XP', effect: { type: 'fixed_action', action: XPType.MUSCU_COURSE, extraXP: 5 }, chance: 25 },
    { label: 'Entraînement +5 XP', effect: { type: 'fixed_action', action: XPType.ENTRAINEMENT, extraXP: 5 }, chance: 30 },
    { label: 'Match gagné +10 XP', effect: { type: 'fixed_action', action: XPType.MATCH_GAGNE, extraXP: 10 }, chance: 20 },
    { label: '+2 XP sur tout', effect: { type: 'global_add', extraXP: 2 }, chance: 10 },
    { label: 'XP doublée !', effect: { type: 'global_mult', multiplier: 2 }, chance: 4 },
    { label: 'XP TRIPLÉE !', effect: { type: 'global_mult', multiplier: 3 }, chance: 1 },
  ]
};
