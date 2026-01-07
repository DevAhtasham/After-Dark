export const CAREERS = {
  OFFICE_WORKER: {
    id: 'OFFICE_WORKER',
    name: 'Office Worker',
    description: 'Stable 9-to-5 job with decent pay',
    minAge: 18,
    requirements: { education: 30 },
    salary: 3000,
    fameImpact: 0,
    reputationImpact: 5,
    mentalHealthImpact: -2,
    stressLevel: 'Medium',
  },
  BUSINESS_OWNER: {
    id: 'BUSINESS_OWNER',
    name: 'Business Owner',
    description: 'Run your own business empire',
    minAge: 21,
    requirements: { education: 50, money: 10000 },
    salary: 8000,
    fameImpact: 10,
    reputationImpact: 15,
    mentalHealthImpact: -5,
    stressLevel: 'High',
  },
  FILM_STAR: {
    id: 'FILM_STAR',
    name: 'Film Star',
    description: 'Act in movies and become famous',
    minAge: 18,
    requirements: { creativity: 60, fitness: 40 },
    salary: 15000,
    fameImpact: 30,
    reputationImpact: 20,
    mentalHealthImpact: -3,
    stressLevel: 'High',
  },
  MODEL: {
    id: 'MODEL',
    name: 'Fashion Model',
    description: 'Walk the runway and do photoshoots',
    minAge: 18,
    requirements: { fitness: 70 },
    salary: 7000,
    fameImpact: 20,
    reputationImpact: 10,
    mentalHealthImpact: -4,
    stressLevel: 'Medium',
  },
  ENTERTAINER: {
    id: 'ENTERTAINER',
    name: 'Adult Entertainer',
    description: 'Work in the adult entertainment industry',
    minAge: 18,
    requirements: { fitness: 50 },
    salary: 10000,
    fameImpact: 15,
    reputationImpact: -20,
    mentalHealthImpact: -8,
    stressLevel: 'Very High',
    isControversial: true,
  },
  FREELANCER: {
    id: 'FREELANCER',
    name: 'Freelancer',
    description: 'Work on your own terms',
    minAge: 18,
    requirements: { creativity: 40 },
    salary: 4000,
    fameImpact: 5,
    reputationImpact: 5,
    mentalHealthImpact: 0,
    stressLevel: 'Low',
  },
};

export const getAvailableCareers = (age, stats, money) => {
  return Object.values(CAREERS).filter(career => {
    if (age < career.minAge) return false;
    
    const reqs = career.requirements;
    if (reqs.education && stats.education < reqs.education) return false;
    if (reqs.creativity && stats.creativity < reqs.creativity) return false;
    if (reqs.fitness && stats.fitness < reqs.fitness) return false;
    if (reqs.money && money < reqs.money) return false;
    
    return true;
  });
};

export const applyCareerEffects = (career, currentStats) => {
  return {
    reputation: career.reputationImpact,
    mentalHealth: career.mentalHealthImpact,
  };
};
