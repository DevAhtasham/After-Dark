import { Heart, Smile, DollarSign, Brain, Dumbbell, BookOpen, Star } from 'lucide-react';

export function StatsHUD({ stats, character, career }) {
  return (
    <div className="fixed top-4 left-4 z-20">
      <div className="bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-purple-500/30 w-64">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-purple-500/20">
          <div>
            <h2 className="text-lg font-bold text-white">{character.name}</h2>
            <p className="text-xs text-gray-400">
              Age {character.age} • {character.agePhase}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-green-400">${stats.money.toLocaleString()}</p>
          </div>
        </div>

        <div className="space-y-2">
          <MiniStatBar icon={Heart} value={stats.health} color="#ef4444" label="HP" />
          <MiniStatBar icon={Smile} value={stats.happiness} color="#fbbf24" label="Joy" />
          <MiniStatBar icon={Brain} value={stats.mentalHealth} color="#06b6d4" label="Mind" />
          <MiniStatBar icon={Star} value={stats.reputation} color="#8b5cf6" label="Rep" />
        </div>

        {career && (
          <div className="mt-3 pt-2 border-t border-purple-500/20">
            <p className="text-xs text-gray-400">Career</p>
            <p className="text-sm text-primary font-semibold">{career.name}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniStatBar({ icon: Icon, value, color, label }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 flex-shrink-0" style={{ color }} />
      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-300 rounded-full"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-gray-400 w-8">{value}</span>
    </div>
  );
}

export function TimeDisplay({ timeOfDay, dayCount }) {
  const getTimeString = (time) => {
    const hours = Math.floor(time);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:00 ${period}`;
  };

  const getTimeIcon = (time) => {
    if (time >= 6 && time < 12) return '🌅';
    if (time >= 12 && time < 17) return '☀️';
    if (time >= 17 && time < 20) return '🌆';
    return '🌙';
  };

  return (
    <div className="fixed top-4 right-4 z-20">
      <div className="bg-black/60 backdrop-blur-md rounded-xl px-4 py-2 border border-purple-500/30">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getTimeIcon(timeOfDay)}</span>
          <div>
            <p className="text-white font-semibold">{getTimeString(timeOfDay)}</p>
            <p className="text-xs text-gray-400">Day {dayCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ControlsHint() {
  return (
    <div className="fixed bottom-4 right-4 z-20">
      <div className="bg-black/60 backdrop-blur-md rounded-xl px-4 py-3 border border-purple-500/30">
        <div className="space-y-1 text-xs text-gray-400">
          <p><span className="text-white font-semibold">WASD</span> - Move</p>
          <p><span className="text-white font-semibold">Shift</span> - Run</p>
          <p><span className="text-white font-semibold">Right Click + Drag</span> - Camera</p>
          <p><span className="text-white font-semibold">Scroll</span> - Zoom</p>
        </div>
      </div>
    </div>
  );
}
