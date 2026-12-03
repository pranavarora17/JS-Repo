function sayMyName(){
    console.log("Pranav");
}
//sayMyName()  --> executing the function

function addTwoNumbers(number1,number2){
    console.log(number1+number2);   // number1 and number2 are called arguments
    
}
addTwoNumbers(1,2) // 1 and 2 are arguments 

//const result = addTwoNumbers(3,5)
//console.log("Result: ",result);

function loginUserMessage(username = "sam"){  // giving a default value
    if(!username){
        console.log("Please enter a username");
        return 
    }
    return `${username} just logged in`
}

//let val = loginUserMessage()
//console.log(val);


function calculateCartPrice(...num1){    // Rest operator
    return num1
}
console.log(calculateCartPrice(200,400,500));


const user = {
    username : "Hitesh",
    price : 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}
handleObject(user)

const myNewArr=[200,400,100,600]

function returnSecondValue(arr){
    return arr[1]
}

console.log(returnSecondValue(myNewArr));
