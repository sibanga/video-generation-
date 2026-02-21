import { easingOptions } from '../data/transitions';

interface TransitionSettingsProps {
  duration: number;
  easing: string;
  onDurationChange: (duration: number) => void;
  onEasingChange: (easing: string) => void;
}

export function TransitionSettings({
  duration,
  easing,
  onDurationChange,
  onEasingChange,
}: TransitionSettingsProps) {
  return (
    <div className="bg-slate-800/80 backdrop-blur rounded-xl p-6 border border-slate-700">
      <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>⚙️</span> Transition Settings
      </h2>

      <div className="space-y-4">
        {/* Duration Slider */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Duration: <span className="text-purple-400">{duration.toFixed(1)}s</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="2"
            step="0.1"
            value={duration}
            onChange={(e) => onDurationChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Fast (0.2s)</span>
            <span>Slow (2s)</span>
          </div>
        </div>

        {/* Easing Dropdown */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Easing Function
          </label>
          <select
            value={easing}
            onChange={(e) => onEasingChange(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {easingOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
