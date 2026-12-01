// Hoisting:
// Declarations are processed before code execution.
console.log(studentName);
var studentName = "Hamna";
//undefined

// var:
// Hoisted and initialized with undefined.
console.log(age);
var age = 20;
console.log(age);
//undefined

// let:
// Hoisted but cannot be accessed before initialization.
console.log(age);
let age = 20;
// SyntaxError: Identifier 'age' has already been declared

// const:
// Hoisted but cannot be accessed before initialization.
console.log(city);
const city = "Kalmunai";

// TDZ:
// The period between entering the scope
// and initializing let/const variables.
{
    console.log(course);
    let course = "JavaScript";
}