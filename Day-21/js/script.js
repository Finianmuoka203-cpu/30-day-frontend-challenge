// Day 21: Operators and Conditions

console.log("Day 21 JavaScript is working!");

// Arithmetic Operators

let number = 10;

console.log(number + 5);  // Addition
console.log(number - 5);  // Subtraction
console.log(number * 5);  // Multiplication
console.log(number / 5);  // Division
console.log(number % 3);  // Remainder

// Shortcut operators

number += 5;
console.log(number);

number++;
console.log(number);

// Comparison Operators

let age = 18;

console.log(age > 18);
console.log(age < 18);
console.log(age >= 18);
console.log(age <= 18);
console.log(age === 18);
console.log(age !== 18);

// Logical Operators

// AND (&&)
let username = "Finian";
let password = "12345";

console.log(username === "Finian" && password === "12345");

// OR (||)
let day = "Saturday";

console.log(day === "Saturday" || day === "Sunday");

// NOT (!)
let isRaining = true;

console.log(!isRaining);

// Voting Eligibility Checker

const voterAge = Number(prompt("Enter your age:"));

if (voterAge >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}
