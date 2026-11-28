// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

show("Total Sum: " + sum);
