import { useState, useEffect } from 'react';
import { TransitionType } from '../types';
import { transitions } from '../data/transitions';

interface PreviewPlayerProps {
  transitionType: TransitionType;
  duration: number;
  easing: string;
}

const gradients = [
  'from-pink-500 via-red-500 to-yellow-500',
  'from-green-400 via-blue-500 to-purple-600',
  'from-yellow-400 via-pink-500 to-purple-500',
];

export function PreviewPlayer({ transitionType, duration, easing }: PreviewPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const transitionInfo = transitions.find(t => t.id === transitionType);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      interval = setInterval(() => {
        triggerTransition();
      }, (duration + 1.5) * 1000);
    }

    return () => clearInterval(interval);
  }, [isPlaying, duration, transitionType]);

  const triggerTransition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % gradients.length);
      setIsTransitioning(false);
    }, duration * 500);
  };

  const handlePlay = () => {
    if (!isPlaying) {
      triggerTransition();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur rounded-xl p-6 border border-slate-700">
      <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>📱</span> Live Preview
      </h2>

      {/* Phone Frame */}
      <div className="flex justify-center">
        <div className="relative">
          {/* Phone bezel */}
          <div className="w-64 h-[480px] bg-slate-900 rounded-[40px] p-2 shadow-2xl border-4 border-slate-700">
            {/* Screen */}
            <div className="w-full h-full bg-black rounded-[32px] overflow-hidden relative">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-2xl z-20" />
              
              {/* Content */}
              <div 
                className={`w-full h-full bg-gradient-to-br ${gradients[currentIndex]} flex items-center justify-center ${
                  isTransitioning ? transitionInfo?.cssClass : ''
                }`}
                style={{
                  '--duration': `${duration}s`,
                  '--easing': easing,
                } as React.CSSProperties}
              >
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">{currentIndex === 0 ? '🏔️' : currentIndex === 1 ? '🌊' : '🌅'}</div>
                  <div className="text-xl font-bold">Clip {currentIndex + 1}</div>
                </div>
                
                {/* Flash overlay */}
                {isTransitioning && transitionType === 'flash' && (
                  <div 
                    className="absolute inset-0 bg-white flash-overlay z-10"
                    style={{
                      '--duration': `${duration}s`,
                      '--easing': easing,
                    } as React.CSSProperties}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={handlePlay}
          className={`px-6 py-3 rounded-full font-semibold transition-all ${
            isPlaying
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'
          }`}
        >
          {isPlaying ? '⏹️ Stop' : '▶️ Auto Play'}
        </button>
        <button
          onClick={triggerTransition}
          className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-semibold transition-all"
        >
          🔄 Trigger Once
        </button>
      </div>

      {/* Current Transition Info */}
      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm">
          {transitionInfo?.icon} {transitionInfo?.name} • {duration}s • {easing.split('(')[0]}
        </span>
      </div>
    </div>
  );
}
