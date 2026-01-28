
import React from 'react';

interface ResetConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ResetConfirmationModal: React.FC<ResetConfirmationModalProps> = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" 
        onClick={onCancel}
      />
      <div className="relative bg-slate-900 border border-slate-800 rounded-[32px] p-8 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200 text-center">
        <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        
        <h3 className="text-2xl font-black text-slate-100 mb-2 italic">Attention !</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Voulez-vous vraiment effacer toute votre expérience et repasser au grade <span className="text-indigo-400 font-bold">NC</span> ? Cette action est irréversible.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-black uppercase tracking-wider rounded-2xl transition-colors active:scale-95"
          >
            Oui, réinitialiser
          </button>
          <button
            onClick={onCancel}
            className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl transition-colors active:scale-95"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetConfirmationModal;
