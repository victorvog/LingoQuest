import React, { useEffect, useState } from 'react';
import { Scenario } from '../types';
import { useLiveSession } from '../hooks/useLiveSession';
import { X, Loader2, Play } from 'lucide-react';

interface ActiveSessionProps {
  scenario: Scenario;
  onExit: () => void;
  onSessionEnd: () => void;
}

export const ActiveSession: React.FC<ActiveSessionProps> = ({ scenario, onExit, onSessionEnd }) => {
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60); // Game show countdown

  const { connect, disconnect, isConnected, isConnecting, volume } = useLiveSession({
    systemInstruction: scenario.systemInstruction,
    onError: (err) => setError(err.message)
  });

  useEffect(() => {
    connect();
    return () => disconnect();
  }, [connect, disconnect]);

  useEffect(() => {
    if (isConnected && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
        // Time up visual logic could go here
    }
  }, [isConnected, timeLeft]);

  return (
    <div className="fixed inset-0 z-50 bg-[#f2f2f2] flex flex-col">
       {/* Top Bar: Progress / Timer */}
       <div className="bg-white p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
                <div className={`w-10 h-10 ${scenario.color} rounded-full flex items-center justify-center text-xl shadow-sm text-white font-bold`}>
                    {timeLeft}
                </div>
                <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                        className={`h-full bg-purple-600 transition-all duration-1000 ease-linear`}
                        style={{ width: `${(timeLeft / 60) * 100}%` }}
                    />
                </div>
            </div>
            <button 
                onClick={onExit}
                className="ml-4 font-bold text-gray-500 hover:text-gray-800"
            >
                Skip
            </button>
       </div>

       {/* Main Stage */}
       <div className="flex-1 flex flex-col items-center justify-center p-4">
          {/* Question/Scenario Title */}
          <div className="w-full max-w-4xl bg-white p-6 md:p-10 shadow-3d mb-8 text-center rounded-sm">
             <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-2">{scenario.title}</h2>
             <p className="text-gray-500 font-bold text-lg">{scenario.description}</p>
          </div>

          {/* Visualizer Stage */}
          <div className="w-full max-w-lg aspect-video bg-[#46178f] rounded-sm shadow-3d relative overflow-hidden flex items-center justify-center">
             
             {/* Background Pattern */}
             <div className="absolute inset-0 opacity-20" 
                  style={{ backgroundImage: 'radial-gradient(circle, #fff 10%, transparent 10%)', backgroundSize: '20px 20px' }} 
             />

             {error ? (
                <div className="text-white font-bold text-center px-4">
                    <p>{error}</p>
                    <button onClick={onExit} className="mt-4 bg-white text-purple-800 px-4 py-2 rounded font-black shadow-3d-active">Exit</button>
                </div>
             ) : isConnecting ? (
                 <div className="flex flex-col items-center text-white">
                     <Loader2 className="w-12 h-12 animate-spin mb-4" />
                     <span className="font-bold text-xl animate-pulse">Loading Game...</span>
                 </div>
             ) : (
                 <div className="relative z-10 flex flex-col items-center">
                     {/* The "Avatar" pulsing */}
                     <div 
                        className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center transition-transform duration-75 border-8 border-white/20"
                        style={{ transform: `scale(${1 + volume * 1.5})` }}
                     >
                         <div className="text-6xl">{scenario.icon}</div>
                     </div>
                     <div className="mt-6 bg-black/30 text-white px-6 py-2 rounded-full font-bold backdrop-blur-sm">
                         {volume > 0.05 ? "Speaking..." : "Your turn!"}
                     </div>
                 </div>
             )}
          </div>
       </div>

       {/* Footer Controls */}
       <div className="p-4 bg-white border-t border-gray-200">
            <button 
                onClick={() => {
                    onSessionEnd();
                    disconnect();
                    onExit();
                }}
                className="w-full max-w-xl mx-auto bg-black hover:bg-gray-800 text-white font-black text-xl py-4 rounded-sm shadow-3d active:shadow-3d-active active:translate-y-1 transition-all"
            >
                Finish & Get Points
            </button>
       </div>
    </div>
  );
};