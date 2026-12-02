// ============================================================
// Objects — 5 katas
// Author: Hakim Athamnia
// ============================================================

// Make a function that does arithmetic!
const arithmetic = (a, b, operator) => {
  const operations = {
    add: a + b,
    subtract: a - b,
    multiply: a * b,
    divide: a / b,
  };
  return operations[operator];
};

// Regular Ball Super Ball
const Ball = function (ballType = 'regular') {
  this.ballType = ballType;
};

// Make them bark!  (the Dog constructor is provided by the kata)
const Dog = function (name, breed, sex, age) {
  this.name = name;
  this.breed = breed;
  this.sex = sex;
  this.age = age;
};
Dog.prototype.bark = function () {
  return 'Woof!';
};

// Add property to every object in array
// (on CodeWars the `questions` array is preloaded; only the forEach is submitted)
const addUsersAnswer = (questions) => {
  questions.forEach((question) => {
    question.usersAnswer = null;
  });
  return questions;
};

// FIXME: Get Full Name
class Dinglemouse {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`.trim();
  }
}

module.exports = { arithmetic, Ball, Dog, addUsersAnswer, Dinglemouse };
