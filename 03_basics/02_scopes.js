let c = 300
 
if(true){
let a = 10
const b = 20        // Inside if we have block scope 
let c = 30
}
//console.log(c) // Problem: This would be printed(Scope is not there)
// This is global scope 

function one(){
    const userName = "pranav"

    function two(){
        const website = "youtube"
        console.log(userName);
        
    }
    //console.log(website); --> This won't work as scope of website is inside two block
    two() // Also called closure when inner function access attributes of outer function
}
one()

 // ++++++++++++++++++++++++interesting+++++++++++++++++++++++//

function addone(num) {
    return num + 1
}
addone(5)


const addTwo = function(num){
    return num + 2              // expression
}
addTwo(5)