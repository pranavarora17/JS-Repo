const accountId = 144553
let accountEmail = "hitesh@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;
//accountId = 2 // const keyword cannot be changed

accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

/*
Prefer not to use var
because of issue in the block scope and functional scope
*/
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
