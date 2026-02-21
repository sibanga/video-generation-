import { useState } from 'react';
import { TransitionInfo } from '../data/transitions';
import { TransitionType } from '../types';

interface TransitionCardProps {
  transition: TransitionInfo;
  isSelected: boolean;
  onSelect: (type: TransitionType) => void;
  duration: number;
  easing: string;
}

export function TransitionCard({ transition, isSelected, onSelect, duration, easing }: TransitionCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handlePreview = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), duration * 1000);
  };

  return (
    <div
      onClick={() => onSelect(transition.id)}
      className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 card-hover ${
        isSelected
          ? 'bg-gradient-to-br from-purple-600 to-pink-600 border-2 border-purple-400 glow'
          : 'bg-slate-800/80 border border-slate-700 hover:border-purple-500'
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{transition.icon}</span>
        <div>
          <h3 className="font-semibold text-white">{transition.name}</h3>
          <p className="text-xs text-slate-400">{transition.description}</p>
        </div>
      </div>
      
      {/* Preview Box */}
      <div 
        className="relative w-full h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg overflow-hidden"
        onMouseEnter={handlePreview}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center text-white font-bold ${
            isAnimating ? transition.cssClass : ''
          }`}
          style={{
            '--duration': `${duration}s`,
            '--easing': easing,
          } as React.CSSProperties}
        >
          <div className="text-center">
            <div className="text-3xl mb-1">▶️</div>
            <div className="text-xs opacity-80">Hover to preview</div>
          </div>
        </div>
        {isAnimating && transition.id === 'flash' && (
          <div 
            className="absolute inset-0 bg-white flash-overlay"
            style={{
              '--duration': `${duration}s`,
              '--easing': easing,
            } as React.CSSProperties}
          />
        )}
      </div>

      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
}
