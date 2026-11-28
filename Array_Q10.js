// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let numbers = [10, 20, 30, 40, 50];

numbers.reverse();
show(numbers.join(", "));
