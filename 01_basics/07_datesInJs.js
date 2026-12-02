const date = new Date()
console.log(date);
console.log(date.toString());

console.log(date.toLocaleString());

console.log(typeof date);  // object

// // using temporal
// console.log(Temporal.Now.instant());

let myCreatedDate = new Date(2023,0,23) // Month start from 0 in JS
console.log(myCreatedDate.toDateString());

