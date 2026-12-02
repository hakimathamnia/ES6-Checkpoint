// ============================================================
// Numbers — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Basic Mathematical Operations
const basicOp = (operation, value1, value2) => {
  const operations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b,
  };
  return operations[operation](value1, value2);
};

// Sum of the first nth term of Series: 1 + 1/4 + 1/7 + 1/10 + ...
const SeriesSum = (n) => {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += 1 / (1 + 3 * i);
  }
  return sum.toFixed(2);
};

// Keep Hydrated!
const litres = (time) => Math.floor(time * 0.5);

// Century From Year
const century = (year) => Math.ceil(year / 100);

// Beginner - Lost Without a Map
const maps = (x) => x.map((n) => n * 2);

module.exports = { basicOp, SeriesSum, litres, century, maps };
