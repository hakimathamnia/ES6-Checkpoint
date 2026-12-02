// ============================================================
// Algorithms — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Is this a triangle?
const isTriangle = (a, b, c) => a + b > c && a + c > b && b + c > a;

// Find the next perfect square!
const findNextSquare = (sq) => {
  const root = Math.sqrt(sq);
  return Number.isInteger(root) ? (root + 1) ** 2 : -1;
};

// Credit Card Mask
const maskify = (cc) => cc.slice(-4).padStart(cc.length, '#');

// Sum of odd numbers (row n of the odd-numbers triangle sums to n³)
const rowSumOddNumbers = (n) => n ** 3;

// Find the divisors!
const divisors = (integer) => {
  const result = [];
  for (let i = 2; i < integer; i++) {
    if (integer % i === 0) result.push(i);
  }
  return result.length ? result : `${integer} is prime`;
};

module.exports = {
  isTriangle, findNextSquare, maskify, rowSumOddNumbers, divisors,
};
