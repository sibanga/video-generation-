export function Tutorial() {
  const steps = [
    {
      number: 1,
      title: 'Understanding Video Transitions',
      icon: '📚',
      content: `Video transitions are effects that help you smoothly move from one clip to another. 
      They add professional polish to your videos and can convey different moods or timing.`,
      tips: [
        'Use quick transitions (0.2-0.5s) for energetic, fast-paced content',
        'Use slower transitions (1-2s) for cinematic, emotional content',
        'Match your transition style to your music beat'
      ]
    },
    {
      number: 2,
      title: 'Choosing the Right Transition',
      icon: '🎯',
      content: `Different transitions work better for different scenarios:`,
      tips: [
        '🔍 Zoom: Great for revealing new scenes or emphasizing action',
        '🔄 Spin: Perfect for dynamic, energetic transitions',
        '⬅️ Slide: Clean, professional look for tutorials or vlogs',
        '⚡ Flash: Creates impact, good for beat drops',
        '📺 Glitch: Adds a tech/gaming vibe'
      ]
    },
    {
      number: 3,
      title: 'Timing Your Transitions',
      icon: '⏱️',
      content: `Timing is everything! The duration of your transition affects the feel:`,
      tips: [
        'Fast (0.2-0.3s): Action sports, gaming, fast music',
        'Medium (0.4-0.7s): Most common, balanced feel',
        'Slow (0.8-1.5s): Emotional moments, dramatic reveals',
        'Sync to music beats for best results'
      ]
    },
    {
      number: 4,
      title: 'Easing Functions Explained',
      icon: '📈',
      content: `Easing determines HOW the animation progresses over time:`,
      tips: [
        'Ease: Starts slow, speeds up, then slows down',
        'Ease-In: Starts slow, then speeds up',
        'Ease-Out: Starts fast, then slows down',
        'Linear: Constant speed throughout',
        'Bounce: Adds a playful bounce effect'
      ]
    },
    {
      number: 5,
      title: 'Creating in Video Editors',
      icon: '🎬',
      content: `How to recreate these transitions in popular editors:`,
      tips: [
        'CapCut: Use "Effects" > "Video Effects" > "Basic"',
        'Premiere Pro: Use "Video Transitions" folder in Effects panel',
        'DaVinci Resolve: Use "Video Transitions" in Effects Library',
        'After Effects: Create keyframe animations for custom effects',
        'InShot: Use transition button between clips'
      ]
    },
    {
      number: 6,
      title: 'Pro Tips for Viral Videos',
      icon: '🚀',
      content: `Take your transitions to the next level:`,
      tips: [
        'Match transitions to music beats precisely',
        "Don't overuse transitions - sometimes a simple cut is better",
        'Use motion blur for smoother fast transitions',
        'Combine transitions with zoom or movement',
        'Add sound effects to enhance transitions',
        'Keep consistency - stick to 2-3 transition types per video'
      ]
    }
  ];

  return (
    <section id="tutorial" className="py-16 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            📖 Complete Beginner's Guide
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Learn everything about video transitions, from basic concepts to pro techniques
          </p>
        </div>

        <div className="grid gap-6 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-purple-400 bg-purple-500/20 px-2 py-1 rounded">
                      STEP {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 mb-4">{step.content}</p>
                  <ul className="space-y-2">
                    {step.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300">
                        <span className="text-purple-400 mt-1">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
