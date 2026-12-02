// ============================================================
// Data Types — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Return Negative
const makeNegative = (num) => -Math.abs(num);

// Remove First and Last Character
const removeChar = (str) => str.slice(1, -1);

// Remove String Spaces
const noSpace = (x) => x.replace(/\s/g, '');

// Convert boolean values to strings 'Yes' or 'No'.
const boolToWord = (bool) => (bool ? 'Yes' : 'No');

// Convert a Number to a String!
const numberToString = (num) => String(num);

module.exports = {
  makeNegative, removeChar, noSpace, boolToWord, numberToString,
};
