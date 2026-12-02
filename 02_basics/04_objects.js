const gogUser = new Object() // singleton object

gogUser.id = "123abc"
gogUser.name = "Sammy"
gogUser.isLoggedIn = false

console.log(gogUser);

const regularUser = {
    email : "some@gmail.com",
    fullName: {
        userfullname:{
            firstname: "hitesh",
            lastname : "choudhry"
        }
    }
}
console.log(regularUser.fullName);
