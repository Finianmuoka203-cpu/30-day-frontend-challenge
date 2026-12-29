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

const voterAgeInput = prompt("Enter your age:");
const voterAge = Number(voterAgeInput);

if (voterAgeInput === null || voterAgeInput.trim() === "") {
    console.log("Please enter your age.");
} else if (!Number.isFinite(voterAge) || voterAge < 0) {
    console.log("Please enter a valid age.");
} else if (voterAge >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}

// Grade Program

const scoreInput = prompt("Enter your score:");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "") {
    console.log("Please enter your score.");
} else if (!Number.isFinite(score) || score < 0 || score > 100) {
    console.log("Please enter a valid score between 0 and 100.");
} else if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}
