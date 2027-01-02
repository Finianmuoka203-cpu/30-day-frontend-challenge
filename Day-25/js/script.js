// Selecting the Counter Elements

const display = document.querySelector("#count");

const addButton = document.querySelector("#addButton");
const subtractButton = document.querySelector("#subtractButton");
const resetButton = document.querySelector("#resetButton");

// Counter Variable

let count = 0;

// Add Button Function

function addOne() {
    count++;
    display.textContent = count;
}

// Listen for Add Button Click

addButton.addEventListener("click", addOne);

// Subtract Button Function

function subtractOne() {
    count--;
    display.textContent = count;
}

// Listen for Subtract Button Click

subtractButton.addEventListener("click", subtractOne);

// Reset Button Function

function resetCount() {
    count = 0;
    display.textContent = count;
}

// Listen for Reset Button Click

resetButton.addEventListener("click", resetCount);

// Selecting the Name Input and Preview

const nameInput = document.querySelector("#live-name");
const preview = document.querySelector("#preview");

// Listen for Typing

nameInput.addEventListener("input", function() {
    preview.textContent = "Hello, " + nameInput.value + "!";
});

// Selecting the Sign-Up Form Elements

const form = document.querySelector("form");
const emailInput = document.querySelector('input[name="email"]');
const message = document.querySelector("#message");

// Handle Form Submission

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = emailInput.value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = `Thanks, ${name}! You are signed up.`;
        message.className = "success";

        form.reset();
    }
});
