// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function addNumbers(a, b) {
    show("Sum: " + (a + b));
}

addNumbers(10, 20);
