export const generateEvent = (age, agePhase, stats, relationships, career) => {
  const events = getAvailableEvents(age, agePhase, stats, relationships, career);
  if (events.length === 0) return null;
  
  const randomEvent = events[Math.floor(Math.random() * events.length)];
  return randomEvent;
};

const getAvailableEvents = (age, agePhase, stats, relationships, career) => {
  let events = [];

  if (agePhase === 'CHILD') {
    events = [...CHILD_EVENTS];
  } else if (agePhase === 'TEEN') {
    events = [...TEEN_EVENTS];
  } else if (agePhase === 'ADULT') {
    events = [...ADULT_EVENTS];
    if (career) {
      events = [...events, ...CAREER_EVENTS];
    }
    if (relationships.length > 0) {
      events = [...events, ...RELATIONSHIP_EVENTS];
    }
  }

  return events;
};

export const CHILD_EVENTS = [
  {
    id: 'CHILD_PLAYGROUND',
    title: 'Playground Fun',
    description: 'You made a new friend at the playground!',
    choices: [
      {
        text: 'Play together',
        effects: { happiness: 10, fitness: 5 },
      },
      {
        text: 'Go home',
        effects: { happiness: -5 },
      },
    ],
  },
  {
    id: 'CHILD_SCHOOL_TEST',
    title: 'School Test',
    description: 'You have a big test coming up.',
    choices: [
      {
        text: 'Study hard',
        effects: { education: 10, happiness: -5, mentalHealth: -5 },
      },
      {
        text: 'Play instead',
        effects: { happiness: 10, education: -5 },
      },
    ],
  },
  {
    id: 'CHILD_TALENT_SHOW',
    title: 'School Talent Show',
    description: 'Your school is hosting a talent show.',
    choices: [
      {
        text: 'Participate',
        effects: { creativity: 10, happiness: 10, reputation: 5 },
      },
      {
        text: 'Watch from audience',
        effects: { happiness: 5 },
      },
    ],
  },
];

export const TEEN_EVENTS = [
  {
    id: 'TEEN_PARTY_INVITE',
    title: 'Party Invitation',
    description: 'You got invited to a cool party this weekend.',
    choices: [
      {
        text: 'Go to the party',
        effects: { happiness: 15, reputation: 10, mentalHealth: 5 },
      },
      {
        text: 'Stay home and study',
        effects: { education: 10, happiness: -5 },
      },
    ],
  },
  {
    id: 'TEEN_FIRST_CRUSH',
    title: 'First Crush',
    description: 'You have a crush on someone at school.',
    choices: [
      {
        text: 'Ask them out',
        effects: { happiness: 20, reputation: 5 },
        relationshipChance: 0.6,
      },
      {
        text: 'Keep it secret',
        effects: { happiness: -5, mentalHealth: -5 },
      },
    ],
  },
  {
    id: 'TEEN_PEER_PRESSURE',
    title: 'Peer Pressure',
    description: 'Your friends are pressuring you to do something risky.',
    choices: [
      {
        text: 'Give in',
        effects: { reputation: 10, mentalHealth: -10, health: -5 },
      },
      {
        text: 'Say no',
        effects: { reputation: -5, mentalHealth: 5 },
      },
    ],
  },
  {
    id: 'TEEN_EXAM_STRESS',
    title: 'Exam Pressure',
    description: 'Final exams are approaching and stress is building.',
    choices: [
      {
        text: 'Study intensely',
        effects: { education: 15, mentalHealth: -10, happiness: -5 },
      },
      {
        text: 'Take it easy',
        effects: { happiness: 10, education: 5 },
      },
    ],
  },
];

export const ADULT_EVENTS = [
  {
    id: 'ADULT_JOB_OFFER',
    title: 'Job Opportunity',
    description: 'You received an interesting job offer.',
    choices: [
      {
        text: 'Accept the offer',
        effects: { money: 5000, happiness: 10 },
      },
      {
        text: 'Decline',
        effects: { happiness: -5 },
      },
    ],
  },
  {
    id: 'ADULT_INVESTMENT',
    title: 'Investment Opportunity',
    description: 'A friend suggests investing in a new venture.',
    choices: [
      {
        text: 'Invest $5000',
        effects: { money: -5000 },
        successChance: 0.5,
        successEffects: { money: 15000, happiness: 20 },
        failureEffects: { happiness: -15, mentalHealth: -10 },
      },
      {
        text: 'Pass',
        effects: { happiness: 0 },
      },
    ],
  },
  {
    id: 'ADULT_HEALTH_SCARE',
    title: 'Health Concern',
    description: 'You notice some health issues.',
    choices: [
      {
        text: 'Visit doctor',
        effects: { money: -500, health: 15, mentalHealth: 10 },
      },
      {
        text: 'Ignore it',
        effects: { health: -10, mentalHealth: -5 },
      },
    ],
  },
  {
    id: 'ADULT_NIGHTCLUB',
    title: 'Night Out',
    description: 'Friends invite you to a nightclub.',
    choices: [
      {
        text: 'Party hard',
        effects: { happiness: 20, money: -300, health: -5 },
        relationshipChance: 0.4,
      },
      {
        text: 'Go home early',
        effects: { happiness: 5, money: -100 },
      },
    ],
  },
  {
    id: 'ADULT_DATING_APP',
    title: 'Dating App Match',
    description: 'You matched with someone interesting on a dating app.',
    choices: [
      {
        text: 'Meet up',
        effects: { happiness: 10, money: -200 },
        relationshipChance: 0.5,
      },
      {
        text: 'Unmatch',
        effects: { happiness: 0 },
      },
    ],
  },
];

export const CAREER_EVENTS = [
  {
    id: 'CAREER_PROMOTION',
    title: 'Promotion Opportunity',
    description: 'Your boss is considering you for a promotion.',
    choices: [
      {
        text: 'Work extra hours',
        effects: { money: 2000, reputation: 10, mentalHealth: -10, happiness: -5 },
      },
      {
        text: 'Maintain balance',
        effects: { happiness: 5 },
      },
    ],
  },
  {
    id: 'CAREER_SCANDAL',
    title: 'Workplace Drama',
    description: 'Rumors are spreading about you at work.',
    choices: [
      {
        text: 'Confront the source',
        effects: { reputation: -5, mentalHealth: -5 },
      },
      {
        text: 'Ignore it',
        effects: { reputation: -10, happiness: -10 },
      },
    ],
  },
  {
    id: 'CAREER_FAME',
    title: 'Media Attention',
    description: 'The media wants to interview you about your career.',
    choices: [
      {
        text: 'Accept interview',
        effects: { reputation: 15, happiness: 10 },
      },
      {
        text: 'Decline',
        effects: { reputation: -5 },
      },
    ],
  },
];

export const RELATIONSHIP_EVENTS = [
  {
    id: 'REL_PROPOSAL',
    title: 'Marriage Proposal',
    description: 'Your partner wants to get married.',
    requiresRelationship: true,
    choices: [
      {
        text: 'Say yes',
        effects: { happiness: 30, reputation: 10 },
        relationshipEffect: 'MARRIED',
      },
      {
        text: 'Not ready',
        effects: { happiness: -10 },
        relationshipEffect: 'STRAIN',
      },
    ],
  },
  {
    id: 'REL_AFFAIR_TEMPTATION',
    title: 'Temptation',
    description: 'Someone attractive is showing interest in you.',
    requiresRelationship: true,
    choices: [
      {
        text: 'Stay faithful',
        effects: { happiness: 5, mentalHealth: 5 },
      },
      {
        text: 'Give in to temptation',
        effects: { happiness: 15, reputation: -20, mentalHealth: -15 },
        relationshipEffect: 'AFFAIR',
      },
    ],
  },
  {
    id: 'REL_ARGUMENT',
    title: 'Relationship Conflict',
    description: 'You had a big argument with your partner.',
    requiresRelationship: true,
    choices: [
      {
        text: 'Apologize',
        effects: { happiness: 5, mentalHealth: 5 },
        relationshipEffect: 'IMPROVE',
      },
      {
        text: 'Stand your ground',
        effects: { happiness: -10, mentalHealth: -5 },
        relationshipEffect: 'STRAIN',
      },
      {
        text: 'Break up',
        effects: { happiness: -20, mentalHealth: -15 },
        relationshipEffect: 'END',
      },
    ],
  },
  {
    id: 'REL_INTIMATE_MOMENT',
    title: 'Romantic Evening',
    description: 'Your partner planned a special romantic evening.',
    requiresRelationship: true,
    choices: [
      {
        text: 'Spend the night together',
        effects: { happiness: 25, mentalHealth: 10 },
        relationshipEffect: 'IMPROVE',
        fadeToBlack: true,
      },
      {
        text: 'Raincheck',
        effects: { happiness: -5 },
      },
    ],
  },
];
