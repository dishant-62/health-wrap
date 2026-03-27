export const COLORS = {
  gradients: {
    primary: 'from-cyan-500 via-blue-500 to-purple-600',
    secondary: 'from-pink-500 via-red-500 to-orange-500',
    success: 'from-green-400 to-emerald-600',
    energetic: 'from-yellow-400 via-orange-500 to-red-500',
    calm: 'from-blue-400 via-indigo-500 to-purple-500',
    night: 'from-slate-900 via-purple-900 to-slate-900',
  },
  background: {
    dark: '#0a0a0a',
    card: '#1a1a1a',
    cardHover: '#252525',
  },
};

export const PERSONALITY_TYPES = {
  'Night Owl Athlete': {
    description: 'You crush workouts when others sleep',
    criteria: (avgSleep: number) => avgSleep < 6.5,
  },
  'Morning Warrior': {
    description: 'Early bird gets the gains',
    criteria: (avgSleep: number) => avgSleep > 7.5,
  },
  'Consistency Champion': {
    description: 'You show up every single day',
    criteria: (streak: number) => streak > 30,
  },
  'Distance Demon': {
    description: 'You covered serious ground this year',
    criteria: (distance: number) => distance > 1000000,
  },
  'Calorie Crusher': {
    description: 'You burned through the goals',
    criteria: (calories: number) => calories > 300000,
  },
  'Balanced Builder': {
    description: 'Perfect harmony of health metrics',
    criteria: () => true,
  },
};

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DISTANCE_EQUIVALENTS = [
  { name: 'India', meters: 3214000, emoji: '🇮🇳' },
  { name: 'Great Wall of China', meters: 21196000, emoji: '🏯' },
  { name: 'the Moon', meters: 384400000, emoji: '🌙' },
  { name: 'Manhattan', meters: 21000, emoji: '🏙️' },
  { name: 'a Marathon', meters: 42195, emoji: '🏃' },
  { name: 'Mount Everest', meters: 8849, emoji: '⛰️' },
];

export const CALORIE_EQUIVALENTS = [
  { name: 'pizza slices', calories: 285, emoji: '🍕' },
  { name: 'burgers', calories: 540, emoji: '🍔' },
  { name: 'donuts', calories: 250, emoji: '🍩' },
  { name: 'ice cream scoops', calories: 200, emoji: '🍦' },
  { name: 'chocolate bars', calories: 235, emoji: '🍫' },
];
