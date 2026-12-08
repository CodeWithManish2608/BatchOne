//Arrays
//pop => removes last item from array
//push => add to last in the array
//shift => removes first item from array
//unshift => adds to start of array


let colors: string[] = ['red', 'blue', 'yellow']

//console.log(colors[0]) //0 - red, 

/*
colors.pop()
console.log(colors)
*/

//Object



const users ={
    personName: 'John',
    age: 30,
    isloggedIn: true
}
delete users.age;
users.personName = "Harshad"


console.log("age" in users) //false
console.log("personName" in users) //true
console.log(users.personName) //undefined

//how to change the value
// const user2 = 'Ross'
// users.personName = user2

//how to do destructuring
//const {personName, age, isloggedIn} = users

// console.log(personName)




