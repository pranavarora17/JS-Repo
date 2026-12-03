// Immediately Invoked Function Expressions(IIFE)

// function chai(){
//     console.log(`DB connected`);
    
// }

(function chai(){
    console.log(`DB connected`)
    
})();

((name)=>{
    console.log(` ${name} DB connected two`);
    
})('Pranav')

// Javascript Execution Context 

// -> Global Execution Context 
// -> Function Execution Context 
// -> Eval Execution Context 

// Flow of the program 
// 1) Global Execution -> this 
// 2) Memory phase (val1:undefined,val2:undefined,method defination)
// 3) Execution phase (val1:10,val2:5), for methods a new variable environment and execution thread 