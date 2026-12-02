// ============================================================
// Arrays — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Counting sheep...
const countSheeps = (arrayOfSheep) =>
  arrayOfSheep.filter((sheep) => sheep === true).length;

// Ones and Zeros
const binaryArrayToNumber = (arr) => parseInt(arr.join(''), 2);

// A Needle in the Haystack
const findNeedle = (haystack) =>
  `found the needle at position ${haystack.indexOf('needle')}`;

// Remove the minimum (without mutating the original array)
const removeSmallest = (numbers) => {
  const index = numbers.indexOf(Math.min(...numbers));
  return numbers.filter((_, i) => i !== index);
};

// Convert number to reversed array of digits
const digitize = (n) => [...String(n)].reverse().map(Number);

module.exports = {
  countSheeps, binaryArrayToNumber, findNeedle, removeSmallest, digitize,
};
