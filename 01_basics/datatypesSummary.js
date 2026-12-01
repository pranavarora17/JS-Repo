// Primitive Data Types 

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

// JS is dynamically typed language

const scoreValue = 100
const score = 100.3
const isLoggedIn = false
const outsideTemp = null
let userEmail = undefined

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id===anotherId); // false

const bigNumber = 33333456876546n
console.log(typeof(bigNumber))


// Reference(Non-primitive)

// Array, Objects, Functions
const heros = ["avengers","spiderMan","ironMan","blackWidow"] // Array

// creating object
let myObj = {
    name : "Pranav", 
    age: 22,
}
console.log(myObj);

// creating function
const myFunction = function(){
    console.log("Hello World");
}
console.log(typeof myFunction);


// ++++++++++++++++++++++++++++++++++++++++++++++++

// Stack(Primitive), Heap(Non-Primitive)

let myYoutubeName = "hiteshchoudhry.com" // stack 

let anotherName = myYoutubeName
anotherName = "chaiaurcode"

console.log(anotherName); // chaiaurcode 
console.log(myYoutubeName); // hiteshchoudhry.com

// In stack a copy is made rather than giving both the variables the same memory location

let user = {
    email: "user@gmail.com",
    upi: "user@ybl"                 // user name is in stack
    // but the value passes is in the heap. The name points to the heap area.
}

let user1 = user  // user1 from stack references the same data in heap from user

user1.email = "pranav@google.com" // email changes for both
console.log(user);
console.log(user1); 

