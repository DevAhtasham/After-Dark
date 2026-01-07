import { useState } from 'react';
import { Menu, Users, Briefcase, MapPin, RotateCcw, Save } from 'lucide-react';
import StatsPanel from './StatsPanel';
import ActionPanel from './ActionPanel';
import CareerPanel from './CareerPanel';
import RelationshipPanel from './RelationshipPanel';

export default function GameUI({
  gameState,
  currentLocation,
  availableActions,
  onAction,
  onAgeUp,
  onLocationChange,
  onCareerSelect,
  onReset,
}) {
  const [showCareerPanel, setShowCareerPanel] = useState(false);
  const [showRelationshipPanel, setShowRelationshipPanel] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const canAgeUp = gameState.dayCount >= 365;

  return (
    <>
      <div className="fixed top-4 left-4 right-4 flex items-start gap-4 z-10 pointer-events-none">
        <div className="pointer-events-auto w-80">
          <StatsPanel
            stats={gameState.stats}
            character={gameState.character}
            career={gameState.career}
            money={gameState.stats.money}
          />
        </div>

        <div className="flex-1" />

        <div className="pointer-events-auto">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-3 bg-dark/90 backdrop-blur-lg rounded-xl border border-purple-500/20 hover:border-primary transition"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>

          {showMenu && (
            <div className="mt-2 bg-dark/90 backdrop-blur-lg rounded-xl border border-purple-500/20 p-2 space-y-2">
              <button
                onClick={() => {
                  setShowRelationshipPanel(true);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 bg-darker hover:bg-primary/20 rounded-lg text-white flex items-center gap-2 transition"
              >
                <Users className="w-4 h-4" />
                Relationships ({gameState.relationships.length})
              </button>

              {gameState.character.age >= 18 && (
                <button
                  onClick={() => {
                    setShowCareerPanel(true);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 bg-darker hover:bg-primary/20 rounded-lg text-white flex items-center gap-2 transition"
                >
                  <Briefcase className="w-4 h-4" />
                  Careers
                </button>
              )}

              <button
                onClick={() => {
                  if (confirm('Reset game? All progress will be lost.')) {
                    onReset();
                    setShowMenu(false);
                  }
                }}
                className="w-full px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 flex items-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Game
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-4 left-4 right-4 flex gap-4 z-10 pointer-events-none">
        <div className="pointer-events-auto w-80">
          <ActionPanel
            location={currentLocation}
            availableActions={availableActions}
            onAction={onAction}
            onAgeUp={onAgeUp}
            canAgeUp={canAgeUp}
          />
        </div>

        <div className="flex-1" />

        <div className="pointer-events-auto bg-dark/90 backdrop-blur-lg rounded-xl p-4 border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-white font-semibold">Current Location</span>
          </div>
          <p className="text-2xl font-bold text-primary">{currentLocation.name}</p>
          <p className="text-sm text-gray-400 mt-1">
            Day {gameState.dayCount} • Click buildings to travel
          </p>
        </div>
      </div>

      {showCareerPanel && (
        <CareerPanel
          age={gameState.character.age}
          stats={gameState.stats}
          money={gameState.stats.money}
          currentCareer={gameState.career}
          onSelectCareer={(career) => {
            onCareerSelect(career);
            setShowCareerPanel(false);
          }}
          onClose={() => setShowCareerPanel(false)}
        />
      )}

      {showRelationshipPanel && (
        <RelationshipPanel
          relationships={gameState.relationships}
          onClose={() => setShowRelationshipPanel(false)}
        />
      )}
    </>
  );
}
