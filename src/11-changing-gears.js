// ============================================================
// Changing Gears — 5 katas, 6 kyu
// Author: Hakim Athamnia
// ============================================================

// Multiples of 3 or 5  (kata function name: solution)
const multiplesOf3or5 = (number) => {
  let sum = 0;
  for (let i = 3; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) sum += i;
  }
  return sum;
};

// Sum of Digits / Digital Root
const digitalRoot = (n) => {
  while (n >= 10) {
    n = [...String(n)].reduce((sum, d) => sum + Number(d), 0);
  }
  return n;
};

// Who likes it?
const likes = (names) => {
  const [a, b, c] = names;
  switch (names.length) {
    case 0: return 'no one likes this';
    case 1: return `${a} likes this`;
    case 2: return `${a} and ${b} like this`;
    case 3: return `${a}, ${b} and ${c} like this`;
    default: return `${a}, ${b} and ${names.length - 2} others like this`;
  }
};

// Find The Parity Outlier
const findOutlier = (integers) => {
  const evens = integers.filter((n) => n % 2 === 0);
  const odds = integers.filter((n) => n % 2 !== 0);
  return evens.length === 1 ? evens[0] : odds[0];
};

// Stop gninnipS My sdroW!
const spinWords = (string) =>
  string
    .split(' ')
    .map((word) => (word.length >= 5 ? [...word].reverse().join('') : word))
    .join(' ');

module.exports = {
  multiplesOf3or5, digitalRoot, likes, findOutlier, spinWords,
};
