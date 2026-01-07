import { Heart, Smile, DollarSign, Star, Brain, BookOpen, Dumbbell, Palette } from 'lucide-react';

const StatBar = ({ label, value, icon: Icon, color }) => {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4" style={{ color }} />
          <span className="text-gray-300">{label}</span>
        </div>
        <span className="text-white font-semibold">{value}</span>
      </div>
      <div className="w-full bg-darker rounded-full h-2 overflow-hidden">
        <div
          className="h-full transition-all duration-500 rounded-full"
          style={{
            width: `${value}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

export default function StatsPanel({ stats, character, career, money }) {
  return (
    <div className="bg-dark/90 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
        <div>
          <h2 className="text-xl font-bold text-white">{character.name}</h2>
          <p className="text-sm text-gray-400">
            Age {character.age} • {character.agePhase}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-green-400">${money.toLocaleString()}</p>
          {career && <p className="text-xs text-gray-400">{career.name}</p>}
        </div>
      </div>

      <div className="space-y-3">
        <StatBar label="Health" value={stats.health} icon={Heart} color="#ef4444" />
        <StatBar label="Happiness" value={stats.happiness} icon={Smile} color="#fbbf24" />
        <StatBar label="Reputation" value={stats.reputation} icon={Star} color="#8b5cf6" />
        <StatBar label="Mental Health" value={stats.mentalHealth} icon={Brain} color="#06b6d4" />
        <StatBar label="Education" value={stats.education} icon={BookOpen} color="#3b82f6" />
        <StatBar label="Fitness" value={stats.fitness} icon={Dumbbell} color="#10b981" />
        <StatBar label="Creativity" value={stats.creativity} icon={Palette} color="#ec4899" />
      </div>
    </div>
  );
}
