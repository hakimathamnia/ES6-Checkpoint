// Test runner — examples taken from each kata's description.
// Run with: npm test   (or: node test/run-tests.js)
const assert = require('node:assert/strict');

const w = require('../src/01-warming-up');
const al = require('../src/02-algorithms');
const dt = require('../src/03-data-types');
const nb = require('../src/04-numbers');
const st = require('../src/05-strings');
const ar = require('../src/06-arrays');
const ob = require('../src/07-objects');
const bl = require('../src/08-basic-language-features');
const cs = require('../src/09-conditional-statements');
const lp = require('../src/10-loops');
const cg = require('../src/11-changing-gears');
const fw = require('../src/12-fire-at-will');

let passed = 0;
let failed = 0;
const test = (name, fn) => {
  try {
    fn();
    passed++;
  } catch (err) {
    failed++;
    console.error(`✗ ${name}\n  ${err.message}`);
  }
};

// ---------- Warming Up ----------
test('Vowel Count', () => assert.equal(w.getCount('abracadabra'), 5));
test('Even or Odd', () => {
  assert.equal(w.evenOrOdd(2), 'Even');
  assert.equal(w.evenOrOdd(-7), 'Odd');
  assert.equal(w.evenOrOdd(0), 'Even');
});
test('Get the Middle Character', () => {
  assert.equal(w.getMiddle('test'), 'es');
  assert.equal(w.getMiddle('testing'), 't');
  assert.equal(w.getMiddle('A'), 'A');
});
test('Opposite number', () => assert.equal(w.opposite(-34), 34));
test('Mumbling', () => assert.equal(w.accum('RqaEzty'), 'R-Qq-Aaa-Eeee-Zzzzz-Tttttt-Yyyyyyy'));
test("You're a square!", () => {
  assert.equal(w.isSquare(-1), false);
  assert.equal(w.isSquare(0), true);
  assert.equal(w.isSquare(25), true);
  assert.equal(w.isSquare(26), false);
});
test('Disemvowel Trolls', () =>
  assert.equal(w.disemvowel('This website is for losers LOL!'), 'Ths wbst s fr lsrs LL!'));
test('Highest and Lowest', () => assert.equal(w.highAndLow('1 9 3 4 -5'), '9 -5'));
test('Exes and Ohs', () => {
  assert.equal(w.XO('ooxx'), true);
  assert.equal(w.XO('xooxx'), false);
  assert.equal(w.XO('zpzpzpp'), true);
});
test('Square Every Digit', () => assert.equal(w.squareDigits(9119), 811181));
test('Shortest Word', () => assert.equal(w.findShort('bitcoin take over the world maybe who knows perhaps'), 3));
test('Complementary DNA', () => assert.equal(w.DNAStrand('ATTGC'), 'TAACG'));
test('Descending Order', () => assert.equal(w.descendingOrder(145263), 654321));
test('Sum of positive', () => {
  assert.equal(w.positiveSum([1, -4, 7, 12]), 20);
  assert.equal(w.positiveSum([]), 0);
});
test('Isograms', () => {
  assert.equal(w.isIsogram('Dermatoglyphics'), true);
  assert.equal(w.isIsogram('moOse'), false);
  assert.equal(w.isIsogram(''), true);
});
test('List Filtering', () => assert.deepEqual(w.filter_list([1, 'a', 'b', 0, 15]), [1, 0, 15]));
test('Find the smallest integer', () =>
  assert.equal(new w.SmallestIntegerFinder().findSmallestInt([34, -345, -1, 100]), -345));
test('Sum of two lowest positive integers', () => {
  const input = [19, 5, 42, 2, 77];
  assert.equal(w.sumTwoSmallestNumbers(input), 7);
  assert.deepEqual(input, [19, 5, 42, 2, 77]); // input not mutated
});
test('Growth of a Population', () => {
  assert.equal(w.nbYear(1500, 5, 100, 5000), 15);
  assert.equal(w.nbYear(1500000, 2.5, 10000, 2000000), 10);
});
test('String repeat', () => assert.equal(w.repeatStr(3, 'hello '), 'hello hello hello '));

// ---------- Algorithms ----------
test('Is this a triangle?', () => {
  assert.equal(al.isTriangle(1, 2, 2), true);
  assert.equal(al.isTriangle(7, 2, 2), false);
});
test('Find the next perfect square!', () => {
  assert.equal(al.findNextSquare(121), 144);
  assert.equal(al.findNextSquare(114), -1);
});
test('Credit Card Mask', () => {
  assert.equal(al.maskify('4556364607935616'), '############5616');
  assert.equal(al.maskify('1'), '1');
  assert.equal(al.maskify(''), '');
});
test('Sum of odd numbers', () => {
  assert.equal(al.rowSumOddNumbers(1), 1);
  assert.equal(al.rowSumOddNumbers(2), 8);
});
test('Find the divisors!', () => {
  assert.deepEqual(al.divisors(12), [2, 3, 4, 6]);
  assert.equal(al.divisors(13), '13 is prime');
});

// ---------- Data Types ----------
test('Return Negative', () => {
  assert.equal(dt.makeNegative(1), -1);
  assert.equal(dt.makeNegative(-5), -5);
});
test('Remove First and Last Character', () => assert.equal(dt.removeChar('eloquent'), 'loquen'));
test('Remove String Spaces', () => assert.equal(dt.noSpace('8 j 8   mBliB8g  imjB8B8  jl  B'), '8j8mBliB8gimjB8B8jlB'));
test('Convert boolean to Yes/No', () => {
  assert.equal(dt.boolToWord(true), 'Yes');
  assert.equal(dt.boolToWord(false), 'No');
});
test('Convert a Number to a String!', () => assert.equal(dt.numberToString(-100), '-100'));

// ---------- Numbers ----------
test('Basic Mathematical Operations', () => {
  assert.equal(nb.basicOp('+', 4, 7), 11);
  assert.equal(nb.basicOp('/', 49, 7), 7);
});
test('Sum of the first nth term of Series', () => {
  assert.equal(nb.SeriesSum(0), '0.00');
  assert.equal(nb.SeriesSum(2), '1.25');
  assert.equal(nb.SeriesSum(5), '1.57');
});
test('Keep Hydrated!', () => {
  assert.equal(nb.litres(3), 1);
  assert.equal(nb.litres(11.8), 5);
});
test('Century From Year', () => {
  assert.equal(nb.century(1705), 18);
  assert.equal(nb.century(1900), 19);
  assert.equal(nb.century(1601), 17);
});
test('Lost Without a Map', () => assert.deepEqual(nb.maps([1, 2, 3]), [2, 4, 6]));

// ---------- Strings ----------
test('Reversed Strings', () => assert.equal(st.reverseString('world'), 'dlrow'));
test('String ends with?', () => {
  assert.equal(st.endsWith('abc', 'bc'), true);
  assert.equal(st.endsWith('abc', 'd'), false);
});
test('Do I get a bonus?', () => {
  assert.equal(st.bonusTime(10000, true), '£100000');
  assert.equal(st.bonusTime(25000, false), '£25000');
});
test('Abbreviate a Two Word Name', () => assert.equal(st.abbrevName('patrick feeney'), 'P.F'));
test('DNA to RNA', () => assert.equal(st.DNAtoRNA('GCAT'), 'GCAU'));

// ---------- Arrays ----------
test('Counting sheep', () =>
  assert.equal(ar.countSheeps([true, true, false, null, undefined, true]), 3));
test('Ones and Zeros', () => assert.equal(ar.binaryArrayToNumber([1, 0, 1, 1]), 11));
test('A Needle in the Haystack', () =>
  assert.equal(ar.findNeedle(['3', '123124234', undefined, 'needle', 'world']), 'found the needle at position 3'));
test('Remove the minimum', () => {
  const input = [2, 2, 1, 2, 1];
  assert.deepEqual(ar.removeSmallest(input), [2, 2, 2, 1]);
  assert.deepEqual(input, [2, 2, 1, 2, 1]);
  assert.deepEqual(ar.removeSmallest([]), []);
});
test('Convert number to reversed array of digits', () =>
  assert.deepEqual(ar.digitize(35231), [1, 3, 2, 5, 3]));

// ---------- Objects ----------
test('Make a function that does arithmetic!', () => {
  assert.equal(ob.arithmetic(5, 2, 'add'), 7);
  assert.equal(ob.arithmetic(8, 2, 'divide'), 4);
});
test('Regular Ball Super Ball', () => {
  assert.equal(new ob.Ball().ballType, 'regular');
  assert.equal(new ob.Ball('super').ballType, 'super');
});
test('Make them bark!', () => assert.equal(new ob.Dog('Apollo', 'Dobermann', 'male', '4').bark(), 'Woof!'));
test('Add property to every object in array', () => {
  const qs = ob.addUsersAnswer([{ question: 'a' }, { question: 'b' }]);
  assert.ok(qs.every((q) => q.usersAnswer === null));
});
test('FIXME: Get Full Name', () => {
  assert.equal(new ob.Dinglemouse('Clint', 'Eastwood').getFullName(), 'Clint Eastwood');
  assert.equal(new ob.Dinglemouse('', 'Eastwood').getFullName(), 'Eastwood');
  assert.equal(new ob.Dinglemouse('Clint', '').getFullName(), 'Clint');
});

// ---------- Basic Language Features ----------
test('Grasshopper - Summation', () => assert.equal(bl.summation(8), 36));
test("Jenny's secret message", () => {
  assert.equal(bl.jennyGreet('Johnny'), 'Hello, my love!');
  assert.equal(bl.jennyGreet('Jim'), 'Hello, Jim!');
});
test('Function 1 - hello world', () => assert.equal(bl.helloWorld(), 'hello world!'));
test('Count the Monkeys!', () => assert.deepEqual(bl.monkeyCount(5), [1, 2, 3, 4, 5]));
test('Are You Playing Banjo?', () => {
  assert.equal(bl.areYouPlayingBanjo('Rikke'), 'Rikke plays banjo');
  assert.equal(bl.areYouPlayingBanjo('Adam'), 'Adam does not play banjo');
  assert.equal(bl.areYouPlayingBanjo('ringo'), 'ringo plays banjo');
});

// ---------- Conditional Statements ----------
test('Find the capitals', () => assert.deepEqual(cs.capitals('CodEWaRs'), [0, 3, 4, 6]));
test('Plural', () => {
  assert.equal(cs.plural(0), true);
  assert.equal(cs.plural(1), false);
  assert.equal(cs.plural(0.5), true);
});
test('Drink about', () => {
  assert.equal(cs.peopleWithAgeDrink(13), 'drink toddy');
  assert.equal(cs.peopleWithAgeDrink(17), 'drink coke');
  assert.equal(cs.peopleWithAgeDrink(18), 'drink beer');
  assert.equal(cs.peopleWithAgeDrink(30), 'drink whisky');
});
test('Leonardo Dicaprio and Oscars', () => {
  assert.equal(cs.leo(88), 'Leo finally won the oscar! Leo is happy');
  assert.equal(cs.leo(86), 'Not even for Wolf of wallstreet?!');
  assert.equal(cs.leo(87), 'When will you give Leo an Oscar?');
  assert.equal(cs.leo(89), 'Leo got one already!');
});
test('Switch/Case - Bug Fixing #6', () => {
  assert.equal(cs.evalObject({ a: 1, b: 1, operation: '+' }), 2);
  assert.equal(cs.evalObject({ a: 5, b: 2, operation: '%' }), 1);
  assert.equal(cs.evalObject({ a: 2, b: 3, operation: '^' }), 8);
});

// ---------- Loops ----------
test('Sentence Smash', () => assert.equal(lp.smash(['hello', 'world', 'this', 'is', 'great']), 'hello world this is great'));
test('Count sheep', () => assert.equal(lp.countSheep(3), '1 sheep...2 sheep...3 sheep...'));
test('Double Char', () => assert.equal(lp.doubleChar('Hello World'), 'HHeelllloo  WWoorrlldd'));
test('Unfinished Loop', () => assert.deepEqual(lp.createArray(4), [1, 2, 3, 4]));
test('Sum of numbers from 0 to N', () => {
  assert.equal(lp.SequenceSum.showSequence(6), '0+1+2+3+4+5+6 = 21');
  assert.equal(lp.SequenceSum.showSequence(-15), '-15<0');
  assert.equal(lp.SequenceSum.showSequence(0), '0=0');
});

// ---------- Changing Gears ----------
test('Multiples of 3 or 5', () => {
  assert.equal(cg.multiplesOf3or5(10), 23);
  assert.equal(cg.multiplesOf3or5(-5), 0);
});
test('Digital Root', () => {
  assert.equal(cg.digitalRoot(16), 7);
  assert.equal(cg.digitalRoot(493193), 2);
});
test('Who likes it?', () => {
  assert.equal(cg.likes([]), 'no one likes this');
  assert.equal(cg.likes(['Peter']), 'Peter likes this');
  assert.equal(cg.likes(['Jacob', 'Alex']), 'Jacob and Alex like this');
  assert.equal(cg.likes(['Max', 'John', 'Mark']), 'Max, John and Mark like this');
  assert.equal(cg.likes(['Alex', 'Jacob', 'Mark', 'Max']), 'Alex, Jacob and 2 others like this');
});
test('Find The Parity Outlier', () => {
  assert.equal(cg.findOutlier([2, 4, 0, 100, 4, 11, 2602, 36]), 11);
  assert.equal(cg.findOutlier([160, 3, 1719, 19, 11, 13, -21]), 160);
});
test('Stop gninnipS My sdroW!', () => {
  assert.equal(cg.spinWords('Hey fellow warriors'), 'Hey wollef sroirraw');
  assert.equal(cg.spinWords('This is another test'), 'This is rehtona test');
});

// ---------- Fire At Will ----------
test('Create Phone Number', () =>
  assert.equal(fw.createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]), '(123) 456-7890'));
test('Persistent Bugger', () => {
  assert.equal(fw.persistence(39), 3);
  assert.equal(fw.persistence(999), 4);
  assert.equal(fw.persistence(4), 0);
});
test('Counting Duplicates', () => {
  assert.equal(fw.duplicateCount('abcde'), 0);
  assert.equal(fw.duplicateCount('aabBcde'), 2);
  assert.equal(fw.duplicateCount('Indivisibilities'), 2);
});
test('Duplicate Encoder', () => {
  assert.equal(fw.duplicateEncode('recede'), '()()()');
  assert.equal(fw.duplicateEncode('Success'), ')())())');
  assert.equal(fw.duplicateEncode('(( @'), '))((');
});
test('Array.diff', () => assert.deepEqual(fw.arrayDiff([1, 2, 2, 2, 3], [2]), [1, 3]));
test('Bit Counting', () => assert.equal(fw.countBits(1234), 5));
test('Detect Pangram', () => {
  assert.equal(fw.isPangram('The quick brown fox jumps over the lazy dog.'), true);
  assert.equal(fw.isPangram('This is not a pangram.'), false);
});
test('Take a Ten Minutes Walk', () => {
  assert.equal(fw.isValidWalk(['n', 's', 'n', 's', 'n', 's', 'n', 's', 'n', 's']), true);
  assert.equal(fw.isValidWalk(['w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e']), false);
  assert.equal(fw.isValidWalk(['n', 'n', 'n', 's', 'n', 's', 'n', 's', 'n', 's']), false);
});
test('Replace With Alphabet Position', () =>
  assert.equal(fw.alphabetPosition("The sunset sets at twelve o' clock."),
    '20 8 5 19 21 14 19 5 20 19 5 20 19 1 20 20 23 5 12 22 5 15 3 12 15 3 11'));
test('Your order, please', () => {
  assert.equal(fw.order('is2 Thi1s T4est 3a'), 'Thi1s is2 3a T4est');
  assert.equal(fw.order(''), '');
});
test('Moving Zeros To The End', () =>
  assert.deepEqual(fw.moveZeros([false, 1, 0, 1, 2, 0, 1, 3, 'a']), [false, 1, 1, 2, 1, 3, 'a', 0, 0]));
test('Human Readable Time', () => {
  assert.equal(fw.humanReadable(0), '00:00:00');
  assert.equal(fw.humanReadable(86399), '23:59:59');
  assert.equal(fw.humanReadable(359999), '99:59:59');
});
test('Simple Pig Latin', () => {
  assert.equal(fw.pigIt('Pig latin is cool'), 'igPay atinlay siay oolcay');
  assert.equal(fw.pigIt('Hello world !'), 'elloHay orldway !');
});
test('Valid Parentheses', () => {
  assert.equal(fw.validParentheses('(())((()())())'), true);
  assert.equal(fw.validParentheses(')(()))'), false);
  assert.equal(fw.validParentheses(''), true);
});
test('RGB To Hex Conversion', () => {
  assert.equal(fw.rgb(255, 255, 255), 'FFFFFF');
  assert.equal(fw.rgb(255, 255, 300), 'FFFFFF');
  assert.equal(fw.rgb(0, 0, 0), '000000');
  assert.equal(fw.rgb(148, 0, 211), '9400D3');
});
test('Rot13', () => {
  assert.equal(fw.rot13('test'), 'grfg');
  assert.equal(fw.rot13('Test'), 'Grfg');
  assert.equal(fw.rot13('Hello, World!'), 'Uryyb, Jbeyq!');
});
test('Maximum subarray sum', () => {
  assert.equal(fw.maxSequence([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.equal(fw.maxSequence([]), 0);
});
test('Greed is Good', () => {
  assert.equal(fw.score([5, 1, 3, 4, 1]), 250);
  assert.equal(fw.score([1, 1, 1, 3, 1]), 1100);
  assert.equal(fw.score([2, 4, 4, 5, 4]), 450);
});
test('Weight for weight', () =>
  assert.equal(fw.orderWeight('56 65 74 100 99 68 86 180 90'), '100 180 90 56 65 74 68 86 99'));
test('Not very secure', () => {
  assert.equal(fw.alphanumeric('Mazinkaiser'), true);
  assert.equal(fw.alphanumeric('hello world_'), false);
  assert.equal(fw.alphanumeric(''), false);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
