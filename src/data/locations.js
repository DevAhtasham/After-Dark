export const LOCATIONS = {
  HOME: {
    id: 'HOME',
    name: 'Home',
    description: 'Your safe space',
    position: [0, 0, 0],
    color: '#4ade80',
    availableActions: ['REST', 'STUDY', 'WORKOUT', 'RELAX'],
  },
  SCHOOL: {
    id: 'SCHOOL',
    name: 'School',
    description: 'Learn and grow',
    position: [-15, 0, -10],
    color: '#60a5fa',
    availableActions: ['ATTEND_CLASS', 'SOCIALIZE'],
    minAge: 5,
    maxAge: 17,
  },
  UNIVERSITY: {
    id: 'UNIVERSITY',
    name: 'University',
    description: 'Higher education',
    position: [-15, 0, -10],
    color: '#818cf8',
    availableActions: ['ATTEND_LECTURE', 'STUDY', 'PARTY'],
    minAge: 18,
  },
  WORKPLACE: {
    id: 'WORKPLACE',
    name: 'Workplace',
    description: 'Earn money',
    position: [15, 0, -10],
    color: '#f59e0b',
    availableActions: ['WORK', 'NETWORK'],
    requiresCareer: true,
  },
  CAFE: {
    id: 'CAFE',
    name: 'Cafe',
    description: 'Meet people and relax',
    position: [-10, 0, 10],
    color: '#ec4899',
    availableActions: ['MEET_PEOPLE', 'DATE', 'RELAX'],
  },
  HOSPITAL: {
    id: 'HOSPITAL',
    name: 'Hospital',
    description: 'Take care of your health',
    position: [10, 0, 10],
    color: '#ef4444',
    availableActions: ['CHECKUP', 'THERAPY'],
  },
  ENTERTAINMENT: {
    id: 'ENTERTAINMENT',
    name: 'Entertainment District',
    description: 'Have fun and party',
    position: [0, 0, 15],
    color: '#a855f7',
    availableActions: ['PARTY', 'GAMBLE', 'NIGHTLIFE'],
    minAge: 18,
  },
};

export const getAvailableLocations = (age, hasCareer) => {
  return Object.values(LOCATIONS).filter(location => {
    if (location.minAge && age < location.minAge) return false;
    if (location.maxAge && age > location.maxAge) return false;
    if (location.requiresCareer && !hasCareer) return false;
    return true;
  });
};
