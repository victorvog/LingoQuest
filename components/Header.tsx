import React from 'react';
import { UserStats } from '../types';
import { Trophy } from 'lucide-react';

interface HeaderProps {
  stats: UserStats;
}

export const Header: React.FC<HeaderProps> = ({ stats }) => {
  return (
    <div className="w-full bg-kahoot-purple text-white px-4 py-3 flex justify-between items-center sticky top-0 z-50 shadow-md">
      {/* Brand */}
      <div className="flex items-center space-x-2">
        <div className="bg-white text-kahoot-purple p-1 rounded-md font-black text-xl tracking-tighter transform -rotate-2">
          LQ
        </div>
        <span className="font-black text-xl tracking-wide hidden sm:block">LingoQuest!</span>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center space-x-3 bg-black/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
        <div className="text-sm font-bold opacity-80 uppercase tracking-wider text-purple-200">Score</div>
        <div className="font-black text-xl">{stats.xp.toLocaleString()}</div>
      </div>
      
      {/* Profile/Menu (Visual only) */}
      <div className="w-10 h-10 bg-white rounded-full border-4 border-gray-300 flex items-center justify-center overflow-hidden">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full" />
      </div>
    </div>
  );
};