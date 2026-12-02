const name = "hitesh"
const repoCount = 50

//console.log(name + repoCount+ " Value");// This is the old way not recommended

//console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// Modern way : String interpolation

const gameName = new String('Hitesh-Hc') // Declaring a string

//console.log(gameName[0]); // Accessing key value pairs 
//console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));

console.log(gameName.indexOf('t'));

const newString = gameName.substring(0,4)
console.log(newString);

const anotherString=gameName.slice(-8,4) // starts from the right end and moves towards the left for negative values
console.log(anotherString); 

const newStringOne = "    hitesh    "
console.log(newStringOne.trim());
console.log(newStringOne);

const url = "https://hitesh.com/hitesh%20choudhry"
console.log(url.replace('%20','-'));
console.log(url.includes('abc'));

const words = gameName.split('-')
console.log(words[0]);
console.log(words[1]);


