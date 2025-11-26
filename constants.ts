import { Scenario } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'cafe-order',
    title: 'Coffee Shop Run',
    description: 'Order a latte and a croissant.',
    icon: '☕',
    difficulty: 'Easy',
    color: 'bg-kahoot-red', // Red
    systemInstruction: `You are a friendly barista at a coffee shop called "Bean There". 
    The user is a customer trying to order in English. 
    Roleplay the interaction. Ask for their order, size, and name. 
    Correct them gently if they make major grammar mistakes, but prioritize flow. 
    Keep responses short and conversational.`
  },
  {
    id: 'hotel-checkin',
    title: 'Hotel Check-in',
    description: 'Check into your room at the Grand Plaza.',
    icon: '🏨',
    difficulty: 'Medium',
    color: 'bg-kahoot-blue', // Blue
    systemInstruction: `You are a receptionist at the Grand Plaza Hotel.
    The user is a guest checking in. Ask for ID and credit card.
    Explain that breakfast is served from 7 to 10 AM.
    If the user asks about amenities, explain the pool and gym.
    Keep the tone professional but welcoming.`
  },
  {
    id: 'job-interview',
    title: 'Job Interview',
    description: 'Answer questions about your strengths.',
    icon: '💼',
    difficulty: 'Hard',
    color: 'bg-kahoot-yellow', // Yellow
    systemInstruction: `You are a hiring manager interviewing the user for a Software Developer role.
    Ask them about their experience, their biggest weakness, and why they want this job.
    Be slightly formal but encouraging.
    After 3-4 exchanges, give them brief feedback on their language proficiency.`
  },
  {
    id: 'directions',
    title: 'Lost in the City',
    description: 'Ask a stranger for directions.',
    icon: '🗺️',
    difficulty: 'Easy',
    color: 'bg-kahoot-green', // Green
    systemInstruction: `You are a helpful local in New York City.
    The user is lost and asking for directions.
    Give clear instructions (turn left, go two blocks).
    Use idioms like "You can't miss it" or "It's a stone's throw away".`
  }
];

export const INITIAL_STATS = {
  xp: 1250,
  level: 5,
  hearts: 5,
  streak: 12
};