export interface Quote {
  id: string;
  text: string;
  author: string;
}

export const FALLBACK_QUOTES: Quote[] = [
  { id: '1', text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', author: 'Aristotle' },
  { id: '2', text: 'Motivation is what gets you started. Habit is what keeps you going.', author: 'Jim Ryun' },
  { id: '3', text: 'Your net worth to the world is usually determined by what remains after your bad habits are subtracted from your good ones.', author: 'Benjamin Franklin' },
  { id: '4', text: 'First forget inspiration. Habit is more dependable. Habit will sustain you whether you\'re inspired or not.', author: 'Octavia Butler' },
  { id: '5', text: 'Small daily improvements over time lead to stunning results.', author: 'Robin Sharma' },
  { id: '6', text: 'The secret of your future is hidden in your daily routine.', author: 'Mike Murdock' },
  { id: '7', text: 'You\'ll never change your life until you change something you do daily. The secret of your success is found in your daily routine.', author: 'John C. Maxwell' },
  { id: '8', text: 'Chains of habit are too light to be felt until they are too heavy to be broken.', author: 'Warren Buffett' },
  { id: '9', text: 'The difference between who you are and who you want to be is what you do.', author: 'Unknown' },
  { id: '10', text: 'An ounce of practice is worth more than tons of preaching.', author: 'Mahatma Gandhi' },
  { id: '11', text: 'You do not rise to the level of your goals. You fall to the level of your systems.', author: 'James Clear' },
  { id: '12', text: 'Every action you take is a vote for the type of person you wish to become.', author: 'James Clear' },
  { id: '13', text: 'Relapse is not a sign of weakness. It is a sign of being human. Begin again.', author: 'Unknown' },
  { id: '14', text: 'Progress, not perfection.', author: 'Unknown' },
  { id: '15', text: 'A year from now you may wish you had started today.', author: 'Karen Lamb' },
];
