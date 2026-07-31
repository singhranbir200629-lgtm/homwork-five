// Change the heading
document.getElementById("title").textContent = "DOM Manipulation";

// Change the container background
document.getElementById("container").style.backgroundColor = "lightblue";

// Select the list
let list = document.querySelector("ul");

// Add Item 7
let item7 = document.createElement("li");
item7.textContent = "Item 7";
list.appendChild(item7);

// Add Item 8 with your name
let item8 = document.createElement("li");
item8.textContent = "Ranbir Singh";
list.appendChild(item8);

// Get all list items
let items = document.querySelectorAll("li");

// First item - crimson text
items[0].style.color = "crimson";

// Third item - pink background
items[2].style.backgroundColor = "pink";

// Fifth item - yellow background
items[4].style.backgroundColor = "yellow";

// Seventh item - lightGray background with royalBlue text
items[6].style.backgroundColor = "lightGray";
items[6].style.color = "royalBlue";

// Delete the fourth item
items[3].remove();

// Style the button
let button = document.getElementById("btn");
button.innerHTML = "<i>Click Me</i>";
button.style.backgroundColor = "rebeccapurple";
button.style.color = "white";
button.style.border = "2px solid white";
button.style.padding = "8px 16px";
button.style.cursor = "pointer";
button.style.fontSize = "16px";
button.style.borderRadius = "5px";