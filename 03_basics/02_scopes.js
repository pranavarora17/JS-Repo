let c = 300
 
if(true){
let a = 10
const b = 20        // Inside if we have block scope 
let c = 30
}
console.log(c) // Problem: This would be printed(Scope is not there)
// This is global scope 