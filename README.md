# ES6 Checkpoint — CodeWars Challenge

**Student:** Hakim Athamnia · [GitHub @hakimathamnia](https://github.com/hakimathamnia)
**Course:** Introduction to Computer Programming — Part 1 : ES6 (GOMYCODE)
**CodeWars profile:** https://www.codewars.com/users/hakimathamnia

## Goal

Collect **300 points** on [CodeWars](https://www.codewars.com/) in JavaScript:

| Part | Content | Points |
|---|---|---|
| Pre-selected — Warming Up → Loops | 65 katas, 8 kyu | 130 |
| Pre-selected — Changing Gears | 5 katas, 6 kyu | 20 |
| Fire At Will | 20 free-choice katas (10 × 6 kyu, 9 × 5 kyu, 1 × 7 kyu) | 150 (target) |
| **Total** | **90 katas** | **300** |

Progress is tracked on the CodeWars dashboard (JavaScript), which also counts the points granted when ranking up.

## Result

All **90 katas** completed on CodeWars. JavaScript rank: **5 kyu**, with a JavaScript score of **472 points** and **420 honor**, above the 300-point target.

## Repository structure

```
ES6-Checkpoint/
├── src/
│   ├── 01-warming-up.js               (20 katas)
│   ├── 02-algorithms.js               (5)
│   ├── 03-data-types.js               (5)
│   ├── 04-numbers.js                  (5)
│   ├── 05-strings.js                  (5)
│   ├── 06-arrays.js                   (5)
│   ├── 07-objects.js                  (5)
│   ├── 08-basic-language-features.js  (5)
│   ├── 09-conditional-statements.js   (5)
│   ├── 10-loops.js                    (5)
│   ├── 11-changing-gears.js           (5)
│   └── 12-fire-at-will.js             (20)
├── test/
│   └── run-tests.js                   (examples from each kata description)
└── package.json
```

Each solution is preceded by a comment with the kata's exact title, so it is easy to find on CodeWars.
When the local function name differs from the kata's (for example several katas are all called `solution` or `greet`), the comment gives the name expected by CodeWars.

## ES6 features used

- Arrow functions and default parameters (`Ball`)
- Template literals (`highAndLow`, `likes`, `createPhoneNumber`)
- Destructuring (`sumTwoSmallestNumbers`, `likes`, `evalObject`)
- Spread operator on strings and arrays (`accum`, `descendingOrder`, `moveZeros`)
- `class` syntax and static methods (`SmallestIntegerFinder`, `Dinglemouse`, `SequenceSum`)
- `Set`, `Array.from`, `Object.entries`, `Object.values`
- Higher-order array methods: `map`, `filter`, `reduce`, `sort`, `every`, `includes`
- String methods: `padStart`, `repeat`, `endsWith`, regular expressions

## Run the tests

```bash
npm test
```

Expected result: `90 passed, 0 failed`.

## Fire At Will — selected katas

**6 kyu:** Create Phone Number · Persistent Bugger. · Counting Duplicates · Duplicate Encoder · Array.diff · Bit Counting · Detect Pangram · Take a Ten Minutes Walk · Replace With Alphabet Position · Your order, please

**5 kyu:** Moving Zeros To The End · Human Readable Time · Simple Pig Latin · RGB To Hex Conversion · Rot13 · Maximum subarray sum · Greed is Good · Weight for weight · Not very secure

**7 kyu:** Valid Parentheses (the 5 kyu kata with this name is retired on CodeWars and no longer accepts submissions)
