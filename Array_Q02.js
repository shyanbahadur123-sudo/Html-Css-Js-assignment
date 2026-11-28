// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
let newFruit = prompt("Enter a fruit:");

fruits.push(newFruit);
show(fruits.join(", "));
