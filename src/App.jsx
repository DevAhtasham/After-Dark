import { useState, useEffect, useCallback } from 'react';
import CharacterSelect from './components/CharacterSelect';
import GameWorld from './scenes/GameWorld';
import EventModal from './components/EventModal';
import CareerPanel from './components/CareerPanel';
import RelationshipPanel from './components/RelationshipPanel';
import { StatsHUD, TimeDisplay } from './ui/MinimalHUD';
import { FloatingActionMenu, QuickActions } from './ui/FloatingMenu';
import { Minimap } from './ui/Minimap';
import { Crosshair, FPSControls, SettingsButton } from './ui/Crosshair';
import { gameStateManager, GAME_PHASES, AGE_PHASES } from './systems/GameState';
import { generateEvent } from './data/events';
import { generatePerson, createRelationship } from './systems/RelationshipSystem';
import { applyCareerEffects } from './data/careers';

function App() {
  const [gameState, setGameState] = useState(gameStateManager.getState());
  const [currentEvent, setCurrentEvent] = useState(null);
  const [nearBuilding, setNearBuilding] = useState(null);
  const [playerPosition, setPlayerPosition] = useState([0, 0, 10]);
  const [timeOfDay, setTimeOfDay] = useState(10);
  const [showCareerPanel, setShowCareerPanel] = useState(false);
  const [showRelationshipPanel, setShowRelationshipPanel] = useState(false);
  const [isPointerLocked, setIsPointerLocked] = useState(false);
  const [hasLockedOnce, setHasLockedOnce] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const handleLockChange = () => {
      const locked = document.pointerLockElement !== null;
      setIsPointerLocked(locked);
      if (locked && !hasLockedOnce) {
        setHasLockedOnce(true);
      }
    };
    document.addEventListener('pointerlockchange', handleLockChange);
    return () => document.removeEventListener('pointerlockchange', handleLockChange);
  }, [hasLockedOnce]);

  useEffect(() => {
    const unsubscribe = gameStateManager.subscribe((newState) => {
      setGameState(newState);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setTimeOfDay(prev => {
        const newTime = prev + 0.5;
        return newTime >= 24 ? 0 : newTime;
      });
    }, 30000);

    return () => clearInterval(timeInterval);
  }, []);

  const handleCharacterCreate = ({ name, gender }) => {
    gameStateManager.updateCharacter({
      name,
      gender,
      age: 5,
      agePhase: AGE_PHASES.CHILD,
    });
    gameStateManager.setState({ gamePhase: GAME_PHASES.PLAYING });
  };

  const handleAction = useCallback((action, effects) => {
    if (effects.money && gameState.stats.money + effects.money < 0) {
      return;
    }

    const updates = { ...effects };
    if (gameState.career && action === 'WORK') {
      updates.money = gameState.career.salary;
    }

    gameStateManager.updateStats(updates);
    gameStateManager.advanceDay();

    setTimeOfDay(prev => {
      const newTime = prev + 2;
      return newTime >= 24 ? newTime - 24 : newTime;
    });

    if (Math.random() < 0.25) {
      triggerRandomEvent();
    }

    if (action === 'MEET_PEOPLE' || action === 'DATE' || action === 'PARTY' || action === 'NIGHTLIFE') {
      if (Math.random() < 0.4) {
        const person = generatePerson(gameState.character.agePhase);
        const relationship = createRelationship(person);
        gameStateManager.addRelationship(relationship);
      }
    }
  }, [gameState.stats.money, gameState.career, gameState.character.agePhase]);

  const handleAgeUp = useCallback(() => {
    const newPhase = gameStateManager.ageUp();
    triggerRandomEvent();
  }, []);

  const triggerRandomEvent = () => {
    const state = gameStateManager.getState();
    const event = generateEvent(
      state.character.age,
      state.character.agePhase,
      state.stats,
      state.relationships,
      state.career
    );

    if (event) {
      setCurrentEvent(event);
    }
  };

  const handleEventChoice = (choice, index) => {
    if (choice.effects) {
      gameStateManager.updateStats(choice.effects);
    }

    if (choice.relationshipChance && Math.random() < choice.relationshipChance) {
      const person = generatePerson(gameState.character.agePhase);
      const relationship = createRelationship(person);
      gameStateManager.addRelationship(relationship);
    }

    if (choice.relationshipEffect && gameState.relationships.length > 0) {
      const rel = gameState.relationships[0];
      if (choice.relationshipEffect === 'END') {
        gameStateManager.setState({
          relationships: gameState.relationships.filter(r => r.id !== rel.id)
        });
      } else if (choice.relationshipEffect === 'MARRIED') {
        gameStateManager.updateRelationship(rel.id, { type: 'MARRIED' });
      } else if (choice.relationshipEffect === 'IMPROVE') {
        gameStateManager.updateRelationship(rel.id, { 
          relationshipLevel: Math.min(100, rel.relationshipLevel + 10)
        });
      } else if (choice.relationshipEffect === 'STRAIN') {
        gameStateManager.updateRelationship(rel.id, { 
          relationshipLevel: Math.max(0, rel.relationshipLevel - 15),
          status: 'STRAINED'
        });
      }
    }

    if (choice.successChance) {
      if (Math.random() < choice.successChance) {
        if (choice.successEffects) {
          gameStateManager.updateStats(choice.successEffects);
        }
      } else {
        if (choice.failureEffects) {
          gameStateManager.updateStats(choice.failureEffects);
        }
      }
    }

    gameStateManager.addEventToHistory({
      eventId: currentEvent.id,
      title: currentEvent.title,
      choiceIndex: index,
    });

    setCurrentEvent(null);
  };

  const handleLocationChange = useCallback((locationId) => {
    gameStateManager.setLocation(locationId);
  }, []);

  const handleNearBuilding = useCallback((building) => {
    setNearBuilding(building);
  }, []);

  const handleCareerSelect = (career) => {
    gameStateManager.setCareer(career);
    const effects = applyCareerEffects(career, gameState.stats);
    gameStateManager.updateStats(effects);
    setShowCareerPanel(false);
  };

  if (gameState.gamePhase === GAME_PHASES.CHARACTER_SELECT) {
    return <CharacterSelect onComplete={handleCharacterCreate} />;
  }

  const canAgeUp = gameState.dayCount >= 365;
  const isAdult = gameState.character.age >= 18;

  return (
    <div className="w-screen h-screen bg-darker overflow-hidden">
      <GameWorld
        onLocationChange={handleLocationChange}
        onNearBuilding={handleNearBuilding}
        timeOfDay={timeOfDay}
        gender={gameState.character.gender}
      />

      <StatsHUD
        stats={gameState.stats}
        character={gameState.character}
        career={gameState.career}
      />

      <TimeDisplay timeOfDay={timeOfDay} dayCount={gameState.dayCount} />

      <QuickActions
        onOpenRelationships={() => setShowRelationshipPanel(true)}
        onOpenCareers={() => setShowCareerPanel(true)}
        isAdult={isAdult}
        relationshipCount={gameState.relationships.length}
      />

      <Minimap 
        playerPosition={playerPosition}
        currentLocation={gameState.currentLocation}
      />

      <Crosshair />
      {!hasLockedOnce && <FPSControls isLocked={isPointerLocked} showHelp={showHelp} />}
      <SettingsButton onClick={() => setShowHelp(!showHelp)} />
      {showHelp && <FPSControls isLocked={true} showHelp={true} />}

      <FloatingActionMenu
        nearBuilding={nearBuilding}
        onAction={handleAction}
        onAgeUp={handleAgeUp}
        canAgeUp={canAgeUp}
        currentLocation={gameState.currentLocation}
      />

      {currentEvent && (
        <EventModal
          event={currentEvent}
          onChoice={handleEventChoice}
          onClose={() => setCurrentEvent(null)}
        />
      )}

      {showCareerPanel && (
        <CareerPanel
          age={gameState.character.age}
          stats={gameState.stats}
          money={gameState.stats.money}
          currentCareer={gameState.career}
          onSelectCareer={handleCareerSelect}
          onClose={() => setShowCareerPanel(false)}
        />
      )}

      {showRelationshipPanel && (
        <RelationshipPanel
          relationships={gameState.relationships}
          onClose={() => setShowRelationshipPanel(false)}
        />
      )}
    </div>
  );
}

export default App;
