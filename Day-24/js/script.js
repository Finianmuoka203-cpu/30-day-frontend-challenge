// Selecting HTML Elements

const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

console.log(heading);
console.log(paragraph);
console.log(button);
console.log(list);
console.log(image);

// Changing HTML Text

heading.textContent = "JavaScript Changed This Heading!";
paragraph.textContent = "I am now controlling HTML with JavaScript.";

// Changing CSS Styles with JavaScript

heading.style.color = "red";
heading.style.fontSize = "36px";
paragraph.style.fontWeight = "bold";

// Adding a CSS Class

heading.classList.add("highlight");

// Toggling a CSS Class

paragraph.classList.toggle("mood");

// Removing a CSS Class

heading.classList.remove("highlight");

// Changing an HTML Attribute

image.setAttribute("src", "https://placehold.co/300x200/2563eb/ffffff?text=JavaScript+Changed+Me");

image.setAttribute("alt", "An image changed using JavaScript");

// Creating a New HTML Element

const newItem = document.createElement("li");

newItem.textContent = "I was created using JavaScript!";

list.appendChild(newItem);

// Mood Changer

heading.textContent = "Today is a Great Day!";
document.body.style.backgroundColor = "#dbeafe";

button.textContent = "Mood Changed!";
