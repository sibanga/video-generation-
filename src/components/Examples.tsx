import { useState } from 'react';
import { transitions } from '../data/transitions';

export function Examples() {
  const [activeExample, setActiveExample] = useState(0);
  const [isAnimating, setIsAnimating] = useState<number | null>(null);

  const examples = [
    {
      title: 'Gaming Montage',
      description: 'Fast-paced transitions for gaming content',
      transitions: ['zoom-in', 'glitch', 'flash'],
      duration: 0.3,
      gradient: 'from-red-500 to-orange-500',
    },
    {
      title: 'Travel Vlog',
      description: 'Smooth cinematic transitions',
      transitions: ['slide-left', 'blur', 'fade'],
      duration: 0.8,
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      title: 'Dance Video',
      description: 'Beat-synced energetic effects',
      transitions: ['spin', 'zoom-out', 'flash'],
      duration: 0.4,
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      title: 'Tutorial/How-To',
      description: 'Clean professional transitions',
      transitions: ['slide-right', 'fade', 'slide-up'],
      duration: 0.6,
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  const handlePreview = (index: number) => {
    setIsAnimating(index);
    const duration = examples[activeExample].duration;
    setTimeout(() => setIsAnimating(null), duration * 1000);
  };

  return (
    <section id="examples" className="py-16 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            🎥 Transition Examples by Video Type
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            See which transitions work best for different content types
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {examples.map((example, idx) => (
            <button
              key={idx}
              onClick={() => setActiveExample(idx)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeExample === idx
                  ? `bg-gradient-to-r ${example.gradient} text-white shadow-lg`
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {example.title}
            </button>
          ))}
        </div>

        {/* Active Example */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/80 backdrop-blur rounded-2xl p-8 border border-slate-700">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {examples[activeExample].title}
              </h3>
              <p className="text-slate-400">{examples[activeExample].description}</p>
              <div className="mt-2 text-sm text-purple-400">
                Recommended duration: {examples[activeExample].duration}s
              </div>
            </div>

            {/* Transition Previews */}
            <div className="grid md:grid-cols-3 gap-6">
              {examples[activeExample].transitions.map((transitionId, idx) => {
                const transitionInfo = transitions.find(t => t.id === transitionId);
                if (!transitionInfo) return null;

                return (
                  <div
                    key={transitionId}
                    className="bg-slate-700/50 rounded-xl p-4 text-center"
                  >
                    <div
                      className={`w-full h-32 bg-gradient-to-br ${examples[activeExample].gradient} rounded-lg mb-3 flex items-center justify-center cursor-pointer overflow-hidden ${
                        isAnimating === idx ? transitionInfo.cssClass : ''
                      }`}
                      style={{
                        '--duration': `${examples[activeExample].duration}s`,
                        '--easing': 'ease-out',
                      } as React.CSSProperties}
                      onClick={() => handlePreview(idx)}
                    >
                      <div className="text-white text-center">
                        <div className="text-3xl">{transitionInfo.icon}</div>
                        <div className="text-xs mt-1 opacity-80">Click to preview</div>
                      </div>
                    </div>
                    <h4 className="font-semibold text-white">{transitionInfo.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{transitionInfo.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
