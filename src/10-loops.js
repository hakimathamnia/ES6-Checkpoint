// ============================================================
// Loops — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Sentence Smash
const smash = (words) => words.join(' ');

// If you can't sleep, just count sheep!!
const countSheep = (num) => {
  let murmur = '';
  for (let i = 1; i <= num; i++) {
    murmur += `${i} sheep...`;
  }
  return murmur;
};

// Double Char
const doubleChar = (str) => [...str].map((ch) => ch + ch).join('');

// Unfinished Loop - Bug Fixing #1
// Bug fixed: the counter was never incremented (infinite loop).
const createArray = (number) => {
  const newArray = [];
  for (let counter = 1; counter <= number; counter++) {
    newArray.push(counter);
  }
  return newArray;
};

// Sum of numbers from 0 to N
class SequenceSum {
  static showSequence(count) {
    if (count < 0) return `${count}<0`;
    if (count === 0) return '0=0';
    const numbers = Array.from({ length: count + 1 }, (_, i) => i);
    const total = numbers.reduce((sum, n) => sum + n, 0);
    return `${numbers.join('+')} = ${total}`;
  }
}

module.exports = { smash, countSheep, doubleChar, createArray, SequenceSum };
