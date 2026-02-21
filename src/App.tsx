import { useState } from 'react';
import { Header } from './components/Header';
import { TransitionCard } from './components/TransitionCard';
import { TransitionSettings } from './components/TransitionSettings';
import { PreviewPlayer } from './components/PreviewPlayer';
import { CodeExport } from './components/CodeExport';
import { Tutorial } from './components/Tutorial';
import { Examples } from './components/Examples';
import { transitions } from './data/transitions';
import { TransitionType } from './types';

export function App() {
  const [selectedTransition, setSelectedTransition] = useState<TransitionType>('zoom-in');
  const [duration, setDuration] = useState(0.5);
  const [easing, setEasing] = useState('ease-out');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm mb-6">
              <span className="animate-pulse">🔥</span>
              Create Viral Video Transitions
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Master Video <span className="gradient-text">Transitions</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Preview, customize, and learn how to create stunning transitions for your 
              TikTok, YouTube Shorts, and Instagram Reels
            </p>
          </div>

          {/* Main Editor Layout */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Left Column - Transition Selection */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <span>✨</span> Choose Your Transition
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {transitions.map((transition) => (
                    <TransitionCard
                      key={transition.id}
                      transition={transition}
                      isSelected={selectedTransition === transition.id}
                      onSelect={setSelectedTransition}
                      duration={duration}
                      easing={easing}
                    />
                  ))}
                </div>
              </div>

              {/* Settings Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <TransitionSettings
                  duration={duration}
                  easing={easing}
                  onDurationChange={setDuration}
                  onEasingChange={setEasing}
                />
                <CodeExport
                  transitionType={selectedTransition}
                  duration={duration}
                  easing={easing}
                />
              </div>
            </div>

            {/* Right Column - Preview */}
            <div className="space-y-6">
              <PreviewPlayer
                transitionType={selectedTransition}
                duration={duration}
                easing={easing}
              />

              {/* Quick Stats */}
              <div className="bg-slate-800/80 backdrop-blur rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4">📊 Quick Reference</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Selected</span>
                    <span className="text-white font-medium flex items-center gap-2">
                      {transitions.find(t => t.id === selectedTransition)?.icon}
                      {transitions.find(t => t.id === selectedTransition)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Duration</span>
                    <span className="text-white font-medium">{duration}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Easing</span>
                    <span className="text-white font-medium text-sm">{easing.split('(')[0]}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Best For</span>
                    <span className="text-purple-400 text-sm">
                      {duration < 0.4 ? 'Fast/Gaming' : duration < 0.7 ? 'General' : 'Cinematic'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <Examples />

      {/* Tutorial Section */}
      <Tutorial />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🎬</span>
                </div>
                <span className="text-xl font-bold text-white">TransitionPro</span>
              </div>
              <p className="text-slate-400 text-sm">
                Create stunning video transitions for your social media content. 
                Preview, learn, and export.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Transition Library</a></li>
                <li><a href="#tutorial" className="hover:text-purple-400 transition-colors">Beginner Guide</a></li>
                <li><a href="#examples" className="hover:text-purple-400 transition-colors">Examples</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Pro Tips</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>⚡ Sync transitions to music beats</li>
                <li>🎯 Use 2-3 transitions per video</li>
                <li>📱 Preview on mobile before posting</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-500 text-sm">
              Made with 💜 for content creators | Practice and master video transitions
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
