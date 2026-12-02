const marvel_heroes=["thor","IronMan","spiderman"]
const dc = ["superman","flash","batman"]

// marvel_heroes.push(dc)
// console.log(marvel_heroes);
// console.log(marvel_heroes[3][0]);

//using concatenation

// const allHeroes = marvel_heroes.concat(dc)
// console.log(allHeroes);

// a glass drop and spreads 

const all_new_heroes = [...marvel_heroes, ...dc]
console.log(all_new_heroes);

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const realAnotherArray = another_array.flat(); // Combines nested subarray into a single shallower array
// flat can have as much depth as required

console.log(realAnotherArray);

const infiniteArray = another_array.flat(Infinity)
console.log(infiniteArray);

console.log(Array.isArray("Hitesh")); // to check whether it is array or not

console.log(Array.from("Hitesh")) // convert to array

console.log(Array.from({name: "hitesh"})); // does not convert

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3));