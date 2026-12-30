// Greeting Function

// Greeting Function

function greet(name = "friend") {
    console.log("Hello, " + name + "!");
}

greet("Finian");
greet("Ada");
greet();

// Addition Function

const add = (a, b) => a + b;

const result = add(10, 20);

console.log(result);

// Discount Calculator

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const finalPrice = calculateDiscount(5000, 10);

console.log(finalPrice);

// Adult Eligibility Function

function isAdult(age) {
    return age >= 18;
}

const adultStatus = isAdult(17);

if (adultStatus) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

// Function Scope

function showMessage() {
    const message = "This variable lives inside the function.";

    console.log(message);
}

showMessage();

console.log(message);
