import { X } from 'lucide-react';

export default function EventModal({ event, onChoice, onClose }) {
  if (!event) return null;

  const handleChoice = (choice, index) => {
    onChoice(choice, index);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="max-w-2xl w-full bg-gradient-to-br from-dark to-darker rounded-2xl p-6 shadow-2xl border border-purple-500/30 animate-fadeIn">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">{event.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          {event.description}
        </p>

        <div className="space-y-3">
          {event.choices.map((choice, index) => (
            <button
              key={index}
              onClick={() => handleChoice(choice, index)}
              className="w-full p-4 bg-darker hover:bg-primary/20 border border-purple-500/30 hover:border-primary rounded-lg text-left transition-all group"
            >
              <p className="text-white font-semibold mb-2 group-hover:text-primary transition">
                {choice.text}
              </p>
              {choice.effects && (
                <div className="flex flex-wrap gap-2">
                  {Object.entries(choice.effects).map(([key, value]) => (
                    <span
                      key={key}
                      className={`text-xs px-2 py-1 rounded ${
                        value > 0
                          ? 'bg-green-500/20 text-green-400'
                          : value < 0
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {key}: {value > 0 ? '+' : ''}{value}
                    </span>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>

        {event.fadeToBlack && (
          <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <p className="text-purple-300 text-sm text-center">
              ✨ Intimate moment (fade to black)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
