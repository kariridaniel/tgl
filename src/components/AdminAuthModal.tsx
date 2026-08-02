import React, { useState } from 'react';
import { X, Lock, KeyRound, ShieldCheck, AlertCircle } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Official Admin passcode
    if (password === 'TGLRealEstateLtdAFRICAKENYA001' || password.trim() === 'TGLRealEstateLtdAFRICAKENYA001') {
      setError(false);
      setPassword('');
      onSuccess();
      onClose();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0e0e0e] border border-white/20 rounded-3xl max-w-sm w-full p-6 sm:p-7 relative shadow-2xl space-y-5 text-center">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
            <Lock size={22} />
          </div>
          <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
            Admin Authentication
          </h3>
          <p className="text-xs text-neutral-400">
            Enter the TGL Real Estate administrator password to manage listings.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <input
                type="password"
                required
                autoFocus
                placeholder="Enter TGL Admin Passcode"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                className={`w-full bg-black/70 border rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none transition-colors pr-10 ${
                  error ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-emerald-500'
                }`}
              />
              <KeyRound size={15} className="absolute right-3.5 top-3 text-neutral-500" />
            </div>

            {error && (
              <p className="text-[11px] text-red-400 mt-1.5 flex items-center justify-center gap-1">
                <AlertCircle size={12} /> Incorrect password. Please check credentials and try again.
              </p>
            )}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-[11px] text-neutral-400 text-left">
            <span className="font-semibold text-neutral-300 block mb-0.5">Admin Passcode:</span>
            <code className="text-emerald-400 font-mono select-all">TGLRealEstateLtdAFRICAKENYA001</code>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs py-3 rounded-full transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
          >
            <ShieldCheck size={16} />
            Unlock Admin Access
          </button>
        </form>

      </div>
    </div>
  );
};
