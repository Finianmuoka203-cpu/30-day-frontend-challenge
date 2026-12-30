// Arrays

const hobbies = ["reading", "football", "coding", "music", "gaming"];

console.log(hobbies);

console.log(hobbies[0]);

console.log(hobbies.length);

// Changing Arrays

hobbies.push("travelling");

console.log(hobbies);

hobbies.pop();

console.log(hobbies);

hobbies[1] = "swimming";

console.log(hobbies);

// For Loop

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Times Table

const number = 7;

for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

// For...of Loop

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

// While Loop

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

// Adding Numbers in an Array

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const number of numbers) {
    total += number;
}

console.log("Total:", total);
