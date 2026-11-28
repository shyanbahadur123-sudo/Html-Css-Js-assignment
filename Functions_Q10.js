// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function multiplyNumbers(a, b) {
    return a * b;
}

show("Multiplication: " + multiplyNumbers(5, 4));
show("Multiplication: " + multiplyNumbers(7, 3));
