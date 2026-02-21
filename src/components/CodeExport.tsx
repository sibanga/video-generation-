import { useState } from 'react';
import { TransitionType } from '../types';
import { transitions } from '../data/transitions';

interface CodeExportProps {
  transitionType: TransitionType;
  duration: number;
  easing: string;
}

export function CodeExport({ transitionType, duration, easing }: CodeExportProps) {
  const [activeTab, setActiveTab] = useState<'css' | 'capcut' | 'premiere'>('css');
  const [copied, setCopied] = useState(false);

  const transitionInfo = transitions.find(t => t.id === transitionType);

  const cssCode = `/* ${transitionInfo?.name} Transition */
@keyframes ${transitionType} {
  0% { 
    transform: ${getStartTransform(transitionType)};
    opacity: 1;
  }
  50% { 
    transform: ${getMidTransform(transitionType)};
    opacity: 0;
  }
  100% { 
    transform: ${getEndTransform(transitionType)};
    opacity: 1;
  }
}

.transition-${transitionType} {
  animation: ${transitionType} ${duration}s ${easing};
}

/* Usage: Add class to element when transitioning */
/* JavaScript: element.classList.add('transition-${transitionType}') */`;

  const capcutInstructions = `📱 CapCut Instructions for ${transitionInfo?.name}:

1. Import your video clips into CapCut
2. Place clips on timeline side by side
3. Tap on the transition point between clips
4. Go to "Transition" tab at bottom
5. ${getCapcutTransition(transitionType)}
6. Adjust duration to ${duration}s
7. Preview and export!

💡 Pro Tip: Sync transitions to beat markers for viral content`;

  const premiereInstructions = `🎬 Premiere Pro Instructions for ${transitionInfo?.name}:

1. Import clips to timeline
2. Go to Effects Panel (Window > Effects)
3. Navigate to Video Transitions folder
4. ${getPremiereTransition(transitionType)}
5. Drag transition to cut point between clips
6. Double-click transition to adjust:
   - Duration: ${duration} seconds
   - Alignment: Center at Cut
7. Add easing: Right-click > Ease In/Out

💡 Keyboard Shortcut: Ctrl+D to apply default transition`;

  const handleCopy = () => {
    const text = activeTab === 'css' ? cssCode : activeTab === 'capcut' ? capcutInstructions : premiereInstructions;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur rounded-xl p-6 border border-slate-700">
      <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>💻</span> Export & Instructions
      </h2>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {[
          { id: 'css', label: 'CSS Code', icon: '🎨' },
          { id: 'capcut', label: 'CapCut', icon: '📱' },
          { id: 'premiere', label: 'Premiere', icon: '🎬' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-purple-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code/Instructions Display */}
      <div className="relative">
        <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto text-sm text-slate-300 font-mono max-h-64 overflow-y-auto">
          {activeTab === 'css' && cssCode}
          {activeTab === 'capcut' && capcutInstructions}
          {activeTab === 'premiere' && premiereInstructions}
        </pre>
        
        <button
          onClick={handleCopy}
          className={`absolute top-2 right-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            copied
              ? 'bg-green-500 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>
    </div>
  );
}

function getStartTransform(type: TransitionType): string {
  switch (type) {
    case 'zoom-in':
    case 'zoom-out':
      return 'scale(1)';
    case 'spin':
    case 'rotate-scale':
      return 'rotate(0deg) scale(1)';
    case 'slide-left':
    case 'slide-right':
      return 'translateX(0)';
    case 'slide-up':
    case 'slide-down':
      return 'translateY(0)';
    default:
      return 'none';
  }
}

function getMidTransform(type: TransitionType): string {
  switch (type) {
    case 'zoom-in':
      return 'scale(1.5)';
    case 'zoom-out':
      return 'scale(0.3)';
    case 'spin':
      return 'rotate(180deg) scale(0)';
    case 'rotate-scale':
      return 'rotate(180deg) scale(0)';
    case 'slide-left':
      return 'translateX(-100%)';
    case 'slide-right':
      return 'translateX(100%)';
    case 'slide-up':
      return 'translateY(-100%)';
    case 'slide-down':
      return 'translateY(100%)';
    default:
      return 'none';
  }
}

function getEndTransform(type: TransitionType): string {
  switch (type) {
    case 'zoom-in':
    case 'zoom-out':
      return 'scale(1)';
    case 'spin':
      return 'rotate(360deg) scale(1)';
    case 'rotate-scale':
      return 'rotate(360deg) scale(1)';
    case 'slide-left':
    case 'slide-right':
      return 'translateX(0)';
    case 'slide-up':
    case 'slide-down':
      return 'translateY(0)';
    default:
      return 'none';
  }
}

function getCapcutTransition(type: TransitionType): string {
  switch (type) {
    case 'zoom-in':
    case 'zoom-out':
      return 'Select "Zoom" from Basic category';
    case 'spin':
    case 'rotate-scale':
      return 'Select "Rotate" or "Spin" from Basic category';
    case 'slide-left':
    case 'slide-right':
      return 'Select "Slide" from Basic category, set direction';
    case 'slide-up':
    case 'slide-down':
      return 'Select "Push" from Basic category';
    case 'blur':
      return 'Select "Blur" from Fade category';
    case 'flash':
      return 'Select "Flash White" from Light category';
    case 'glitch':
      return 'Select "Glitch" from Stylize category';
    case 'fade':
      return 'Select "Fade" from Basic category';
    default:
      return 'Browse transitions for similar effect';
  }
}

function getPremiereTransition(type: TransitionType): string {
  switch (type) {
    case 'zoom-in':
    case 'zoom-out':
      return 'Look in: Video Transitions > Zoom > Cross Zoom';
    case 'spin':
    case 'rotate-scale':
      return 'Look in: Video Transitions > 3D Motion > Spin';
    case 'slide-left':
    case 'slide-right':
      return 'Look in: Video Transitions > Slide > Push';
    case 'slide-up':
    case 'slide-down':
      return 'Look in: Video Transitions > Slide > Push';
    case 'blur':
      return 'Use: Video Transitions > Dissolve > Film Dissolve + Blur effect';
    case 'flash':
      return 'Look in: Video Transitions > Dissolve > Dip to White';
    case 'glitch':
      return 'Use third-party preset or create with Wave Warp + RGB Split';
    case 'fade':
      return 'Look in: Video Transitions > Dissolve > Cross Dissolve';
    default:
      return 'Browse Video Transitions folder';
  }
}
