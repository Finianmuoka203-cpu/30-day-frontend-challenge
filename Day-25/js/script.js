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
