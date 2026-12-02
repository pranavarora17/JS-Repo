// array
// It can have different types of elements in the array
const myArr = [0,1,2,3,4,5]

//console.log(myArr[0]); // Can be accessed using 0 based indexing

// Shallow Copy --> A copy whose properties share the same 
// references as those of the source object.

// Deep Copy --> Properties do not share the same references point
// as those of the source object. 

const myHeroes = ["ironMan","thor"]

// const myArr2 = new Array(1,2,3,4)
// myArr2.push(6)  // Adding an element in the array
// console.log(myArr2);

// myArr2.pop() // remove the last value of the array

// myArr.unshift(9) // Add at the starting of the array
// myArr.shift() // this remove the first element of the arra
// console.log(myArr);

// console.log(myArr.includes(9)); // returns boolean

// const newArr = myArr.join()
// console.log(myArr);
// console.log(newArr);
// console.log(typeof newArr);

// slice , splice 

console.log("A ",myArr);

const myn1 = myArr.slice(1,3) // slices leaves orignal array untouched
// [inclusice,exclusive)
console.log(myn1);
console.log("B ",myArr);

const myn2 = myArr.splice(1,3) // splice changes the orignal array
//[inclusive,inclusive]
console.log(myn2);
console.log("C ",myArr);
