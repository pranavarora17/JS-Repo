const tinderUser = new Object() // singleton object

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser = {
    email : "some@gmail.com",
    fullName:{
        userfullname: {
            firstName:"Pranav",
            lastName : "Arora"
        }
    }
}
// console.log(regularUser.fullName.userfullname.firstName);

const obj1 = {1: "a",2:"b"}
const obj2 = {3: "a",4:"b"}
// const obj3 = {obj1,obj2} // does not work object inside object
//console.log(obj3);

//const obj3 = Object.assign({},obj1,obj2)

const obj3 = {...obj1,...obj2}
//console.log(obj3);

const users = [
    {
        id : 1,
        email : "h@gmail.com"
    },
    {
        id:2,
        email: "ab@gmail.com"
    }
]
users[1].email

//console.log(tinderUser);

//console.log(Object.keys(tinderUser));
//console.log(Object.values(tinderUser));
//console.log(Object.entries(tinderUser));

//console.log(tinderUser.hasOwnProperty('isLoggedIn'));


const course = {
    courseName : "JS",
    price: "999",
    courseInstructor : "Hitesh"
}
//course.courseInstructor

const {courseInstructor: instructor} = course
console.log(instructor);

// API --> comes in JSON format(JavaScript Object Notation)
// {
//     name : "hitesh",
//     courseName: "JS",
//     price: "free"
// }

// [
//     {

//     }
//     {  ------------> This can also come as a return

//     }
 // ]