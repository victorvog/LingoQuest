import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ScenarioCard } from './components/ScenarioCard';
import { ActiveSession } from './components/ActiveSession';
import { Scenario, UserStats } from './types';
import { SCENARIOS, INITIAL_STATS } from './constants';

export default function App() {
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);

  // Load stats from local storage on mount (simulated persistence)
  useEffect(() => {
    const saved = localStorage.getItem('lingoquest_stats');
    if (saved) {
        try {
            setStats(JSON.parse(saved));
        } catch (e) {
            console.error("Failed to parse stats", e);
        }
    }
  }, []);

  // Save stats when they change
  useEffect(() => {
    localStorage.setItem('lingoquest_stats', JSON.stringify(stats));
  }, [stats]);

  const handleScenarioSelect = (scenario: Scenario) => {
    setActiveScenario(scenario);
  };

  const handleSessionEnd = () => {
    const xpGained = 100; // Big points like a game show
    setStats(prev => ({
        ...prev,
        xp: prev.xp + xpGained,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header stats={stats} />

      {activeScenario ? (
        <ActiveSession 
            scenario={activeScenario} 
            onExit={() => setActiveScenario(null)}
            onSessionEnd={handleSessionEnd}
        />
      ) : (
        <main className="flex-1 flex flex-col">
            {/* Hero Section */}
            <div className="kahoot-pattern py-12 px-4 text-center shadow-inner">
                <div className="bg-white/10 inline-block px-6 py-2 rounded-full mb-4 backdrop-blur-md">
                    <span className="text-white font-bold tracking-wide">PIN: 482 910</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
                    Ready to play?
                </h1>
                <p className="text-white/80 text-xl font-bold max-w-2xl mx-auto">
                    Choose a scenario to start your conversation practice!
                </p>
            </div>

            {/* Game Board Grid */}
            <div className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-8 -mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {SCENARIOS.map((scenario, index) => (
                        <ScenarioCard 
                            key={scenario.id} 
                            scenario={scenario} 
                            index={index}
                            onClick={handleScenarioSelect} 
                        />
                    ))}
                </div>

                 {/* Footer Info */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center space-x-2 bg-white px-8 py-3 rounded-full shadow-3d font-bold text-gray-700">
                        <span>You're in 1st Place! 🏆</span>
                    </div>
                </div>
            </div>
        </main>
      )}
    </div>
  );
}