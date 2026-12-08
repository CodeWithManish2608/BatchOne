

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