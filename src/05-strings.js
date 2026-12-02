// ============================================================
// Strings — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Reversed Strings  (kata function name: solution)
const reverseString = (str) => [...str].reverse().join('');

// String ends with?  (kata function name: solution)
const endsWith = (str, ending) => str.endsWith(ending);

// Do I get a bonus?
const bonusTime = (salary, bonus) => `£${bonus ? salary * 10 : salary}`;

// Abbreviate a Two Word Name
const abbrevName = (name) =>
  name
    .split(' ')
    .map((part) => part[0].toUpperCase())
    .join('.');

// DNA to RNA Conversion
const DNAtoRNA = (dna) => dna.replace(/T/g, 'U');

module.exports = { reverseString, endsWith, bonusTime, abbrevName, DNAtoRNA };
