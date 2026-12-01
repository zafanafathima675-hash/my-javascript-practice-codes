let firstNumber = 100;
let secondNumber = 200;

let temporary = firstNumber;

firstNumber = secondNumber;
secondNumber = temporary;

console.log(firstNumber);
console.log(secondNumber);