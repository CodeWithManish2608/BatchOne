//keywords var, let and const

/*
var a -> Initialization
a = 'Hello' -> declaration/assignment
console.log(a) -> access
 */

//var => reassignment and redeclare it allows both and functioned and global scoped
//let => reassignment but Cannot redeclare its block-scoped
//const => cannot reassignment and Cannot redeclare its block-scoped

// const a = 'Hello'

// console.log(a)

let isloggedIn = true
if(isloggedIn)
{
    const personName = 'John'
    console.log(personName)
}
