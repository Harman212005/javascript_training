let age = 25;

//loose comparison (different types can still be equal)

// console.log(age == 25);
// console.log(age == '25');
// console.log(age != 25);
// console.log(age != '25');

//strict comparison (different types cannot be equal)
console.log(age === 25);
console.log(age === '25');
console.log(age !== 25);
console.log(age !== '25');

//example

let score = 10;

// loose comparison
console.log(score == '10');
console.log(score != '5');

// strict comparison
console.log(score === 10);
console.log(score === '10');