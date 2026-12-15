/* 
• false (boolean false)
• 0 (including -0 and BigInt 0n)
• "" (an empty string with zero characters, '', or   ``)
• null (intentional absence of value)
• undefined (unassigned value)
• NaN (Not a Number)
*/
//&& AND -> looks for falsy if found returns if not move next
//if not found falsy it will return last item

// console.log(0 && "abc");      // 0 (Left is falsy, stops here)
// console.log("Hi" && "Hello" && "Hey");   // "Hello" (Left is truthy, returns right)

 //|| OR -> checks for truthy values return if not move next if not found  truthy it will return last item

 console.log("Hi" || "Hello");   // "Hi" (Left is truthy, stops here)
console.log("" || "Hello");     // "Hello" (Left is falsy, returns right)

