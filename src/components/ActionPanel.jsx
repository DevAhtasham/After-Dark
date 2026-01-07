import { Home, School, Briefcase, Coffee, Heart, Activity, Book, Dumbbell, Sparkles, Calendar } from 'lucide-react';

const ACTION_ICONS = {
  REST: Home,
  STUDY: Book,
  WORKOUT: Dumbbell,
  RELAX: Sparkles,
  ATTEND_CLASS: School,
  ATTEND_LECTURE: School,
  SOCIALIZE: Coffee,
  WORK: Briefcase,
  NETWORK: Coffee,
  MEET_PEOPLE: Coffee,
  DATE: Heart,
  CHECKUP: Activity,
  THERAPY: Activity,
  PARTY: Sparkles,
  GAMBLE: Sparkles,
  NIGHTLIFE: Sparkles,
};

const ACTION_EFFECTS = {
  REST: { health: 10, happiness: 5, description: 'Recover health and relax' },
  STUDY: { education: 15, happiness: -5, mentalHealth: -5, description: 'Improve education' },
  WORKOUT: { fitness: 15, health: 5, happiness: 5, description: 'Get stronger and healthier' },
  RELAX: { happiness: 10, mentalHealth: 10, description: 'Reduce stress' },
  ATTEND_CLASS: { education: 10, description: 'Learn at school' },
  ATTEND_LECTURE: { education: 12, creativity: 5, description: 'Attend university lectures' },
  SOCIALIZE: { happiness: 10, reputation: 5, description: 'Make friends' },
  WORK: { money: 1000, happiness: -5, mentalHealth: -5, description: 'Earn money' },
  NETWORK: { reputation: 10, description: 'Build professional connections' },
  MEET_PEOPLE: { happiness: 10, description: 'Meet new people' },
  DATE: { happiness: 15, money: -200, description: 'Go on a date' },
  CHECKUP: { health: 20, money: -500, description: 'Medical checkup' },
  THERAPY: { mentalHealth: 20, money: -300, description: 'Mental health therapy' },
  PARTY: { happiness: 20, money: -300, health: -5, description: 'Party hard' },
  GAMBLE: { money: -500, description: 'Try your luck (risky)' },
  NIGHTLIFE: { happiness: 15, money: -400, description: 'Experience nightlife' },
};

export default function ActionPanel({ location, availableActions, onAction, onAgeUp, canAgeUp }) {
  const handleAction = (action) => {
    const effects = ACTION_EFFECTS[action];
    if (effects) {
      onAction(action, effects);
    }
  };

  return (
    <div className="bg-dark/90 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">{location.name}</h3>
        {canAgeUp && (
          <button
            onClick={onAgeUp}
            className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Age Up
          </button>
        )}
      </div>

      <p className="text-gray-400 text-sm mb-4">{location.description}</p>

      <div className="grid grid-cols-1 gap-2">
        {availableActions.map((action) => {
          const Icon = ACTION_ICONS[action] || Activity;
          const actionData = ACTION_EFFECTS[action];

          return (
            <button
              key={action}
              onClick={() => handleAction(action)}
              className="p-3 bg-darker hover:bg-primary/20 border border-purple-500/30 hover:border-primary rounded-lg text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <p className="text-white font-semibold">
                    {action.replace(/_/g, ' ')}
                  </p>
                  {actionData && (
                    <p className="text-xs text-gray-400">{actionData.description}</p>
                  )}
                </div>
              </div>
              {actionData && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {Object.entries(actionData).map(([key, value]) => {
                    if (key === 'description') return null;
                    return (
                      <span
                        key={key}
                        className={`text-xs px-2 py-0.5 rounded ${
                          value > 0
                            ? 'bg-green-500/20 text-green-400'
                            : value < 0
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {key}: {value > 0 ? '+' : ''}{value}
                      </span>
                    );
                  })}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
