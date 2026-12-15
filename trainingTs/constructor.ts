// class student{
//     constructor(private zz: string){}

//     getName()
//     {
//         console.log(this.zz)
//     }
// }
// const x = new student("Rahul") //object
// x.getName() //method calling
//Runtime Visibility: Even though name is marked private, TypeScript removes private when compiling to JavaScript, so both name properties remain visible in the console output.
class student{
    #name
    constructor(name: string){}
}

const s1 = new student('Manish')
const s2 = new student('Harshad')

console.log(s1, s2)