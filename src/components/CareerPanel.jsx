import { Briefcase, TrendingUp, AlertCircle } from 'lucide-react';
import { CAREERS, getAvailableCareers } from '../data/careers';

export default function CareerPanel({ age, stats, money, currentCareer, onSelectCareer, onClose }) {
  const availableCareers = getAvailableCareers(age, stats, money);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="max-w-4xl w-full bg-gradient-to-br from-dark to-darker rounded-2xl p-6 shadow-2xl border border-purple-500/30 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-primary" />
            Career Opportunities
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {currentCareer && (
          <div className="mb-6 p-4 bg-primary/20 border border-primary rounded-lg">
            <p className="text-white">
              <strong>Current Career:</strong> {currentCareer.name}
            </p>
            <p className="text-gray-300 text-sm">
              Salary: ${currentCareer.salary.toLocaleString()}/month
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(CAREERS).map((career) => {
            const isAvailable = availableCareers.some(c => c.id === career.id);
            const isCurrent = currentCareer?.id === career.id;

            return (
              <div
                key={career.id}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isCurrent
                    ? 'border-primary bg-primary/20'
                    : isAvailable
                    ? 'border-purple-500/30 bg-darker hover:border-primary/50'
                    : 'border-gray-700 bg-gray-900/50 opacity-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-white">{career.name}</h3>
                  {career.isControversial && (
                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-3">{career.description}</p>

                <div className="space-y-1 text-sm mb-3">
                  <p className="text-green-400">
                    💰 ${career.salary.toLocaleString()}/month
                  </p>
                  <p className="text-purple-400">⭐ Fame: +{career.fameImpact}</p>
                  <p className={career.reputationImpact >= 0 ? 'text-blue-400' : 'text-red-400'}>
                    👤 Reputation: {career.reputationImpact > 0 ? '+' : ''}{career.reputationImpact}
                  </p>
                  <p className="text-gray-400">😰 Stress: {career.stressLevel}</p>
                </div>

                {!isAvailable && (
                  <div className="text-xs text-red-400 mb-2">
                    Requirements not met:
                    {career.requirements.education && stats.education < career.requirements.education && (
                      <span className="block">• Education: {career.requirements.education}</span>
                    )}
                    {career.requirements.creativity && stats.creativity < career.requirements.creativity && (
                      <span className="block">• Creativity: {career.requirements.creativity}</span>
                    )}
                    {career.requirements.fitness && stats.fitness < career.requirements.fitness && (
                      <span className="block">• Fitness: {career.requirements.fitness}</span>
                    )}
                    {career.requirements.money && money < career.requirements.money && (
                      <span className="block">• Money: ${career.requirements.money.toLocaleString()}</span>
                    )}
                  </div>
                )}

                {isAvailable && !isCurrent && (
                  <button
                    onClick={() => onSelectCareer(career)}
                    className="w-full py-2 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition"
                  >
                    Apply
                  </button>
                )}

                {isCurrent && (
                  <div className="text-center py-2 text-primary font-semibold">
                    ✓ Current Job
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
