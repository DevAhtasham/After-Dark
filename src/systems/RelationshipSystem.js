export const RELATIONSHIP_TYPES = {
  FRIEND: 'FRIEND',
  ROMANTIC: 'ROMANTIC',
  DATING: 'DATING',
  MARRIED: 'MARRIED',
  AFFAIR: 'AFFAIR',
};

export const RELATIONSHIP_STATUS = {
  ACTIVE: 'ACTIVE',
  STRAINED: 'STRAINED',
  ENDED: 'ENDED',
};

export const generatePerson = (ageRange = 'ADULT') => {
  const firstNames = {
    male: ['Raj', 'Arjun', 'Vikram', 'Rohan', 'Aditya', 'Karan', 'Rahul', 'Aman'],
    female: ['Priya', 'Ananya', 'Riya', 'Neha', 'Isha', 'Kavya', 'Simran', 'Diya'],
  };

  const lastNames = ['Sharma', 'Verma', 'Singh', 'Kumar', 'Patel', 'Gupta', 'Mehta', 'Reddy'];

  const gender = Math.random() > 0.5 ? 'male' : 'female';
  const firstName = firstNames[gender][Math.floor(Math.random() * firstNames[gender].length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  let age;
  if (ageRange === 'CHILD') age = Math.floor(Math.random() * 7) + 6;
  else if (ageRange === 'TEEN') age = Math.floor(Math.random() * 5) + 13;
  else age = Math.floor(Math.random() * 30) + 18;

  return {
    id: `person_${Date.now()}_${Math.random()}`,
    name: `${firstName} ${lastName}`,
    gender,
    age,
    attraction: Math.floor(Math.random() * 50) + 30,
    compatibility: Math.floor(Math.random() * 50) + 30,
  };
};

export const createRelationship = (person, type = RELATIONSHIP_TYPES.FRIEND) => {
  return {
    ...person,
    type,
    status: RELATIONSHIP_STATUS.ACTIVE,
    relationshipLevel: 50,
    intimacyLevel: 0,
    createdAt: Date.now(),
  };
};

export const updateRelationshipLevel = (relationship, change) => {
  return {
    ...relationship,
    relationshipLevel: Math.max(0, Math.min(100, relationship.relationshipLevel + change)),
  };
};

export const canRomance = (relationship) => {
  return relationship.relationshipLevel >= 60 && 
         relationship.attraction >= 50 &&
         relationship.type === RELATIONSHIP_TYPES.FRIEND;
};

export const canPropose = (relationship) => {
  return relationship.type === RELATIONSHIP_TYPES.DATING &&
         relationship.relationshipLevel >= 80 &&
         relationship.intimacyLevel >= 50;
};

export const progressRelationship = (relationship) => {
  if (relationship.type === RELATIONSHIP_TYPES.FRIEND && canRomance(relationship)) {
    return { ...relationship, type: RELATIONSHIP_TYPES.ROMANTIC };
  }
  if (relationship.type === RELATIONSHIP_TYPES.ROMANTIC && relationship.relationshipLevel >= 70) {
    return { ...relationship, type: RELATIONSHIP_TYPES.DATING };
  }
  return relationship;
};
