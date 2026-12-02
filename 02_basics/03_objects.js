// Singleton : Formed using constructor
// Multiple Instances: formed using object literals 

// object literals 
// object has key and values 

const mySym = Symbol("key1")
//console.log(typeof mySym);
const JsUser = {
    name : "Hitesh",
    "full name" : "Pranav Arora",
    location : "Jaipur",
    [mySym] : "myKey1",
    email : "hitesh@google.com",
    isLoggedIn : false,
    lastLoggedIn : ["Monday",'Saturday']
}
// console.log(JsUser.email);

// console.log(JsUser["email"]); // In memory it is scored as a String that is why we use "email"

// console.log(JsUser["full name"]);

// Object.freeze(JsUser) // This means the value for the JsUser cannot be changed

// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
    
}
JsUser.greeting()

JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}
JsUser.greetingTwo()
