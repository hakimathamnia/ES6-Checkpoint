// ============================================================
// Warming Up (Fundamentals) — 20 katas, 8 kyu
// Author: Hakim Athamnia
// ============================================================

// Vowel Count
const getCount = (str) => (str.match(/[aeiou]/gi) || []).length;

// Even or Odd
const evenOrOdd = (number) => (number % 2 === 0 ? 'Even' : 'Odd');

// Get the Middle Character
const getMiddle = (s) => {
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? s.slice(mid - 1, mid + 1) : s[mid];
};

// Opposite number
const opposite = (number) => -number;

// Mumbling
const accum = (s) =>
  [...s]
    .map((ch, i) => ch.toUpperCase() + ch.toLowerCase().repeat(i))
    .join('-');

// You're a square!
const isSquare = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));

// Disemvowel Trolls
const disemvowel = (str) => str.replace(/[aeiou]/gi, '');

// Highest and Lowest
const highAndLow = (numbers) => {
  const nums = numbers.split(' ').map(Number);
  return `${Math.max(...nums)} ${Math.min(...nums)}`;
};

// Exes and Ohs
const XO = (str) => {
  const s = str.toLowerCase();
  const count = (letter) => [...s].filter((c) => c === letter).length;
  return count('x') === count('o');
};

// Square Every Digit
const squareDigits = (num) =>
  Number([...String(num)].map((d) => d ** 2).join(''));

// Shortest Word
const findShort = (s) => Math.min(...s.split(' ').map((word) => word.length));

// Complementary DNA
const DNAStrand = (dna) => {
  const pairs = { A: 'T', T: 'A', C: 'G', G: 'C' };
  return [...dna].map((base) => pairs[base]).join('');
};

// Descending Order
const descendingOrder = (n) =>
  Number([...String(n)].sort((a, b) => b - a).join(''));

// Sum of positive
const positiveSum = (arr) =>
  arr.filter((n) => n > 0).reduce((sum, n) => sum + n, 0);

// Isograms
const isIsogram = (str) => {
  const letters = str.toLowerCase();
  return new Set(letters).size === letters.length;
};

// List Filtering
const filter_list = (l) => l.filter((item) => typeof item === 'number');

// Find the smallest integer in the array
class SmallestIntegerFinder {
  findSmallestInt(args) {
    return Math.min(...args);
  }
}

// Sum of two lowest positive integers
const sumTwoSmallestNumbers = (numbers) => {
  const [a, b] = [...numbers].sort((x, y) => x - y);
  return a + b;
};

// Growth of a Population
const nbYear = (p0, percent, aug, p) => {
  let years = 0;
  let population = p0;
  while (population < p) {
    population = Math.floor(population + (population * percent) / 100 + aug);
    years++;
  }
  return years;
};

// String repeat
const repeatStr = (n, s) => s.repeat(n);

module.exports = {
  getCount, evenOrOdd, getMiddle, opposite, accum, isSquare, disemvowel,
  highAndLow, XO, squareDigits, findShort, DNAStrand, descendingOrder,
  positiveSum, isIsogram, filter_list, SmallestIntegerFinder,
  sumTwoSmallestNumbers, nbYear, repeatStr,
};
