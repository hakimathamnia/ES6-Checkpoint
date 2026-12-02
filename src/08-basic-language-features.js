// ============================================================
// Basic Language Features — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Grasshopper - Summation
const summation = (num) => (num * (num + 1)) / 2;

// Jenny's secret message  (kata function name: greet)
// Bug fixed: the special case must be checked before the generic return.
const jennyGreet = (name) => {
  if (name === 'Johnny') return 'Hello, my love!';
  return `Hello, ${name}!`;
};

// Function 1 - hello world  (kata function name: greet)
const helloWorld = () => 'hello world!';

// Count the Monkeys!
const monkeyCount = (n) => Array.from({ length: n }, (_, i) => i + 1);

// Are You Playing Banjo?
const areYouPlayingBanjo = (name) =>
  `${name} ${name[0].toLowerCase() === 'r' ? 'plays' : 'does not play'} banjo`;

module.exports = {
  summation, jennyGreet, helloWorld, monkeyCount, areYouPlayingBanjo,
};
