"use client";

import React from 'react';
import { Lock } from 'lucide-react';
import NeonLoader from '../components/ui/NeonLoader';
import { useTelegramAuth } from '../hooks/useTelegramAuth';

export default function Page() {
  const { isLoading, isAuthenticated, error, user } = useTelegramAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center">
        <NeonLoader text="Authenticating with Telegram..." />
      </div>
    );
  }

  if (error === 'ACCESS_DENIED') {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
        <Lock className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-red-500 text-xl font-bold">
          Access Denied. This app can only be used inside the Telegram Messenger.
        </h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center p-6 text-center">
        <div className="bg-red-900/20 border border-red-500/50 p-6 rounded-xl backdrop-blur-sm">
          <p className="text-red-400 font-medium">Authentication Error</p>
          <p className="text-slate-300 text-sm mt-2">{error}</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00ff00] to-emerald-400 drop-shadow-[0_0_15px_rgba(0,255,0,0.5)] mb-6">
          GameSuuq
        </h1>
        
        <p className="text-slate-100 text-lg mb-12">
          Welcome back, <span className="text-[#00ff00] font-semibold">{user?.first_name || 'Gamer'}</span>!
        </p>

        <button className="px-8 py-4 bg-[#00ff00]/10 border-2 border-[#00ff00] text-[#00ff00] font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:bg-[#00ff00] hover:text-black hover:shadow-[0_0_30px_rgba(0,255,0,0.6)] transition-all duration-300">
          Browse Marketplace
        </button>
      </div>
    );
  }

  return null;
}
