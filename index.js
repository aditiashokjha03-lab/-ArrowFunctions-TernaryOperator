// a) Arrow function isEven(n)
const isEven = n => n % 2 === 0;

console.log(isEven(4));
console.log(isEven(7));


// // b) Rewrite using ternary operator
// if (marks >= 35) {
//   result = "Pass";
// } else {
//   result = "Fail";
// }

let marks = 42;

const result = marks >= 35 ? "Pass" : "Fail";

console.log(result);


// c) Arrow function greet(name) with ternary
const greet = name => `Hello, ${name ? name : "Guest"}`;

console.log(greet("Eva"));
console.log(greet());
