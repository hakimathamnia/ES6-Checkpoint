// ============================================================
// Fire At Will — free choice (6 kyu & 5 kyu) to reach +150 points
// Author: Hakim Athamnia
// ============================================================

// ---------- 6 kyu ----------

// Create Phone Number
const createPhoneNumber = (numbers) => {
  const d = numbers.join('');
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

// Persistent Bugger.
const persistence = (num) => {
  let steps = 0;
  while (num >= 10) {
    num = [...String(num)].reduce((product, d) => product * Number(d), 1);
    steps++;
  }
  return steps;
};

// Counting Duplicates
const duplicateCount = (text) => {
  const counts = {};
  for (const ch of text.toLowerCase()) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  return Object.values(counts).filter((n) => n > 1).length;
};

// Duplicate Encoder
const duplicateEncode = (word) => {
  const lower = word.toLowerCase();
  return [...lower]
    .map((ch) => (lower.indexOf(ch) === lower.lastIndexOf(ch) ? '(' : ')'))
    .join('');
};

// Array.diff
const arrayDiff = (a, b) => a.filter((item) => !b.includes(item));

// Bit Counting
const countBits = (n) => [...n.toString(2)].filter((bit) => bit === '1').length;

// Detect Pangram
const isPangram = (string) => {
  const letters = new Set(string.toLowerCase().match(/[a-z]/g));
  return letters.size === 26;
};

// Take a Ten Minutes Walk
const isValidWalk = (walk) => {
  if (walk.length !== 10) return false;
  const count = (dir) => walk.filter((step) => step === dir).length;
  return count('n') === count('s') && count('e') === count('w');
};

// Replace With Alphabet Position
const alphabetPosition = (text) =>
  (text.toLowerCase().match(/[a-z]/g) || [])
    .map((ch) => ch.charCodeAt(0) - 96)
    .join(' ');

// Your order, please
const order = (words) =>
  words
    .split(' ')
    .sort((a, b) => a.match(/\d/) - b.match(/\d/))
    .join(' ');

// ---------- 5 kyu ----------

// Moving Zeros To The End (only the number 0, not false / '0')
const moveZeros = (arr) => [
  ...arr.filter((x) => x !== 0),
  ...arr.filter((x) => x === 0),
];

// Human Readable Time
const humanReadable = (seconds) => {
  const pad = (n) => String(n).padStart(2, '0');
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
};

// Simple Pig Latin
const pigIt = (str) =>
  str
    .split(' ')
    .map((word) => (/^[a-z]+$/i.test(word) ? `${word.slice(1)}${word[0]}ay` : word))
    .join(' ');

// Valid Parentheses (the 5 kyu version is retired on CodeWars; solved the 7 kyu one)
const validParentheses = (parens) => {
  let balance = 0;
  for (const ch of parens) {
    balance += ch === '(' ? 1 : -1;
    if (balance < 0) return false;
  }
  return balance === 0;
};

// RGB To Hex Conversion
const rgb = (r, g, b) =>
  [r, g, b]
    .map((v) => Math.min(255, Math.max(0, v)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

// Rot13
const rot13 = (message) =>
  message.replace(/[a-z]/gi, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });

// Maximum subarray sum (Kadane's algorithm)
const maxSequence = (arr) => {
  let best = 0;
  let current = 0;
  for (const n of arr) {
    current = Math.max(0, current + n);
    best = Math.max(best, current);
  }
  return best;
};

// Greed is Good
const score = (dice) => {
  const counts = {};
  dice.forEach((d) => { counts[d] = (counts[d] || 0) + 1; });
  const triple = { 1: 1000, 2: 200, 3: 300, 4: 400, 5: 500, 6: 600 };
  const single = { 1: 100, 5: 50 };
  let total = 0;
  for (const [face, count] of Object.entries(counts)) {
    let remaining = count;
    if (remaining >= 3) {
      total += triple[face];
      remaining -= 3;
    }
    total += remaining * (single[face] || 0);
  }
  return total;
};

// Weight for weight
const orderWeight = (strng) => {
  const weight = (n) => [...n].reduce((sum, d) => sum + Number(d), 0);
  return strng
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => weight(a) - weight(b) || (a < b ? -1 : a > b ? 1 : 0))
    .join(' ');
};

// Not very secure
const alphanumeric = (string) => /^[a-z0-9]+$/i.test(string);

module.exports = {
  createPhoneNumber, persistence, duplicateCount, duplicateEncode, arrayDiff,
  countBits, isPangram, isValidWalk, alphabetPosition, order,
  moveZeros, humanReadable, pigIt, validParentheses, rgb, rot13,
  maxSequence, score, orderWeight, alphanumeric,
};
