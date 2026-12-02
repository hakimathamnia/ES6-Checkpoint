// ============================================================
// Conditional Statements (Control Flow) — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Find the capitals
const capitals = (word) =>
  [...word].reduce((indexes, ch, i) => {
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) indexes.push(i);
    return indexes;
  }, []);

// Plural
const plural = (n) => n !== 1;

// Drink about
const peopleWithAgeDrink = (old) => {
  if (old < 14) return 'drink toddy';
  if (old < 18) return 'drink coke';
  if (old < 21) return 'drink beer';
  return 'drink whisky';
};

// Leonardo Dicaprio and Oscars
const leo = (oscar) => {
  if (oscar === 88) return 'Leo finally won the oscar! Leo is happy';
  if (oscar === 86) return 'Not even for Wolf of wallstreet?!';
  if (oscar < 88) return 'When will you give Leo an Oscar?';
  return 'Leo got one already!';
};

// Switch/Case - Bug Fixing #6
// Bugs fixed: missing `return`/`break` statements and the `^` case (power).
const evalObject = (value) => {
  const { a, b, operation } = value;
  switch (operation) {
    case '+': return a + b;
    case '-': return a - b;
    case '/': return a / b;
    case '*': return a * b;
    case '%': return a % b;
    case '^': return a ** b;
    default: return undefined;
  }
};

module.exports = { capitals, plural, peopleWithAgeDrink, leo, evalObject };
