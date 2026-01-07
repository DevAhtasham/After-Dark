import { useState } from 'react';
import { 
  Home, School, Briefcase, Coffee, Heart, Activity, 
  Book, Dumbbell, Sparkles, Users, MapPin, X, ChevronUp
} from 'lucide-react';

const LOCATION_ACTIONS = {
  HOME: [
    { id: 'REST', label: 'Rest', icon: Home, effects: { health: 10, happiness: 5 }, description: 'Recover health' },
    { id: 'STUDY', label: 'Study', icon: Book, effects: { education: 15, happiness: -5 }, description: 'Learn something new' },
    { id: 'WORKOUT', label: 'Workout', icon: Dumbbell, effects: { fitness: 15, health: 5 }, description: 'Get stronger' },
    { id: 'RELAX', label: 'Relax', icon: Sparkles, effects: { happiness: 10, mentalHealth: 10 }, description: 'Reduce stress' },
  ],
  SCHOOL: [
    { id: 'ATTEND_CLASS', label: 'Attend Class', icon: School, effects: { education: 12 }, description: 'Learn at school' },
    { id: 'SOCIALIZE', label: 'Socialize', icon: Users, effects: { happiness: 10, reputation: 5 }, description: 'Make friends' },
  ],
  UNIVERSITY: [
    { id: 'ATTEND_LECTURE', label: 'Attend Lecture', icon: School, effects: { education: 15, creativity: 5 }, description: 'Higher education' },
    { id: 'STUDY', label: 'Study', icon: Book, effects: { education: 10 }, description: 'Study hard' },
    { id: 'PARTY', label: 'Party', icon: Sparkles, effects: { happiness: 20, money: -200 }, description: 'College party' },
  ],
  WORKPLACE: [
    { id: 'WORK', label: 'Work', icon: Briefcase, effects: { money: 1000, happiness: -5 }, description: 'Earn money' },
    { id: 'NETWORK', label: 'Network', icon: Users, effects: { reputation: 10 }, description: 'Build connections' },
  ],
  CAFE: [
    { id: 'MEET_PEOPLE', label: 'Meet People', icon: Users, effects: { happiness: 10 }, description: 'Socialize' },
    { id: 'DATE', label: 'Date', icon: Heart, effects: { happiness: 15, money: -200 }, description: 'Romantic date' },
    { id: 'RELAX', label: 'Relax', icon: Coffee, effects: { happiness: 10, money: -50 }, description: 'Enjoy coffee' },
  ],
  HOSPITAL: [
    { id: 'CHECKUP', label: 'Checkup', icon: Activity, effects: { health: 20, money: -500 }, description: 'Medical checkup' },
    { id: 'THERAPY', label: 'Therapy', icon: Activity, effects: { mentalHealth: 20, money: -300 }, description: 'Mental health' },
  ],
  ENTERTAINMENT: [
    { id: 'PARTY', label: 'Party', icon: Sparkles, effects: { happiness: 20, money: -300 }, description: 'Have fun' },
    { id: 'NIGHTLIFE', label: 'Nightlife', icon: Sparkles, effects: { happiness: 15, money: -400 }, description: 'Night out' },
  ],
};

export function FloatingActionMenu({ 
  nearBuilding, 
  onAction, 
  onAgeUp, 
  canAgeUp,
  currentLocation 
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  const actions = nearBuilding ? LOCATION_ACTIONS[nearBuilding.id] || [] : [];
  const locationName = nearBuilding?.id?.replace(/_/g, ' ') || 'Exploring';

  if (!nearBuilding && !canAgeUp) {
    return (
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20">
        <div className="bg-black/60 backdrop-blur-md rounded-xl px-6 py-3 border border-purple-500/30">
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span>Walk near a building to interact</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-full max-w-lg px-4">
      <div className="bg-black/80 backdrop-blur-md rounded-2xl border border-purple-500/30 overflow-hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-white font-semibold">{locationName}</span>
          </div>
          <ChevronUp 
            className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? '' : 'rotate-180'}`} 
          />
        </button>

        {isExpanded && (
          <div className="px-4 pb-4 space-y-2">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => onAction(action.id, action.effects)}
                  className="w-full p-3 bg-white/5 hover:bg-primary/20 rounded-xl flex items-center gap-3 transition group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white font-semibold">{action.label}</p>
                    <p className="text-xs text-gray-400">{action.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end max-w-[120px]">
                    {Object.entries(action.effects).map(([key, value]) => (
                      <span
                        key={key}
                        className={`text-xs px-2 py-0.5 rounded ${
                          value > 0
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {value > 0 ? '+' : ''}{value}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}

            {canAgeUp && (
              <button
                onClick={onAgeUp}
                className="w-full p-3 bg-gradient-to-r from-primary/30 to-secondary/30 hover:from-primary/50 hover:to-secondary/50 rounded-xl flex items-center gap-3 transition border border-primary/30"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/30 flex items-center justify-center">
                  <span className="text-xl">🎂</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-semibold">Age Up</p>
                  <p className="text-xs text-gray-400">Progress to next year</p>
                </div>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function QuickActions({ onOpenMenu, onOpenRelationships, onOpenCareers, isAdult, relationshipCount }) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-20">
      <div className="bg-black/60 backdrop-blur-md rounded-full px-2 py-1 border border-purple-500/30 flex items-center gap-1">
        <button
          onClick={onOpenRelationships}
          className="px-3 py-2 rounded-full hover:bg-white/10 transition flex items-center gap-2"
        >
          <Users className="w-4 h-4 text-pink-400" />
          <span className="text-sm text-white">{relationshipCount}</span>
        </button>
        
        {isAdult && (
          <button
            onClick={onOpenCareers}
            className="px-3 py-2 rounded-full hover:bg-white/10 transition flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-white">Career</span>
          </button>
        )}
      </div>
    </div>
  );
}
