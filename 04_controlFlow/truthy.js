const userEmail=[]

if(userEmail){
    console.log("Got user email");
}else{
    console.log("Don't have user email");
}

// falsy values 
// false,0,-0, BigInt 0n,"",null,undefined,NaN

//truthy values 
// "0",'false'," ",[],{},function(){}

// if(userEmail.length===0){
//     console.log("Array is empty");
// }
const empObj = {}
if(Object.keys.length===0){
    console.log("Object is empty");
}

// false == 0 (true)
// false == ''(true)
// 0 == ''(true)

// Nullish Coalescing Operator (??) : null undefined 

let val1;
val1 = 5 ?? 10
console.log(val1);
// returns its right-hand operand when its left-hand operand is null or undefined, and otherwise returns its left-hand operand.

// Ternary Operator 
// condition ? true:false

const iceTeaPrice = 100
iceTeaPrice<=80?console.log("less than 800"):console.log("more than 80");

