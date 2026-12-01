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
