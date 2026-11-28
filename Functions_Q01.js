// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function greet() {
    show("Welcome to JavaScript Programming!");
}

greet();
