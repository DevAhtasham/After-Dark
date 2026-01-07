import { Heart, Users, X } from 'lucide-react';

export default function RelationshipPanel({ relationships, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="max-w-3xl w-full bg-gradient-to-br from-dark to-darker rounded-2xl p-6 shadow-2xl border border-purple-500/30 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <Users className="w-8 h-8 text-secondary" />
            Relationships
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {relationships.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No relationships yet</p>
            <p className="text-sm text-gray-500 mt-2">
              Visit the Cafe or Entertainment District to meet people
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {relationships.map((rel) => (
              <div
                key={rel.id}
                className="p-4 bg-darker rounded-xl border border-purple-500/20"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{rel.name}</h3>
                    <p className="text-sm text-gray-400">
                      {rel.age} years old • {rel.gender === 'male' ? '♂' : '♀'}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rel.type === 'MARRIED'
                        ? 'bg-pink-500/20 text-pink-400'
                        : rel.type === 'DATING'
                        ? 'bg-red-500/20 text-red-400'
                        : rel.type === 'ROMANTIC'
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {rel.type}
                  </span>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-400">Relationship</span>
                      <span className="text-white font-semibold">{rel.relationshipLevel}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-red-500 rounded-full transition-all"
                        style={{ width: `${rel.relationshipLevel}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-dark/50 p-2 rounded">
                      <span className="text-gray-400">Attraction:</span>
                      <span className="text-white ml-2">{rel.attraction}%</span>
                    </div>
                    <div className="bg-dark/50 p-2 rounded">
                      <span className="text-gray-400">Compatibility:</span>
                      <span className="text-white ml-2">{rel.compatibility}%</span>
                    </div>
                  </div>

                  {rel.status === 'STRAINED' && (
                    <p className="text-yellow-400 text-sm">⚠️ Relationship is strained</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
