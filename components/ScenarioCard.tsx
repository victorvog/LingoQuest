import React from 'react';
import { Scenario } from '../types';
import { Square, Circle, Triangle, Hexagon } from 'lucide-react';

interface ScenarioCardProps {
  scenario: Scenario;
  onClick: (scenario: Scenario) => void;
  index: number;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario, onClick, index }) => {
  // Map index to a geometric shape icon, similar to Kahoot's Triangle, Diamond, Circle, Square
  const ShapeIcon = [Triangle, Hexagon, Circle, Square][index % 4];

  return (
    <button 
      onClick={() => onClick(scenario)}
      className={`
        w-full h-40 sm:h-56 
        ${scenario.color} 
        relative overflow-hidden rounded-sm 
        shadow-3d hover:shadow-3d-hover active:shadow-3d-active active:translate-y-[6px] transition-all
        group flex flex-col items-center justify-center p-4 text-center
      `}
    >
      {/* Background Shape Overlay */}
      <ShapeIcon className="absolute w-64 h-64 text-black/10 -bottom-12 -left-12 rotate-12 group-hover:scale-110 transition-transform duration-500" />
      
      {/* Icon Shape Container */}
      <div className="relative z-10 bg-black/20 w-16 h-16 rounded-full flex items-center justify-center mb-3 shadow-inner">
         <span className="text-4xl filter drop-shadow-md">{scenario.icon}</span>
      </div>

      {/* Text Content */}
      <div className="relative z-10 text-white">
        <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-none mb-1 drop-shadow-md">
          {scenario.title}
        </h3>
        <p className="text-white/90 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute w-full top-full mt-2">
            Start Quiz!
        </p>
      </div>
    </button>
  );
};