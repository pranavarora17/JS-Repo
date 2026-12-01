// console.log(2>1);
// // >= , <= , >, <, !=
// console.log("2">1) // comparing two different data types does not give predictable results
// console.log("02">1) //the results are not predictable

// console.log(null>0); // False
// console.log(null==0); // False 
// console.log(null>=0); // True
// Reason because an equality check == and comparisions > < >= <= work differently. Comparisons 
// convert null to number, treating it as 0.

console.log(undefined==0);
console.log(undefined>0);
console.log(undefined<0);
console.log(undefined>=0);
console.log(undefined<=0);
// Avoid these type of comparisions, prefer clean code



// === strict equality check

console.log("2"===2);


