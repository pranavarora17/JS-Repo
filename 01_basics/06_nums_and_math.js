const score = 400

const balance = new Number(100)
console.log(balance);

console.log(score);

console.log(balance.toString());
console.log(typeof balance.toString())
console.log(balance.toFixed(2));

const otherNumber = 23.8966
console.log(otherNumber.toPrecision(3)); // Priortiy is given before decimal

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-IN'));

//++++++++++++++++++++++Maths++++++++++++++++++++++//
// console.log(Math);

// console.log(Math.abs(-4)); // absolute value(+ve value)

// console.log(Math.round(4.3)); // round of to the nearest integer

// console.log(Math.ceil(4.2)); // top val of integer

// console.log(Math.floor(4.9)); // bottom val of integer

// console.log(Math.min(4,3,6,8)); // finds min

// console.log(Math.max(4,3,6,8));  // finds max

console.log(Math.floor(Math.random()*10)+1); // random value (by default comes between 0 and 1)

const min = 10 
const max = 20 

console.log(Math.floor(Math.random()*(max-min+1))+min) 
// Use this as logic for finding value within a given range