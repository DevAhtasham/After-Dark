import { useState } from 'react';
import { User, UserCircle } from 'lucide-react';

export default function CharacterSelect({ onComplete }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState(null);

  const handleStart = () => {
    if (name && gender) {
      onComplete({ name, gender });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-darker via-dark to-purple-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-dark/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20">
        <h1 className="text-5xl font-bold text-center mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          After Dark
        </h1>
        <p className="text-center text-gray-400 mb-8">Life Simulation</p>

        <div className="space-y-6">
          <div>
            <label className="block text-white mb-2 font-semibold">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full px-4 py-3 bg-darker border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition"
              maxLength={20}
            />
          </div>

          <div>
            <label className="block text-white mb-3 font-semibold">Choose Gender</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setGender('MALE')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  gender === 'MALE'
                    ? 'border-primary bg-primary/20 scale-105'
                    : 'border-purple-500/30 bg-darker hover:border-primary/50'
                }`}
              >
                <User className="w-12 h-12 mx-auto mb-2 text-primary" />
                <p className="text-white font-semibold">Boy</p>
              </button>

              <button
                onClick={() => setGender('FEMALE')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  gender === 'FEMALE'
                    ? 'border-secondary bg-secondary/20 scale-105'
                    : 'border-purple-500/30 bg-darker hover:border-secondary/50'
                }`}
              >
                <UserCircle className="w-12 h-12 mx-auto mb-2 text-secondary" />
                <p className="text-white font-semibold">Girl</p>
              </button>
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={!name || !gender}
            className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-105"
          >
            Start Your Life
          </button>
        </div>

        <div className="mt-8 p-4 bg-darker/50 rounded-lg border border-yellow-500/30">
          <p className="text-yellow-400 text-sm text-center">
            ⚠️ This game contains mature themes. Adult content unlocks at age 18+
          </p>
        </div>
      </div>
    </div>
  );
}
