export const GAME_PHASES = {
  CHARACTER_SELECT: 'CHARACTER_SELECT',
  PLAYING: 'PLAYING',
  EVENT: 'EVENT',
  PAUSED: 'PAUSED'
};

export const AGE_PHASES = {
  CHILD: 'CHILD',
  TEEN: 'TEEN',
  ADULT: 'ADULT'
};

export const GENDERS = {
  MALE: 'MALE',
  FEMALE: 'FEMALE'
};

export const getAgePhase = (age) => {
  if (age < 13) return AGE_PHASES.CHILD;
  if (age < 18) return AGE_PHASES.TEEN;
  return AGE_PHASES.ADULT;
};

export const createInitialState = () => ({
  gamePhase: GAME_PHASES.CHARACTER_SELECT,
  character: {
    name: '',
    gender: null,
    age: 0,
    agePhase: AGE_PHASES.CHILD,
  },
  stats: {
    health: 100,
    happiness: 80,
    money: 0,
    reputation: 50,
    mentalHealth: 80,
    education: 0,
    fitness: 50,
    creativity: 50,
  },
  career: null,
  relationships: [],
  currentLocation: 'HOME',
  eventHistory: [],
  achievements: [],
  dayCount: 0,
});

export class GameStateManager {
  constructor() {
    this.state = this.loadState() || createInitialState();
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  getState() {
    return this.state;
  }

  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.saveState();
    this.notify();
  }

  updateCharacter(updates) {
    this.state.character = { ...this.state.character, ...updates };
    this.saveState();
    this.notify();
  }

  updateStats(updates) {
    const newStats = { ...this.state.stats };
    Object.keys(updates).forEach(key => {
      newStats[key] = Math.max(0, Math.min(100, newStats[key] + updates[key]));
    });
    this.state.stats = newStats;
    this.saveState();
    this.notify();
  }

  setStats(updates) {
    this.state.stats = { ...this.state.stats, ...updates };
    this.saveState();
    this.notify();
  }

  ageUp() {
    const newAge = this.state.character.age + 1;
    const newPhase = getAgePhase(newAge);
    this.state.character.age = newAge;
    this.state.character.agePhase = newPhase;
    this.state.dayCount += 365;
    this.saveState();
    this.notify();
    return newPhase;
  }

  advanceDay() {
    this.state.dayCount += 1;
    this.saveState();
    this.notify();
  }

  addRelationship(person) {
    this.state.relationships.push(person);
    this.saveState();
    this.notify();
  }

  updateRelationship(personId, updates) {
    const index = this.state.relationships.findIndex(r => r.id === personId);
    if (index !== -1) {
      this.state.relationships[index] = { 
        ...this.state.relationships[index], 
        ...updates 
      };
      this.saveState();
      this.notify();
    }
  }

  setCareer(career) {
    this.state.career = career;
    this.saveState();
    this.notify();
  }

  setLocation(location) {
    this.state.currentLocation = location;
    this.saveState();
    this.notify();
  }

  addEventToHistory(event) {
    this.state.eventHistory.push({
      ...event,
      timestamp: Date.now(),
      age: this.state.character.age,
    });
    this.saveState();
    this.notify();
  }

  saveState() {
    try {
      localStorage.setItem('afterDarkGameState', JSON.stringify(this.state));
    } catch (e) {
      console.error('Failed to save game state:', e);
    }
  }

  loadState() {
    try {
      const saved = localStorage.getItem('afterDarkGameState');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error('Failed to load game state:', e);
      return null;
    }
  }

  resetGame() {
    this.state = createInitialState();
    this.saveState();
    this.notify();
  }
}

export const gameStateManager = new GameStateManager();
