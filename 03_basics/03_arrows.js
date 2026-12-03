const user = {
    username : "Hitesh",
    price : 999,

    welcomeMessage : function(){
        console.log(`${this.username} welcome to website`);
        console.log(this);
        
    }
    // this refers the current context
}

// user.welcomeMessage()
// user.username = "Sam"
// user.welcomeMessage()
//console.log(this);


// function chai() {
//     let username = "hitesh"
//     console.log(this);
// }
// chai()

// const chai = function(){
//     let userName = "hitesh"
//     console.log(this.username);
// }

const chai = () => {
    let userName = "hitesh"
    console.log(this);
}


//chai()

const addTwo = (num1,num2) =>{
    return num1+num2
} 
console.log(addTwo(2,3));

const addTwoOne = (num1,num2) => num1+num2 // implicit return

const retObject = (num1,num2) => ({username:Pranav}) // for returning object 
